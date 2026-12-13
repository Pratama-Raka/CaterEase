import { PartialType } from '@nestjs/mapped-types';
import { CreatePesananDto } from './create-pesanan.dto.js';

export class UpdatePesananDto extends PartialType(CreatePesananDto) {}
