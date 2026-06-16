import { Controller, Get, Patch, Body } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { BusinessesService } from './businesses.service';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { PERMISSIONS } from '@neavyinventory/shared';

@ApiTags('Businesses')
@ApiBearerAuth()
@Controller('businesses')
export class BusinessesController {
  constructor(private businessesService: BusinessesService) {}

  @Get('current')
  @RequirePermissions(PERMISSIONS.MANAGE_BUSINESS)
  getCurrent() {
    return this.businessesService.getCurrent();
  }

  @Patch('current')
  @RequirePermissions(PERMISSIONS.MANAGE_BUSINESS)
  update(@Body() data: Record<string, string>) {
    return this.businessesService.update(data);
  }
}
