import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StatsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.stat.findMany({ orderBy: { order: 'asc' } });
  }

  async getDashboard() {
    const [
      totalProblems,
      publishedProblems,
      pendingProblems,
      byCategory,
      byPriority,
      recentProblems,
    ] = await Promise.all([
      this.prisma.problem.count(),
      this.prisma.problem.count({ where: { status: 'PUBLISHED' } }),
      this.prisma.problem.count({ where: { status: 'PENDING' } }),
      this.prisma.problem.groupBy({
        by: ['category'],
        _count: { category: true },
        orderBy: { _count: { category: 'desc' } },
      }),
      this.prisma.evaluation.groupBy({
        by: ['priority'],
        _count: { priority: true },
      }),
      this.prisma.problem.findMany({
        where: { status: 'PUBLISHED' },
        orderBy: { createdAt: 'desc' },
        take: 6,
        select: {
          id: true,
          refId: true,
          title: true,
          category: true,
          createdAt: true,
          evaluation: { select: { priorityScore: true, priority: true } },
        },
      }),
    ]);

    return {
      totals: {
        problems: totalProblems,
        published: publishedProblems,
        pending: pendingProblems,
      },
      byCategory: byCategory.map((c) => ({
        category: c.category,
        count: c._count.category,
      })),
      byPriority: byPriority.map((p) => ({
        priority: p.priority,
        count: p._count.priority,
      })),
      recentProblems,
    };
  }

  async getSubmissionsOverTime() {
    // Monthly submission counts for the past 12 months
    const rows = await this.prisma.$queryRaw<{ month: string; count: bigint }[]>`
      SELECT
        TO_CHAR(DATE_TRUNC('month', "createdAt"), 'Mon ''YY') AS month,
        COUNT(*) AS count
      FROM "Problem"
      WHERE "createdAt" >= NOW() - INTERVAL '12 months'
      GROUP BY DATE_TRUNC('month', "createdAt")
      ORDER BY DATE_TRUNC('month', "createdAt") ASC
    `;

    return rows.map((r) => ({
      month: r.month,
      count: Number(r.count),
    }));
  }
}
