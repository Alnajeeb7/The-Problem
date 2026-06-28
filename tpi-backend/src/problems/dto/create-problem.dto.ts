import {
  IsString,
  IsEnum,
  IsOptional,
  IsBoolean,
  IsInt,
  Min,
  Max,
  IsArray,
  IsUrl,
  MaxLength,
  MinLength,
  IsEmail,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Category, Scope } from '@prisma/client';

export class CreateProblemDto {
  @ApiProperty({ example: 'Plastic Pollution in Marine Ecosystems' })
  @IsString()
  @MinLength(10)
  @MaxLength(200)
  title: string;

  @ApiProperty({ example: 'A detailed description of the problem...' })
  @IsString()
  @MinLength(50)
  @MaxLength(10000)
  description: string;

  @ApiProperty({ enum: Category })
  @IsEnum(Category)
  category: Category;

  @ApiPropertyOptional({ enum: Scope, default: Scope.GLOBAL })
  @IsEnum(Scope)
  @IsOptional()
  scope?: Scope;

  @ApiPropertyOptional({ example: 'India' })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  country?: string;

  @ApiPropertyOptional({ example: 'Maharashtra' })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  state?: string;

  @ApiPropertyOptional({ example: 'Mumbai' })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  city?: string;

  @ApiPropertyOptional({ example: '500 million' })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  affectedCount?: string;

  @ApiPropertyOptional({ example: 7, minimum: 1, maximum: 10 })
  @IsInt()
  @Min(1)
  @Max(10)
  @IsOptional()
  severity?: number;

  @ApiPropertyOptional({ type: [String], example: ['https://example.com/study'] })
  @IsArray()
  @IsUrl({}, { each: true })
  @IsOptional()
  references?: string[];

  @ApiPropertyOptional({ type: [String], example: ['Children', 'Communities'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  stakeholders?: string[];

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  @MaxLength(5000)
  existingSolutions?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  @MaxLength(5000)
  expectedOutcome?: string;

  @ApiPropertyOptional()
  @IsEmail()
  @IsOptional()
  submitterEmail?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  @MaxLength(200)
  submitterOrg?: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  consentGiven: boolean;
}
