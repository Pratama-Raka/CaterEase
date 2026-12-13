import type { User } from '@prisma/client';

export type PublicUser = Pick<User, 'id' | 'name' | 'email' | 'phone'>;

export function toPublicUser({ id, name, email, phone }: User): PublicUser {
  return { id, name, email, phone };
}
