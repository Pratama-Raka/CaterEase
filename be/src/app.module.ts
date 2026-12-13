import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MenuItemsModule } from './menu-items/menu-items.module.js';
import { PrismaModule } from './prisma/prisma.module.js';

@Module({
  imports: [PrismaModule, MenuItemsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
