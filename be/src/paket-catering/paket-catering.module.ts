import { Module } from '@nestjs/common';
import { PaketCateringController } from './paket-catering.controller.js';
import { PaketCateringService } from './paket-catering.service.js';

@Module({
  controllers: [PaketCateringController],
  providers: [PaketCateringService],
})
export class PaketCateringModule {}
