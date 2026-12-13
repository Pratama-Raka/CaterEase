import { IsIn, IsOptional, IsString, MinLength } from 'class-validator';

export class UpdateMenuItemDto {
  @IsOptional()
  @IsIn(['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'])
  day?: string;

  @IsOptional()
  @IsIn(['Pagi', 'Malam'])
  mealTime?: string;

  @IsOptional()
  @IsString()
  @MinLength(3)
  name?: string;

  @IsOptional()
  @IsString()
  image?: string;
}
