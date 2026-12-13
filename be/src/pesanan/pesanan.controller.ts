
import { Controller, Get, Param, Patch, Body } from '@nestjs/common';
import { PesananService } from './pesanan.service.js';

@Controller('pesanan')
export class PesananController {
  constructor(private readonly pesananService: PesananService) {}

  @Get()
  findAll() {
    return this.pesananService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pesananService.findOne(id);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: string,
  ) {
    return this.pesananService.updateStatus(id, status);
  }
}
