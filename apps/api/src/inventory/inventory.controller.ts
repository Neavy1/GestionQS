import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { InventoryService } from './inventory.service';
import { CreateMovementDto } from '../products/dto/product.dto';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { PERMISSIONS } from '@neavyinventory/shared';

@ApiTags('Inventory')
@ApiBearerAuth()
@Controller('inventory')
export class InventoryController {
  constructor(private inventoryService: InventoryService) {}

  @Get('movements')
  @RequirePermissions(PERMISSIONS.VIEW_INVENTORY)
  @ApiOperation({ summary: 'Historial de movimientos de inventario' })
  getMovements(
    @Query('productId') productId?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.inventoryService.getMovements(productId, page, limit);
  }

  @Post('movements/:productId')
  @RequirePermissions(PERMISSIONS.MANAGE_MOVEMENTS)
  @ApiOperation({ summary: 'Registrar movimiento de inventario' })
  createMovement(
    @Param('productId') productId: string,
    @Body() dto: CreateMovementDto,
  ) {
    return this.inventoryService.createMovement(productId, dto);
  }
}
