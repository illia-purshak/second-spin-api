import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ProductService } from './product.service.js';
import {
  ProductCreateDto,
  ProductDto,
  ProductQueryParamsDto,
  ProductUpdateDto,
} from './dto/product.dto.js';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  async findAll(@Query() query: ProductQueryParamsDto) {
    return this.productService.findAll(query);
  }

  @Get(':id')
  findOneById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ProductDto | null> {
    return this.productService.findOneById(id);
  }

  @Post()
  create(@Body() dto: ProductCreateDto): Promise<ProductDto> {
    return this.productService.create(dto);
  }

  @Patch()
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ProductUpdateDto,
  ): Promise<ProductDto> {
    return this.productService.update(dto, id);
  }
}
