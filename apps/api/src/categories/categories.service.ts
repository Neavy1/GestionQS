import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { requireBusinessId } from '../common/tenant/tenant.context';
import { CreateCategoryDto, UpdateCategoryDto } from '../products/dto/product.dto';

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const businessId = requireBusinessId();
    return this.prisma.category.findMany({
      where: { businessId, deletedAt: null },
      orderBy: { name: 'asc' },
      include: { _count: { select: { products: true } } },
    });
  }

  async findOne(id: string) {
    const businessId = requireBusinessId();
    const category = await this.prisma.category.findFirst({
      where: { id, businessId, deletedAt: null },
    });
    if (!category) throw new NotFoundException('Categoría no encontrada');
    return category;
  }

  async create(dto: CreateCategoryDto) {
    const businessId = requireBusinessId();
    const existing = await this.prisma.category.findFirst({
      where: { businessId, name: dto.name, deletedAt: null },
    });
    if (existing) throw new ConflictException('Ya existe una categoría con ese nombre');

    return this.prisma.category.create({
      data: { ...dto, businessId },
    });
  }

  async update(id: string, dto: UpdateCategoryDto) {
    await this.findOne(id);
    return this.prisma.category.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.category.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}
