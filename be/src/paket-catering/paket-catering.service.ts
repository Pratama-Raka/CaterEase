import {
  BadGatewayException,
  ConflictException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePaketCateringDto } from './dto/create-paket-catering.dto.js';
import { GenerateDescriptionDto } from './dto/generate-description.dto.js';
import { UpdatePaketCateringDto } from './dto/update-paket-catering.dto.js';

interface GroqResponse {
  choices?: { message?: { content?: string } }[];
}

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

  async generateDescription(dto: GenerateDescriptionDto) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      throw new ServiceUnavailableException(
        'Integrasi LLM belum dikonfigurasi (GROQ_API_KEY).',
      );
    }

    const details = [
      `Nama paket: ${dto.name}`,
      dto.price ? `Harga: Rp${dto.price}` : null,
      dto.portions ? `Jumlah porsi: ${dto.portions}` : null,
      dto.features?.length ? `Fitur: ${dto.features.join(', ')}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    let response: Response;
    try {
      response = await fetch(
        process.env.GROQ_API_URL ??
          'https://api.groq.com/openai/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: process.env.GROQ_MODEL ?? 'openai/gpt-oss-20b',
            reasoning_effort: 'low',
            temperature: 0.7,
            max_tokens: 300,
            messages: [
              {
                role: 'system',
                content:
                  'Kamu adalah copywriter bisnis katering. Buat deskripsi paket katering dalam Bahasa Indonesia yang singkat, menarik, dan jelas dalam 1-2 kalimat.',
              },
              {
                role: 'user',
                content: `${details}\n\nBuat deskripsi paket katering yang sesuai.`,
              },
            ],
          }),
        },
      );
    } catch {
      throw new BadGatewayException('Gagal menghubungi layanan LLM.');
    }

    if (!response.ok) {
      throw new BadGatewayException(
        `Layanan LLM gagal memproses permintaan (${response.status}).`,
      );
    }

    const data = (await response.json()) as GroqResponse;
    const description = data.choices?.[0]?.message?.content?.trim();
    if (!description) {
      throw new BadGatewayException(
        'Layanan LLM tidak mengembalikan deskripsi.',
      );
    }

    return { description };
  }
}
