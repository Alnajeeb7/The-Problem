import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ExpertsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.expert.findMany({
      where: { active: true },
      orderBy: { order: 'asc' },
    });
  }

  findOne(id: string) {
    return this.prisma.expert.findUnique({ where: { id } });
  }
}
