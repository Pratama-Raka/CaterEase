
import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { MenuItemsModule } from './menu-items/menu-items.module.js';
import { PesananModule } from './pesanan/pesanan.module.js';
import { PrismaModule } from './prisma/prisma.module.js';

@Module({
  imports: [PrismaModule, AuthModule, MenuItemsModule, PesananModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
