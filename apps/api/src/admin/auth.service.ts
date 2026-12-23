import { randomBytes, createHash } from 'node:crypto';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AdminRepository } from './admin.repository.js';

@Injectable()
export class AuthService {
  private readonly repository = new AdminRepository();

  login(email: string, password: string, ipAddress: string): {
    token: string;
    user: { email: string; name: string };
  } {
    const normalizedEmail = email.trim().toLowerCase();
    if (this.repository.countRecentAttempts(normalizedEmail, ipAddress) >= 5) {
      throw new UnauthorizedException('Credenciais inválidas.');
    }

    const admin = this.repository.findAdminByEmail(normalizedEmail);
    const valid =
      Boolean(admin) &&
      this.repository.verifyPassword(password, admin?.password_hash ?? '');
    if (!valid || !admin) {
      this.repository.recordLoginAttempt(normalizedEmail, ipAddress);
      throw new UnauthorizedException('Credenciais inválidas.');
    }

    this.repository.clearLoginAttempts(normalizedEmail, ipAddress);
    const token = randomBytes(32).toString('base64url');
    const tokenHash = createHash('sha256').update(token).digest('hex');
    const expiresAt = new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString();
    this.repository.createSession(admin.id, tokenHash, expiresAt);
    return {
      token,
      user: { email: admin.email, name: admin.name }
    };
  }

  me(token?: string): { email: string; name: string } {
    const admin = this.authenticate(token);
    return { email: admin.email, name: admin.name };
  }

  logout(token?: string): void {
    if (token) {
      this.repository.deleteSession(this.hashToken(token));
    }
  }

  authenticate(token?: string): {
    id: number;
    email: string;
    name: string;
  } {
    if (!token) throw new UnauthorizedException('Acesso não autorizado.');
    const admin = this.repository.findSession(this.hashToken(token));
    if (!admin) throw new UnauthorizedException('Acesso não autorizado.');
    return admin;
  }

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }
}
