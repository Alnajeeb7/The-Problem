import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { StatsService } from './stats.service';

@ApiTags('stats')
@Controller('stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get()
  @ApiOperation({ summary: 'Get display stats (hero numbers)' })
  findAll() {
    return this.statsService.findAll();
  }

  @Get('dashboard')
  @ApiOperation({ summary: 'Get full dashboard aggregate data' })
  getDashboard() {
    return this.statsService.getDashboard();
  }

  @Get('submissions-over-time')
  @ApiOperation({ summary: 'Monthly submission counts (12 months)' })
  getSubmissionsOverTime() {
    return this.statsService.getSubmissionsOverTime();
  }
}
