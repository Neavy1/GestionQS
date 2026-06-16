import { UserRole } from './index';

export const PERMISSIONS = {
  // Super Admin
  MANAGE_SYSTEM: 'manage:system',
  MANAGE_PLANS: 'manage:plans',
  MANAGE_SUBSCRIPTIONS: 'manage:subscriptions',
  VIEW_GLOBAL_METRICS: 'view:global_metrics',

  // Business
  MANAGE_BUSINESS: 'manage:business',
  MANAGE_USERS: 'manage:users',
  MANAGE_BRANCHES: 'manage:branches',

  // Inventory
  VIEW_INVENTORY: 'view:inventory',
  MANAGE_INVENTORY: 'manage:inventory',
  MANAGE_MOVEMENTS: 'manage:movements',

  // Sales
  VIEW_SALES: 'view:sales',
  MANAGE_SALES: 'manage:sales',

  // Purchases
  VIEW_PURCHASES: 'view:purchases',
  MANAGE_PURCHASES: 'manage:purchases',

  // Customers & Suppliers
  VIEW_CUSTOMERS: 'view:customers',
  MANAGE_CUSTOMERS: 'manage:customers',
  VIEW_SUPPLIERS: 'view:suppliers',
  MANAGE_SUPPLIERS: 'manage:suppliers',

  // Reports
  VIEW_REPORTS: 'view:reports',
  EXPORT_REPORTS: 'export:reports',

  // AI
  USE_AI: 'use:ai',
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  [UserRole.SUPER_ADMIN]: Object.values(PERMISSIONS),
  [UserRole.OWNER]: [
    PERMISSIONS.MANAGE_BUSINESS,
    PERMISSIONS.MANAGE_USERS,
    PERMISSIONS.MANAGE_BRANCHES,
    PERMISSIONS.VIEW_INVENTORY,
    PERMISSIONS.MANAGE_INVENTORY,
    PERMISSIONS.MANAGE_MOVEMENTS,
    PERMISSIONS.VIEW_SALES,
    PERMISSIONS.MANAGE_SALES,
    PERMISSIONS.VIEW_PURCHASES,
    PERMISSIONS.MANAGE_PURCHASES,
    PERMISSIONS.VIEW_CUSTOMERS,
    PERMISSIONS.MANAGE_CUSTOMERS,
    PERMISSIONS.VIEW_SUPPLIERS,
    PERMISSIONS.MANAGE_SUPPLIERS,
    PERMISSIONS.VIEW_REPORTS,
    PERMISSIONS.EXPORT_REPORTS,
    PERMISSIONS.USE_AI,
  ],
  [UserRole.MANAGER]: [
    PERMISSIONS.VIEW_INVENTORY,
    PERMISSIONS.MANAGE_INVENTORY,
    PERMISSIONS.MANAGE_MOVEMENTS,
    PERMISSIONS.VIEW_SALES,
    PERMISSIONS.MANAGE_SALES,
    PERMISSIONS.VIEW_PURCHASES,
    PERMISSIONS.MANAGE_PURCHASES,
    PERMISSIONS.VIEW_CUSTOMERS,
    PERMISSIONS.MANAGE_CUSTOMERS,
    PERMISSIONS.VIEW_SUPPLIERS,
    PERMISSIONS.MANAGE_SUPPLIERS,
    PERMISSIONS.VIEW_REPORTS,
    PERMISSIONS.EXPORT_REPORTS,
    PERMISSIONS.USE_AI,
  ],
  [UserRole.EMPLOYEE]: [
    PERMISSIONS.VIEW_INVENTORY,
    PERMISSIONS.MANAGE_MOVEMENTS,
    PERMISSIONS.VIEW_SALES,
    PERMISSIONS.MANAGE_SALES,
    PERMISSIONS.VIEW_CUSTOMERS,
  ],
};

export function hasPermission(role: UserRole, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}
