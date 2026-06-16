import { Module } from '@nestjs/common';
import {
  SalesController,
  PurchasesController,
  CustomersController,
  SuppliersController,
  ReportsController,
  NotificationsController,
  AuditController,
} from './stub.controllers';

@Module({
  controllers: [
    SalesController,
    PurchasesController,
    CustomersController,
    SuppliersController,
    ReportsController,
    NotificationsController,
    AuditController,
  ],
})
export class StubsModule {}
