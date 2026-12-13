import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateMenuItemDto } from './dto/create-menu-item.dto.js';
import { UpdateMenuItemDto } from './dto/update-menu-item.dto.js';

@Injectable()
export class MenuItemsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(day?: string) {
    return this.prisma.menuItem.findMany({
      where: day ? { day } : undefined,
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const item = await this.prisma.menuItem.findUnique({ where: { id } });
    if (!item) {
      throw new NotFoundException(`MenuItem ${id} tidak ditemukan`);
    }
    return item;
  }

  async create(dto: CreateMenuItemDto) {
    const duplicate = await this.prisma.menuItem.findFirst({
      where: { day: dto.day, mealTime: dto.mealTime, name: dto.name },
    });
    if (duplicate) {
      throw new ConflictException('Menu item sudah ada');
    }
    return this.prisma.menuItem.create({ data: dto });
  }

  async update(id: number, dto: UpdateMenuItemDto) {
    await this.findOne(id);
    return this.prisma.menuItem.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.menuItem.delete({ where: { id } });
  }
}
