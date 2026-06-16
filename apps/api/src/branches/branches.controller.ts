import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { BranchesService } from './branches.service';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { PERMISSIONS } from '@neavyinventory/shared';

@ApiTags('Branches')
@ApiBearerAuth()
@Controller('branches')
export class BranchesController {
  constructor(private branchesService: BranchesService) {}

  @Get()
  @RequirePermissions(PERMISSIONS.MANAGE_BRANCHES)
  findAll() {
    return this.branchesService.findAll();
  }

  @Get(':id')
  @RequirePermissions(PERMISSIONS.MANAGE_BRANCHES)
  findOne(@Param('id') id: string) {
    return this.branchesService.findOne(id);
  }

  @Post()
  @RequirePermissions(PERMISSIONS.MANAGE_BRANCHES)
  create(@Body() data: { name: string; code: string; address?: string; phone?: string }) {
    return this.branchesService.create(data);
  }

  @Patch(':id')
  @RequirePermissions(PERMISSIONS.MANAGE_BRANCHES)
  update(@Param('id') id: string, @Body() data: Record<string, unknown>) {
    return this.branchesService.update(id, data);
  }

  @Delete(':id')
  @RequirePermissions(PERMISSIONS.MANAGE_BRANCHES)
  remove(@Param('id') id: string) {
    return this.branchesService.remove(id);
  }
}
