
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PesananService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.pesanan.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const pesanan = await this.prisma.pesanan.findUnique({
      where: { id },
    });

    if (!pesanan) {
      throw new NotFoundException('Pesanan tidak ditemukan');
    }

    return pesanan;
  }

  async updateStatus(id: string, status: string) {
    await this.findOne(id);

    return this.prisma.pesanan.update({
      where: { id },
      data: { status },
    });
  }
}
