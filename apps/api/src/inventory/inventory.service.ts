import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { MovementType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { requireBusinessId, getTenantContext } from '../common/tenant/tenant.context';
import { CreateMovementDto } from '../products/dto/product.dto';

@Injectable()
export class InventoryService {
  constructor(private prisma: PrismaService) {}

  async getMovements(productId?: string, page = 1, limit = 20) {
    const businessId = requireBusinessId();
    const where = {
      businessId,
      ...(productId && { productId }),
    };

    const [items, total] = await Promise.all([
      this.prisma.inventoryMovement.findMany({
        where,
        include: {
          product: { select: { id: true, name: true, sku: true } },
          user: { select: { id: true, firstName: true, lastName: true } },
          branch: { select: { id: true, name: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.inventoryMovement.count({ where }),
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async createMovement(productId: string, dto: CreateMovementDto) {
    const businessId = requireBusinessId();
    const tenant = getTenantContext();
    if (!tenant) throw new BadRequestException('Contexto de tenant requerido');

    const product = await this.prisma.product.findFirst({
      where: { id: productId, businessId, deletedAt: null },
    });
    if (!product) throw new NotFoundException('Producto no encontrado');

    const stockBefore = Number(product.stock);
    let stockAfter = stockBefore;
    const quantity = dto.quantity;

    switch (dto.type) {
      case MovementType.ENTRADA:
        stockAfter = stockBefore + quantity;
        break;
      case MovementType.SALIDA:
        if (stockBefore < quantity) {
          throw new BadRequestException('Stock insuficiente');
        }
        stockAfter = stockBefore - quantity;
        break;
      case MovementType.AJUSTE:
        stockAfter = quantity;
        break;
      case MovementType.TRANSFERENCIA:
        if (stockBefore < quantity) {
          throw new BadRequestException('Stock insuficiente para transferencia');
        }
        stockAfter = stockBefore - quantity;
        break;
    }

    const [movement] = await this.prisma.$transaction([
      this.prisma.inventoryMovement.create({
        data: {
          type: dto.type as MovementType,
          quantity,
          stockBefore,
          stockAfter,
          reason: dto.reason,
          notes: dto.notes,
          businessId,
          branchId: dto.branchId ?? product.branchId,
          productId,
          userId: tenant.userId,
          transferToBranchId: dto.transferToBranchId,
        },
        include: {
          product: true,
          user: { select: { firstName: true, lastName: true } },
        },
      }),
      this.prisma.product.update({
        where: { id: productId },
        data: { stock: stockAfter },
      }),
    ]);

    return movement;
  }
}
