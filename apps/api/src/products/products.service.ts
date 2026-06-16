import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { requireBusinessId } from '../common/tenant/tenant.context';
import { CreateProductDto, UpdateProductDto, ProductQueryDto } from './dto/product.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: ProductQueryDto) {
    const businessId = requireBusinessId();
    const { search, categoryId, branchId, status, page = 1, limit = 20 } = query;

    const where: Prisma.ProductWhereInput = {
      businessId,
      deletedAt: null,
      ...(categoryId && { categoryId }),
      ...(branchId && { branchId }),
      ...(status && { status }),
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { sku: { contains: search, mode: 'insensitive' } },
          { barcode: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [items, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        include: { category: true, branch: true },
        orderBy: { name: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string) {
    const businessId = requireBusinessId();
    const product = await this.prisma.product.findFirst({
      where: { id, businessId, deletedAt: null },
      include: { category: true, branch: true, images: true },
    });
    if (!product) throw new NotFoundException('Producto no encontrado');
    return product;
  }

  async create(dto: CreateProductDto) {
    const businessId = requireBusinessId();
    const existing = await this.prisma.product.findFirst({
      where: { businessId, sku: dto.sku, deletedAt: null },
    });
    if (existing) throw new ConflictException('Ya existe un producto con ese SKU');

    return this.prisma.product.create({
      data: {
        ...dto,
        businessId,
        stock: dto.stock ?? 0,
        minStock: dto.minStock ?? 0,
        purchasePrice: dto.purchasePrice ?? 0,
        salePrice: dto.salePrice ?? 0,
      },
      include: { category: true },
    });
  }

  async update(id: string, dto: UpdateProductDto) {
    await this.findOne(id);
    return this.prisma.product.update({
      where: { id },
      data: dto,
      include: { category: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.product.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  async getLowStock() {
    const businessId = requireBusinessId();
    const products = await this.prisma.product.findMany({
      where: { businessId, deletedAt: null, status: 'ACTIVE' },
      include: { category: true },
    });
    return products.filter((p) => Number(p.stock) <= Number(p.minStock));
  }
}
