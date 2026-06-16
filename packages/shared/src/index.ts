// Roles
export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  OWNER = 'OWNER',
  MANAGER = 'MANAGER',
  EMPLOYEE = 'EMPLOYEE',
}

// Inventory
export enum MovementType {
  ENTRADA = 'ENTRADA',
  SALIDA = 'SALIDA',
  AJUSTE = 'AJUSTE',
  TRANSFERENCIA = 'TRANSFERENCIA',
}

export enum ProductStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  DISCONTINUED = 'DISCONTINUED',
}

// Sales & Purchases
export enum PaymentMethod {
  EFECTIVO = 'EFECTIVO',
  TRANSFERENCIA = 'TRANSFERENCIA',
  TARJETA = 'TARJETA',
  MIXTO = 'MIXTO',
}

export enum SaleStatus {
  DRAFT = 'DRAFT',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
}

export enum PurchaseStatus {
  DRAFT = 'DRAFT',
  ORDERED = 'ORDERED',
  RECEIVED = 'RECEIVED',
  CANCELLED = 'CANCELLED',
}

export enum SubscriptionStatus {
  ACTIVE = 'ACTIVE',
  TRIAL = 'TRIAL',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED',
}

export enum NotificationType {
  STOCK_LOW = 'STOCK_LOW',
  STOCK_OUT = 'STOCK_OUT',
  SALE_IMPORTANT = 'SALE_IMPORTANT',
  PURCHASE_NEW = 'PURCHASE_NEW',
  AI_RECOMMENDATION = 'AI_RECOMMENDATION',
  SYSTEM = 'SYSTEM',
}

// Generative UI Contract
export type GenerativeComponentType =
  | 'kpi-card'
  | 'inventory-card'
  | 'sales-chart'
  | 'profit-chart'
  | 'product-table'
  | 'customer-table'
  | 'supplier-table'
  | 'stock-alerts'
  | 'ai-insight-card'
  | 'purchase-recommendations'
  | 'dashboard-widget'
  | 'report-widget'
  | 'analytics-widget';

export interface GenerativeUIComponent {
  component: GenerativeComponentType;
  props: Record<string, unknown>;
}

export interface GenerativeUIResponse {
  message?: string;
  components: GenerativeUIComponent[];
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Auth types
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
  role: UserRole;
  businessId?: string;
  branchId?: string;
}

export * from './permissions';
