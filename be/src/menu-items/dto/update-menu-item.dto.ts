import { Transform } from 'class-transformer';
import { IsIn, IsOptional, IsString, MinLength } from 'class-validator';

const trimString = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class UpdateMenuItemDto {
  @IsOptional()
  @IsIn(['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'])
  day?: string;

  @IsOptional()
  @IsIn(['Pagi', 'Malam'])
  mealTime?: string;

  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MinLength(3)
  name?: string;

  @IsOptional()
  @IsString()
  image?: string;
}
