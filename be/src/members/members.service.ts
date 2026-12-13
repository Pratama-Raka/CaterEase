import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateMemberDto } from './dto/create-member.dto.js';
import { UpdateMemberDto } from './dto/update-member.dto.js';
@Injectable()
export class MembersService {
  constructor(private readonly prisma: PrismaService) {}

  
  create(createMemberDto: CreateMemberDto) {
    return this.prisma.member.create({
      data: createMemberDto,
    });
  }

  
  findAll() {
    return this.prisma.member.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  
  async findOne(id: string) {
    const member = await this.prisma.member.findUnique({
      where: { id },
    });

    if (!member) {
      throw new NotFoundException(`Member dengan ID ${id} tidak ditemukan`);
    }

    return member;
  }

  
  async update(id: string, updateMemberDto: UpdateMemberDto) {
    await this.findOne(id); // pastikan datanya ada dulu
    return this.prisma.member.update({
      where: { id },
      data: updateMemberDto,
    });
  }

  
  async remove(id: string) {
    await this.findOne(id); 
    return this.prisma.member.delete({
      where: { id },
    });
  }
}