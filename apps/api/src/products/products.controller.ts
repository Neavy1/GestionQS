import { Controller, Get, Post, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { CreateProductDto, UpdateProductDto, ProductQueryDto } from './dto/product.dto';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { PERMISSIONS } from '@neavyinventory/shared';

@ApiTags('Products')
@ApiBearerAuth()
@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @Get()
  @RequirePermissions(PERMISSIONS.VIEW_INVENTORY)
  @ApiOperation({ summary: 'Listar productos con paginación y filtros' })
  findAll(@Query() query: ProductQueryDto) {
    return this.productsService.findAll(query);
  }

  @Get('low-stock')
  @RequirePermissions(PERMISSIONS.VIEW_INVENTORY)
  @ApiOperation({ summary: 'Productos con stock bajo o agotado' })
  getLowStock() {
    return this.productsService.getLowStock();
  }

  @Get(':id')
  @RequirePermissions(PERMISSIONS.VIEW_INVENTORY)
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Post()
  @RequirePermissions(PERMISSIONS.MANAGE_INVENTORY)
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  @Patch(':id')
  @RequirePermissions(PERMISSIONS.MANAGE_INVENTORY)
  update(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    return this.productsService.update(id, dto);
  }

  @Delete(':id')
  @RequirePermissions(PERMISSIONS.MANAGE_INVENTORY)
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
}
