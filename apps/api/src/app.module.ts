import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ContactModule } from './contact/contact.module.js';
import { EnrollmentModule } from './enrollment/enrollment.module.js';
import { AdminModule } from './admin/admin.module.js';

@Module({
  imports: [ContactModule, EnrollmentModule, AdminModule],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
