import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PesananModule } from './pesanan/pesanan.module.js';

@Module({
  imports: [PesananModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
