
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateDeliveryDto } from './dto/update-delivery.dto.js';

@Injectable()
export class DeliveryService {
  constructor(private readonly prisma: PrismaService) {}
  findAll() {
    return this.prisma.pesanan.findMany({
      include: {
        delivery: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Mengambil detail pesanan berdasarkan ID
  async findOne(pesananId: string) {
    const pesanan = await this.prisma.pesanan.findUnique({
      where: {
        id: pesananId,
      },
      include: {
        delivery: true,
      },
    });

    if (!pesanan) {
      throw new NotFoundException(
        'Pesanan tidak ditemukan',
      );
    }

    return pesanan;
  }

  // Menyimpan atau memperbarui data pengiriman
  async update(
    pesananId: string,
    dto: UpdateDeliveryDto,
  ) {
    const pesanan = await this.prisma.pesanan.findUnique({
      where: {
        id: pesananId,
      },
      select: {
        id: true,
      },
    });

    if (!pesanan) {
      throw new NotFoundException(
        'Pesanan tidak ditemukan',
      );
    }

    return this.prisma.delivery.upsert({
      where: {
        pesananId,
      },
      create: {
        pesananId,
        ...dto,
      },
      update: {
        ...dto,
      },
    });
  }
}
