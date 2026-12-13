import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
<<<<<<< HEAD
import { MembersModule } from './members/members.module.js';

@Module({
  imports: [MembersModule],
=======
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [AuthModule],
>>>>>>> 8eba776291462bc88059b3a5b10ed3cddbb107dd
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
