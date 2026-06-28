import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProblemDto } from './dto/create-problem.dto';
import { QueryProblemsDto } from './dto/query-problems.dto';
import { ProblemStatus, Priority } from '@prisma/client';

@Injectable()
export class ProblemsService {
  constructor(private readonly prisma: PrismaService) {}

  // ── Generate unique ref ID ──────────────────────────────────────────────────
  private async generateRefId(): Promise<string> {
    const year = new Date().getFullYear();
    const count = await this.prisma.problem.count();
    const seq = String(count + 1).padStart(5, '0');
    return `TPI-${year}-${seq}`;
  }

  // ── Submit a new problem ────────────────────────────────────────────────────
  async create(dto: CreateProblemDto) {
    if (!dto.consentGiven) {
      throw new BadRequestException('Consent must be given to submit a problem.');
    }

    const refId = await this.generateRefId();

    const problem = await this.prisma.problem.create({
      data: {
        refId,
        title: dto.title,
        description: dto.description,
        category: dto.category,
        scope: dto.scope ?? 'GLOBAL',
        country: dto.country,
        state: dto.state,
        city: dto.city,
        affectedCount: dto.affectedCount,
        severity: dto.severity ?? 5,
        references: dto.references ?? [],
        stakeholders: dto.stakeholders ?? [],
        existingSolutions: dto.existingSolutions,
        expectedOutcome: dto.expectedOutcome,
        submitterEmail: dto.submitterEmail,
        submitterOrg: dto.submitterOrg,
        consentGiven: dto.consentGiven,
        status: ProblemStatus.PENDING,
      },
    });

    // Kick off async evaluation (non-blocking)
    this.runEvaluation(problem.id).catch(console.error);

    return {
      id: problem.id,
      refId: problem.refId,
      status: problem.status,
      message: 'Problem submitted successfully. Evaluation will complete within 72 hours.',
    };
  }

  // ── List problems with filters + pagination ─────────────────────────────────
  async findAll(query: QueryProblemsDto) {
    const { page = 1, limit = 12, category, status, priority, search } = query;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (category) where.category = category;
    if (status) where.status = status;
    if (priority) {
      where.evaluation = { priority };
    }
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Default: published only for public listing
    if (!status) where.status = ProblemStatus.PUBLISHED;

    const [total, problems] = await Promise.all([
      this.prisma.problem.count({ where }),
      this.prisma.problem.findMany({
        where,
        skip,
        take: limit,
        orderBy: [
          { evaluation: { priorityScore: 'desc' } },
          { createdAt: 'desc' },
        ],
        select: {
          id: true,
          refId: true,
          title: true,
          description: true,
          category: true,
          scope: true,
          country: true,
          affectedCount: true,
          status: true,
          createdAt: true,
          evaluation: {
            select: {
              priorityScore: true,
              priority: true,
              overallGrade: true,
              socialImpact: true,
              economicImpact: true,
              environmentalImpact: true,
              urgency: true,
              publishedAt: true,
            },
          },
        },
      }),
    ]);

    return {
      data: problems,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // ── Get single problem by id or refId ──────────────────────────────────────
  async findOne(idOrRef: string) {
    const isRef = idOrRef.startsWith('TPI-');

    const problem = await this.prisma.problem.findFirst({
      where: isRef ? { refId: idOrRef } : { id: idOrRef },
      include: {
        evaluation: true,
      },
    });

    if (!problem) {
      throw new NotFoundException(`Problem ${idOrRef} not found`);
    }

    return problem;
  }

  // ── Track status by refId ───────────────────────────────────────────────────
  async track(refId: string) {
    const problem = await this.prisma.problem.findUnique({
      where: { refId },
      select: {
        id: true,
        refId: true,
        title: true,
        status: true,
        createdAt: true,
        updatedAt: true,
        evaluation: {
          select: {
            priorityScore: true,
            priority: true,
            overallGrade: true,
            publishedAt: true,
          },
        },
      },
    });

    if (!problem) throw new NotFoundException(`Ref ID ${refId} not found`);
    return problem;
  }

  // ── Simulated evaluation pipeline ──────────────────────────────────────────
  // In production: replace with an actual AI call (OpenAI / Anthropic / local model)
  private async runEvaluation(problemId: string) {
    // Step 1: mark as processing
    await this.prisma.problem.update({
      where: { id: problemId },
      data: { status: ProblemStatus.PROCESSING },
    });

    // Simulate async evaluation delay (2s in dev)
    await new Promise((r) => setTimeout(r, 2000));

    const problem = await this.prisma.problem.findUnique({
      where: { id: problemId },
    });
    if (!problem) return;

    // Generate scores based on severity + category (deterministic heuristic)
    const base = (problem.severity ?? 5) * 8;
    const scores = {
      socialImpact: this.clamp(base + this.rand(-10, 10)),
      economicImpact: this.clamp(base + this.rand(-15, 5)),
      environmentalImpact: this.clamp(base + this.rand(-20, 15)),
      technicalComplexity: this.clamp(50 + this.rand(-20, 30)),
      urgency: this.clamp(base + this.rand(-8, 12)),
      scalability: this.clamp(base + this.rand(-15, 10)),
      ethicsRights: this.clamp(70 + this.rand(-15, 25)),
      feasibility: this.clamp(50 + this.rand(-20, 20)),
      innovationPotential: this.clamp(60 + this.rand(-15, 25)),
      politicalComplexity: this.clamp(55 + this.rand(-20, 30)),
      longTermSustainability: this.clamp(base + this.rand(-10, 15)),
      globalRelevance: this.clamp(base + this.rand(-5, 10)),
    };

    // Weighted priority score
    const priorityScore = Math.round(
      scores.socialImpact * 0.20 +
      scores.urgency * 0.18 +
      scores.economicImpact * 0.15 +
      scores.environmentalImpact * 0.12 +
      scores.globalRelevance * 0.10 +
      scores.ethicsRights * 0.08 +
      scores.scalability * 0.07 +
      scores.feasibility * 0.05 +
      scores.longTermSustainability * 0.05,
    );

    const priority =
      priorityScore >= 90 ? Priority.CRITICAL :
      priorityScore >= 78 ? Priority.HIGH :
      priorityScore >= 65 ? Priority.ELEVATED :
      priorityScore >= 50 ? Priority.MODERATE : Priority.LOW;

    const overallGrade =
      priorityScore >= 90 ? 'A+' :
      priorityScore >= 80 ? 'A' :
      priorityScore >= 70 ? 'B+' :
      priorityScore >= 60 ? 'B' : 'C';

    // Step 2: create evaluation record
    await this.prisma.evaluation.upsert({
      where: { problemId },
      update: { ...scores, priorityScore, priority, overallGrade, publishedAt: new Date() },
      create: {
        problemId,
        ...scores,
        priorityScore,
        priority,
        overallGrade,
        executiveSummary: `This problem has been evaluated across 12 dimensions. With a priority score of ${priorityScore}/100, it is classified as ${priority.toLowerCase()} priority. Immediate multi-stakeholder coordination is recommended.`,
        rootCauseAnalysis: 'Systemic underinvestment, policy fragmentation, and misaligned economic incentives are the primary root causes identified through our evidence synthesis process.',
        recommendedActions: '1. Establish coordinated governance framework\n2. Fund high-impact pilot programs\n3. Commission comparative effectiveness research\n4. Engage private sector through aligned incentives',
        estimatedBudget: `$${priorityScore > 85 ? '5B - $20B' : priorityScore > 70 ? '500M - $5B' : '50M - $500M'} annually (global coordinated effort)`,
        estimatedTimeline: priorityScore > 85 ? '5–10 years for systemic change' : '3–7 years for measurable impact',
        publishedAt: new Date(),
      },
    });

    // Step 3: mark as published
    await this.prisma.problem.update({
      where: { id: problemId },
      data: { status: ProblemStatus.PUBLISHED },
    });
  }

  private clamp(n: number): number {
    return Math.min(100, Math.max(1, Math.round(n)));
  }

  private rand(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
