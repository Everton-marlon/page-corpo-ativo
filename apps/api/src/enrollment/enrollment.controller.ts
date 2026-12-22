import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { EnrollmentDto } from './enrollment.dto.js';
import { EnrollmentService } from './enrollment.service.js';

@ApiTags('Matrícula')
@Controller()
export class EnrollmentController {
  constructor(private readonly enrollmentService: EnrollmentService) {}

  @Post('enrollment')
  submit(@Body() input: EnrollmentDto) {
    return this.enrollmentService.submit(input);
  }
}
