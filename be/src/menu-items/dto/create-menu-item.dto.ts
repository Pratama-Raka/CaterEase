import { IsIn, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateMenuItemDto {
  @IsIn(['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'])
  day: string;

  @IsIn(['Pagi', 'Malam'])
  mealTime: string;

  @IsString()
  @MinLength(3)
  name: string;

  @IsOptional()
  @IsString()
  image?: string;
}
