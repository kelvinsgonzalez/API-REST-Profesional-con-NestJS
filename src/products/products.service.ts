import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { SearchProductsDto } from './dto/search-products.dto';

@Injectable()
export class ProductsService {
  private readonly sortable = ['id', 'nombre', 'precio', 'stock', 'sku', 'createdAt', 'updatedAt'];

  constructor(
    @InjectRepository(Product)
    private readonly repo: Repository<Product>,
  ) {}

  async create(dto: CreateProductDto): Promise<Product> {
    const exists = await this.repo.findOne({ where: { sku: dto.sku } });
    if (exists) {
      throw new ConflictException(`El SKU "${dto.sku}" ya existe`);
    }
    const entity = this.repo.create(dto);
    try {
      return await this.repo.save(entity);
    } catch (e: any) {
      if (e?.code === '23505') {
        throw new ConflictException('SKU duplicado');
      }
      throw e;
    }
  }

  async findAll(): Promise<Product[]> {
    return this.repo.find();
  }

  async findOne(id: number): Promise<Product> {
    const found = await this.repo.findOne({ where: { id } });
    if (!found) throw new NotFoundException('Producto no encontrado');
    return found;
  }

  async update(id: number, dto: UpdateProductDto): Promise<Product> {
    const prod = await this.findOne(id);

    if (dto.stock !== undefined && dto.stock < 0) {
      throw new BadRequestException('El stock no puede ser negativo');
    }

    Object.assign(prod, dto);

    try {
      return await this.repo.save(prod);
    } catch (e: any) {
      if (e?.code === '23505') {
        throw new ConflictException('SKU duplicado');
      }
      throw e;
    }
  }

  async remove(id: number): Promise<void> {
    const prod = await this.findOne(id);
    if (prod.stock > 0) {
      throw new ConflictException('No se puede eliminar: stock mayor a 0');
    }
    await this.repo.remove(prod);
  }

  async search(body: SearchProductsDto) {
    const page = body.page ?? 1;
    const limit = body.limit ?? 10;
    const sortBy = this.sortable.includes(body.sortBy ?? 'id') ? (body.sortBy ?? 'id') : 'id';
    const order = (body.order ?? 'ASC').toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const qb: SelectQueryBuilder<Product> = this.repo.createQueryBuilder('p');

    const f = body.filters || {};
    if (f.id) qb.andWhere('p.id = :id', { id: f.id });
    if (f.nombre) qb.andWhere('p.nombre ILIKE :nombre', { nombre: `%${f.nombre}%` });
    if (f.descripcion) qb.andWhere('p.descripcion ILIKE :desc', { desc: `%${f.descripcion}%` });
    if (f.sku) qb.andWhere('p.sku = :sku', { sku: f.sku });

    qb.orderBy(`p.${sortBy}`, order as 'ASC' | 'DESC');
    qb.skip((page - 1) * limit).take(limit);

    const [data, totalItems] = await qb.getManyAndCount();

    return {
      data,
      currentPage: page,
      totalPages: Math.ceil(totalItems / limit) || 1,
      totalItems,
    };
  }
}
