import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { ProblemsModule } from './problems/problems.module';
import { ExpertsModule } from './experts/experts.module';
import { StatsModule } from './stats/stats.module';
import { PartnersModule } from './partners/partners.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    ProblemsModule,
    ExpertsModule,
    StatsModule,
    PartnersModule,
    HealthModule,
  ],
})
export class AppModule {}
