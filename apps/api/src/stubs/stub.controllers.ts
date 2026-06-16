import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Sales')
@ApiBearerAuth()
@Controller('sales')
export class SalesController {
  @Get()
  findAll() {
    return { message: 'Sales module - coming soon', items: [] };
  }
}

@ApiTags('Purchases')
@ApiBearerAuth()
@Controller('purchases')
export class PurchasesController {
  @Get()
  findAll() {
    return { message: 'Purchases module - coming soon', items: [] };
  }
}

@ApiTags('Customers')
@ApiBearerAuth()
@Controller('customers')
export class CustomersController {
  @Get()
  findAll() {
    return { message: 'Customers module - coming soon', items: [] };
  }
}

@ApiTags('Suppliers')
@ApiBearerAuth()
@Controller('suppliers')
export class SuppliersController {
  @Get()
  findAll() {
    return { message: 'Suppliers module - coming soon', items: [] };
  }
}

@ApiTags('Reports')
@ApiBearerAuth()
@Controller('reports')
export class ReportsController {
  @Get()
  findAll() {
    return { message: 'Reports module - coming soon', items: [] };
  }
}

@ApiTags('Notifications')
@ApiBearerAuth()
@Controller('notifications')
export class NotificationsController {
  @Get()
  findAll() {
    return { message: 'Notifications module - coming soon', items: [] };
  }
}

@ApiTags('Audit')
@ApiBearerAuth()
@Controller('audit')
export class AuditController {
  @Get()
  findAll() {
    return { message: 'Audit module - coming soon', items: [] };
  }
}
