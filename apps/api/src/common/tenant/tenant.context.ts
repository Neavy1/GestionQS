import { AsyncLocalStorage } from 'async_hooks';

export interface TenantContextData {
  userId: string;
  businessId?: string;
  branchId?: string;
  role: string;
}

export const tenantStorage = new AsyncLocalStorage<TenantContextData>();

export function getTenantContext(): TenantContextData | undefined {
  return tenantStorage.getStore();
}

export function getBusinessId(): string | undefined {
  return tenantStorage.getStore()?.businessId;
}

export function requireBusinessId(): string {
  const businessId = getBusinessId();
  if (!businessId) {
    throw new Error('Business context required');
  }
  return businessId;
}
