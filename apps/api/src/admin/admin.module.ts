import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller.js';
import { AdminAuthGuard } from './admin-auth.guard.js';
import { AdminService } from './admin.service.js';
import { AuthService } from './auth.service.js';

@Module({
  controllers: [AdminController],
  providers: [AdminService, AuthService, AdminAuthGuard]
})
export class AdminModule {}
