import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { ProblemsService } from './problems.service';
import { CreateProblemDto } from './dto/create-problem.dto';
import { QueryProblemsDto } from './dto/query-problems.dto';

@ApiTags('problems')
@Controller('problems')
export class ProblemsController {
  constructor(private readonly problemsService: ProblemsService) {}

  /**
   * POST /api/v1/problems
   * Submit a new problem for evaluation
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Submit a new problem for evaluation' })
  @ApiResponse({ status: 201, description: 'Problem submitted successfully' })
  @ApiResponse({ status: 400, description: 'Validation error' })
  create(@Body() dto: CreateProblemDto) {
    return this.problemsService.create(dto);
  }

  /**
   * GET /api/v1/problems
   * List published problems with filters + pagination
   */
  @Get()
  @ApiOperation({ summary: 'List published problems' })
  @ApiResponse({ status: 200, description: 'Paginated problem list' })
  findAll(@Query() query: QueryProblemsDto) {
    return this.problemsService.findAll(query);
  }

  /**
   * GET /api/v1/problems/track/:refId
   * Track submission status by reference ID
   */
  @Get('track/:refId')
  @ApiOperation({ summary: 'Track submission status by reference ID' })
  @ApiParam({ name: 'refId', example: 'TPI-2026-00042' })
  track(@Param('refId') refId: string) {
    return this.problemsService.track(refId);
  }

  /**
   * GET /api/v1/problems/:id
   * Get full problem detail + evaluation by ID or refId
   */
  @Get(':id')
  @ApiOperation({ summary: 'Get full problem + evaluation by ID or refId' })
  findOne(@Param('id') id: string) {
    return this.problemsService.findOne(id);
  }
}
