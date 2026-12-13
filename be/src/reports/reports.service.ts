import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { ReportFilterDto } from './dto/report-filter.dto.js';

@Injectable()
export class ReportsService {
  constructor(
    private readonly prisma: PrismaService,
  ) { }

  async findAll(query: ReportFilterDto) {
    // Validasi rentang tanggal
    if (
      query.startDate &&
      query.endDate &&
      query.startDate > query.endDate
    ) {
      throw new BadRequestException(
        'Tanggal awal tidak boleh melebihi tanggal akhir',
      );
    }

    // Membuat filter tanggal
    const dateFilter: {
      gte?: Date;
      lt?: Date;
    } = {};

    if (query.startDate) {
      dateFilter.gte = new Date(
        `${query.startDate}T00:00:00.000Z`,
      );
    }

    if (query.endDate) {
      const endDate = new Date(
        `${query.endDate}T00:00:00.000Z`,
      );

      // Agar seluruh tanggal akhir ikut dihitung
      endDate.setUTCDate(endDate.getUTCDate() + 1);

      dateFilter.lt = endDate;
    }

    // Filter Prisma
    const where = {
      ...(Object.keys(dateFilter).length > 0
        ? { createdAt: dateFilter }
        : {}),
      ...(query.status
        ? { status: query.status }
        : {}),
    };

    // Mengambil data dan menghitung ringkasan
    const [
      data,
      totalPesanan,
      pendapatan,
    ] = await this.prisma.$transaction([
      this.prisma.pesanan.findMany({
        where,
        orderBy: {
          createdAt: 'desc',
        },
        select: {
          id: true,
          namaPelanggan: true,
          paketId: true,
          jumlahPaket: true,
          jumlahPorsi: true,
          totalHarga: true,
          status: true,
          createdAt: true,
        },
      }),

      this.prisma.pesanan.count({
        where,
      }),

      this.prisma.pesanan.aggregate({
        where,
        _sum: {
          totalHarga: true,
        },
      }),
    ]);

    return {
      filters: {
        startDate: query.startDate ?? null,
        endDate: query.endDate ?? null,
        status: query.status ?? null,
      },

      summary: {
        totalPesanan,
        totalPendapatan:
          pendapatan._sum.totalHarga ?? 0,
      },

      data,
    };
  }
}