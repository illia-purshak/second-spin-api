import {
  IsDate,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { OmitType, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { DefaultQueryParamsDto } from '@common/meta.js';

export class ProductDto {
  @IsInt()
  @Min(0)
  id: number;

  @IsString()
  @MaxLength(255, { message: 'Name must be at most 255 characters long' })
  name: string;

  @IsString()
  @MaxLength(1000, {
    message: 'Description must be at most 1000 characters long',
  })
  description: string;

  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'Price must be a number with up to 2 decimal places' },
  )
  @Min(0, { message: 'Price must be a positive number' })
  price: number;

  @IsString()
  @MaxLength(255, { message: 'Image URL must be at most 255 characters long' })
  imageUrl: string;

  @IsDate()
  @Type(() => Date)
  updatedAt: Date;

  @IsDate()
  @Type(() => Date)
  createdAt: Date;
}

export class ProductCreateDto extends OmitType(ProductDto, [
  'id',
  'updatedAt',
  'createdAt',
]) {}

export class ProductUpdateDto extends PartialType(ProductCreateDto) {}

export const PRODUCT_SEARCH_WHITELIST = ['id', 'name', 'description'] as const;

export class ProductQueryParamsDto extends DefaultQueryParamsDto({
  searchFields: PRODUCT_SEARCH_WHITELIST,
  sortFields: ['id', 'name', 'decription', 'price', 'updatedAt', 'createdAt'],
  defaultSortBy: 'createdAt',
}) {
  @IsOptional()
  @IsInt()
  @Min(0)
  id: number;

  @IsOptional()
  @IsString()
  @MaxLength(255, { message: 'Requested name is too long' })
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  decription: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  priceFrom: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  priceTo: number;
}
