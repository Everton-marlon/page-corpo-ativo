import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
  Req,
  Res,
  UseGuards
} from '@nestjs/common';
import { AdminAuthGuard } from './admin-auth.guard.js';
import { AdminService } from './admin.service.js';
import { AuthService } from './auth.service.js';
import {
  ClassDto,
  EnrollmentStatusDto,
  LessonDto,
  LoginDto
} from './admin.dto.js';

type HttpRequest = {
  headers: {
    cookie?: string;
  };
  ip?: string;
  socket: {
    remoteAddress?: string;
  };
};

type HttpResponse = {
  cookie: (
    name: string,
    value: string,
    options: {
      httpOnly: boolean;
      secure: boolean;
      sameSite: 'lax';
      maxAge: number;
      path: string;
    }
  ) => void;
  clearCookie: (name: string, options: { path: string }) => void;
};

function getCookieToken(request: HttpRequest): string | undefined {
  const match = request.headers.cookie?.match(
    /(?:^|;\s*)admin_session=([^;]+)/
  );
  return match ? decodeURIComponent(match[1]) : undefined;
}

@Controller('admin')
export class AdminController {
  constructor(
    private readonly authService: AuthService,
    private readonly adminService: AdminService
  ) {}

  @Post('login')
  login(
    @Body() input: LoginDto,
    @Req() request: HttpRequest,
    @Res({ passthrough: true }) response: HttpResponse
  ) {
    const ipAddress =
      request.ip ??
      request.socket.remoteAddress ??
      'unknown';
    const result = this.authService.login(input.email, input.password, ipAddress);
    response.cookie('admin_session', result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 8 * 60 * 60 * 1000,
      path: '/'
    });
    return { success: true, user: result.user };
  }

  @Get('me')
  @UseGuards(AdminAuthGuard)
  me(@Req() request: HttpRequest) {
    return this.authService.me(getCookieToken(request));
  }

  @Post('logout')
  @UseGuards(AdminAuthGuard)
  logout(
    @Req() request: HttpRequest,
    @Res({ passthrough: true }) response: HttpResponse
  ) {
    this.authService.logout(getCookieToken(request));
    response.clearCookie('admin_session', { path: '/' });
    return { success: true };
  }

  @Get('overview')
  @UseGuards(AdminAuthGuard)
  overview() {
    return this.adminService.overview();
  }

  @Get('enrollments')
  @UseGuards(AdminAuthGuard)
  enrollments() {
    return this.adminService.enrollments();
  }

  @Patch('enrollments/:key/status')
  @UseGuards(AdminAuthGuard)
  updateEnrollmentStatus(
    @Param('key') key: string,
    @Body() input: EnrollmentStatusDto
  ) {
    this.adminService.updateEnrollmentStatus(key, input);
    return { success: true };
  }

  @Get('classes')
  @UseGuards(AdminAuthGuard)
  classes() {
    return this.adminService.classes();
  }

  @Post('classes')
  @UseGuards(AdminAuthGuard)
  createClass(@Body() input: ClassDto) {
    return { id: this.adminService.createClass(input) };
  }

  @Put('classes/:id')
  @UseGuards(AdminAuthGuard)
  updateClass(@Param('id') id: string, @Body() input: ClassDto) {
    this.adminService.updateClass(Number(id), input);
    return { success: true };
  }

  @Get('lessons')
  @UseGuards(AdminAuthGuard)
  lessons(@Query('from') from: string, @Query('to') to: string) {
    return this.adminService.lessons(from, to);
  }

  @Post('lessons')
  @UseGuards(AdminAuthGuard)
  createLesson(@Body() input: LessonDto) {
    return { ids: this.adminService.createLesson(input) };
  }

  @Put('lessons/:id')
  @UseGuards(AdminAuthGuard)
  updateLesson(@Param('id') id: string, @Body() input: LessonDto) {
    this.adminService.updateLesson(Number(id), input);
    return { success: true };
  }

  @Patch('lessons/:id/cancel')
  @UseGuards(AdminAuthGuard)
  cancelLesson(@Param('id') id: string) {
    this.adminService.cancelLesson(Number(id));
    return { success: true };
  }
}
