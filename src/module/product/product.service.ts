import { Injectable, NotFoundException } from '@nestjs/common';
import {
  ProductCreateDto,
  ProductQueryParamsDto,
  ProductUpdateDto,
} from './dto/product.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from '@entity/product.entity.js';
import { Repository } from 'typeorm';
import { ResponseListDto } from '@common/meta.js';
import { rangeValidation } from '@common/utils/rangeValidation.js';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async findAll(
    query: ProductQueryParamsDto,
  ): Promise<ResponseListDto<Product>> {
    const { sortBy, sortOrder, page, pageSize, search, searchField, ...rest } =
      query;
    const queryBuilder = this.productRepository
      .createQueryBuilder('qb')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .orderBy(`qb.${sortBy}`, sortOrder);

    if (rest.name) queryBuilder.andWhere({ name: rest.name });

    if (rest.decription) queryBuilder.andWhere({ decription: rest.decription });

    if (rest.id) queryBuilder.andWhere({ id: rest.id });

    const price = rangeValidation(rest.priceFrom, rest.priceTo);
    if (price) queryBuilder.andWhere(price);

    const [items, total] = await queryBuilder.getManyAndCount();

    return {
      items,
      meta: {
        pageSize,
        currentPage: page,
        totalItems: total,
        totalPages: Math.ceil(total / pageSize),
        hasNextPage: page * pageSize < total,
        hasPrevPage: page > 1,
      },
    };
  }

  async findOneById(id: number): Promise<Product | null> {
    return await this.productRepository.findOne({ where: { id } });
  }

  async create(dto: ProductCreateDto): Promise<Product> {
    const product = this.productRepository.create(dto);
    return await this.productRepository.save(product);
  }

  async update(dto: ProductUpdateDto, id: number): Promise<Product> {
    const product = await this.productRepository.findOne({ where: { id } });

    if (!product) throw new NotFoundException(`Product #${id} not found`);

    const newProduct = this.productRepository.merge(product, dto);
    return this.productRepository.save(newProduct);
  }

  async delete(id: number): Promise<Product> {
    const product = await this.productRepository.findOne({ where: { id } });

    if (!product) throw new NotFoundException(`Product #${id} not found`);

    return await this.productRepository.remove(product);
  }
}
