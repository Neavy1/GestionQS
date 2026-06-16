import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { requireBusinessId } from '../common/tenant/tenant.context';

@Injectable()
export class BusinessesService {
  constructor(private prisma: PrismaService) {}

  async getCurrent() {
    const businessId = requireBusinessId();
    const business = await this.prisma.business.findUnique({
      where: { id: businessId },
      include: { subscription: { include: { plan: true } }, _count: { select: { branches: true, users: true, products: true } } },
    });
    if (!business) throw new NotFoundException('Empresa no encontrada');
    return business;
  }

  async update(data: { name?: string; description?: string; phone?: string; address?: string; city?: string }) {
    const businessId = requireBusinessId();
    return this.prisma.business.update({ where: { id: businessId }, data });
  }
}
