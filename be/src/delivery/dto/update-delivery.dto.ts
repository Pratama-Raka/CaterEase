
import {
  IsIn,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

import { DELIVERY_STATUSES } from '../delivery.constants.js';

export class UpdateDeliveryDto {
  @IsOptional()
  @IsIn([...DELIVERY_STATUSES])
  status?: (typeof DELIVERY_STATUSES)[number];

  @IsOptional()
  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  waktuKedatangan?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  catatan?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  alamat?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  namaPenerima?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  nomorPenerima?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  namaKurir?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  nomorKurir?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  buktiUrl?: string;
}
