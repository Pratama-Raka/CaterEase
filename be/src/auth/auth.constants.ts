
import type { JwtSignOptions } from '@nestjs/jwt';
import 'dotenv/config';

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is required');
}

export const JWT_SECRET = process.env.JWT_SECRET;

export const JWT_EXPIRES_IN: JwtSignOptions['expiresIn'] =
  (process.env.JWT_EXPIRES_IN ?? '1d') as JwtSignOptions['expiresIn'];

export const JWT_REMEMBER_EXPIRES_IN: JwtSignOptions['expiresIn'] = '30d';
