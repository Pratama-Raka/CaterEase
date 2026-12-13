import {
  Controller,
  Get,
  Query,
  UseGuards,
} from '@nestjs/common';

import { ReportsService } from './reports.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { ReportFilterDto } from './dto/report-filter.dto.js';

@UseGuards(JwtAuthGuard)
@Controller('reports')
export class ReportsController {
  constructor(
    private readonly reportsService: ReportsService,
  ) {}

  @Get()
  findAll(@Query() query: ReportFilterDto) {
    return this.reportsService.findAll(query);
  }
}