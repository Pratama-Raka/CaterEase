import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class DashboardService {
  constructor(
    private readonly prisma: PrismaService,
  ) { }

  async getSummary() {
    const [
      totalUsers,
      totalMenuItems,
      totalPesanan,
      pendapatan,
      statusPesanan,
    ] = await this.prisma.$transaction([
      this.prisma.user.count(),

      this.prisma.menuItem.count(),

      this.prisma.pesanan.count(),

      this.prisma.pesanan.aggregate({
        _sum: {
          totalHarga: true,
        },
      }),

      this.prisma.pesanan.groupBy({
        by: ['status'],
        _count: {
          _all: true,
        },
      }),
    ]);

    return {
      totalUsers,
      totalMenuItems,
      totalPesanan,
      totalPendapatan: pendapatan._sum.totalHarga ?? 0,
      statusPesanan: statusPesanan.map((item) => ({
        status: item.status,
        total: item._count._all,
      })),
    };
  }
}