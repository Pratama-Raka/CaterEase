import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { PaketCateringService } from './paket-catering.service.js';
import { CreatePaketCateringDto } from './dto/create-paket-catering.dto.js';
import { GenerateDescriptionDto } from './dto/generate-description.dto.js';
import { UpdatePaketCateringDto } from './dto/update-paket-catering.dto.js';

@UseGuards(JwtAuthGuard)
@Controller('paket-catering')
export class PaketCateringController {
  constructor(private readonly service: PaketCateringService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreatePaketCateringDto) {
    return this.service.create(dto);
  }

  @Post('generate-description')
  @HttpCode(200)
  generateDescription(@Body() dto: GenerateDescriptionDto) {
    return this.service.generateDescription(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePaketCateringDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
