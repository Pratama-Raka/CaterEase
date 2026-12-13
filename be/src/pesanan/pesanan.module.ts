import { Module } from '@nestjs/common';
import { PesananService } from './pesanan.service.js';
import { PesananController } from './pesanan.controller.js';

@Module({
  controllers: [PesananController],
  providers: [PesananService],
})
export class PesananModule {}
