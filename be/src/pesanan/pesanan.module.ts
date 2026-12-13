
import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { PesananController } from './pesanan.controller.js';
import { PesananService } from './pesanan.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [PesananController],
  providers: [PesananService],
})
export class PesananModule {}
