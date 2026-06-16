import { Global, Injectable, OnModuleInit, OnModuleDestroy, Module } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { getBusinessId } from '../common/tenant/tenant.context';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }

  getTenantFilter() {
    const businessId = getBusinessId();
    return businessId ? { businessId } : {};
  }
}

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
