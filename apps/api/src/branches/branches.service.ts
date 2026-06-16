import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { requireBusinessId } from '../common/tenant/tenant.context';

@Injectable()
export class BranchesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const businessId = requireBusinessId();
    return this.prisma.branch.findMany({
      where: { businessId, deletedAt: null },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    const businessId = requireBusinessId();
    const branch = await this.prisma.branch.findFirst({
      where: { id, businessId, deletedAt: null },
    });
    if (!branch) throw new NotFoundException('Sucursal no encontrada');
    return branch;
  }

  async create(data: { name: string; code: string; address?: string; phone?: string }) {
    const businessId = requireBusinessId();
    const existing = await this.prisma.branch.findFirst({
      where: { businessId, code: data.code },
    });
    if (existing) throw new ConflictException('Ya existe una sucursal con ese código');

    return this.prisma.branch.create({ data: { ...data, businessId } });
  }

  async update(id: string, data: Partial<{ name: string; address: string; phone: string; isActive: boolean }>) {
    await this.findOne(id);
    return this.prisma.branch.update({ where: { id }, data });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.branch.update({ where: { id }, data: { deletedAt: new Date() } });
  }
}
