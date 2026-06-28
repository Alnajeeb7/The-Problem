import { IsOptional, IsEnum, IsInt, Min, Max } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Category, ProblemStatus, Priority } from '@prisma/client';
import { Type } from 'class-transformer';

export class QueryProblemsDto {
  @ApiPropertyOptional({ enum: Category })
  @IsEnum(Category)
  @IsOptional()
  category?: Category;

  @ApiPropertyOptional({ enum: ProblemStatus })
  @IsEnum(ProblemStatus)
  @IsOptional()
  status?: ProblemStatus;

  @ApiPropertyOptional({ enum: Priority })
  @IsEnum(Priority)
  @IsOptional()
  priority?: Priority;

  @ApiPropertyOptional({ default: 1 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({ default: 12 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  limit?: number = 12;

  @ApiPropertyOptional({ example: 'water scarcity' })
  @IsOptional()
  search?: string;
}
