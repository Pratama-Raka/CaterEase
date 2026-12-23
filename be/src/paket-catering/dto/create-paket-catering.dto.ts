import { Transform } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsInt,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

const trimString = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

const trimStringArray = ({ value }: { value: unknown }) =>
  Array.isArray(value)
    ? value.map((item) => (typeof item === 'string' ? item.trim() : item))
    : value;

export class CreatePaketCateringDto {
  @Transform(trimString)
  @IsString()
  @MinLength(3)
  name: string;

  @Transform(trimString)
  @IsString()
  @MinLength(3)
  description: string;

  @IsInt()
  @Min(1)
  price: number;

  @IsInt()
  @Min(1)
  portions: number;

  @Transform(trimStringArray)
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  @MinLength(1, { each: true })
  features: string[];
}
