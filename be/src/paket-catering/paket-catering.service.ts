import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePaketCateringDto } from './dto/create-paket-catering.dto.js';
import { UpdatePaketCateringDto } from './dto/update-paket-catering.dto.js';

@Injectable()
export class PaketCateringService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.paketCatering.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const paket = await this.prisma.paketCatering.findUnique({
      where: { id },
    });
    if (!paket) {
      throw new NotFoundException(`Paket catering ${id} tidak ditemukan`);
    }
    return paket;
  }

  async create(dto: CreatePaketCateringDto) {
    const duplicate = await this.prisma.paketCatering.findFirst({
      where: { name: dto.name },
    });
    if (duplicate) {
      throw new ConflictException('Paket catering sudah ada');
    }
    return this.prisma.paketCatering.create({ data: dto });
  }

  async update(id: number, dto: UpdatePaketCateringDto) {
    await this.findOne(id);

    if (dto.name) {
      const duplicate = await this.prisma.paketCatering.findFirst({
        where: { name: dto.name, id: { not: id } },
      });
      if (duplicate) {
        throw new ConflictException('Paket catering sudah ada');
      }
    }

    return this.prisma.paketCatering.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.paketCatering.delete({ where: { id } });
  }
}
