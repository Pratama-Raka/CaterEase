import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

import { AuthModule } from './auth/auth.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { MembersModule } from './members/members.module.js';
import { UsersModule } from './users/users.module.js';
import { MenuItemsModule } from './menu-items/menu-items.module.js';
import { PesananModule } from './pesanan/pesanan.module.js';

import { DashboardModule } from './dashboard/dashboard.module.js';
import { ReportsModule } from './reports/reports.module.js';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    MembersModule,
    UsersModule,
    MenuItemsModule,
    PesananModule,
    DashboardModule,
    ReportsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }