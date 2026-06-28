import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ExpertsService } from './experts.service';

@ApiTags('experts')
@Controller('experts')
export class ExpertsController {
  constructor(private readonly expertsService: ExpertsService) {}

  @Get()
  @ApiOperation({ summary: 'List all active experts' })
  findAll() {
    return this.expertsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get expert by ID' })
  findOne(@Param('id') id: string) {
    return this.expertsService.findOne(id);
  }
}
