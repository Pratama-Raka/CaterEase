import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { User } from '@prisma/client';
import bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service.js';
import { toPublicUser } from '../users/user.mapper.js';
import { JWT_REMEMBER_EXPIRES_IN } from './auth.constants.js';
import { LoginDto } from './dto/login.dto.js';


@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async login({ email, password, remember }: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);

    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    return this.buildToken(user, remember);
  }

  private buildToken(user: User, remember = false) {
    const accessToken = this.jwtService.sign(
      { sub: user.id, email: user.email },
      remember ? { expiresIn: JWT_REMEMBER_EXPIRES_IN } : {},
    );

    return { accessToken, user: toPublicUser(user) };
  }
}
