import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException
} from '@nestjs/common';
import { AuthService } from './auth.service.js';

type HttpRequest = {
  headers: {
    authorization?: string;
    cookie?: string;
  };
};

function getToken(request: HttpRequest): string | undefined {
  const authorization = request.headers.authorization;
  if (authorization?.startsWith('Bearer ')) {
    return authorization.slice(7);
  }
  const cookie = request.headers.cookie;
  if (!cookie) return undefined;
  const match = cookie.match(/(?:^|;\s*)admin_session=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : undefined;
}

@Injectable()
export class AdminAuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<HttpRequest>();
    try {
      this.authService.authenticate(getToken(request));
      return true;
    } catch {
      throw new UnauthorizedException('Acesso não autorizado.');
    }
  }
}
