import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding NeavyInventory database...');

  // Plans
  const freePlan = await prisma.plan.upsert({
    where: { name: 'Free' },
    update: {},
    create: {
      name: 'Free',
      description: 'Plan gratuito para empezar',
      price: 0,
      maxUsers: 2,
      maxBranches: 1,
      maxProducts: 100,
      features: { ai: false, reports: 'basic' },
    },
  });

  const proPlan = await prisma.plan.upsert({
    where: { name: 'Pro' },
    update: {},
    create: {
      name: 'Pro',
      description: 'Plan profesional para negocios en crecimiento',
      price: 29.99,
      maxUsers: 10,
      maxBranches: 5,
      maxProducts: 5000,
      features: { ai: true, reports: 'advanced' },
    },
  });

  await prisma.plan.upsert({
    where: { name: 'Business' },
    update: {},
    create: {
      name: 'Business',
      description: 'Plan empresarial con todas las funciones',
      price: 79.99,
      maxUsers: 50,
      maxBranches: 20,
      maxProducts: 50000,
      features: { ai: true, reports: 'full', priority_support: true },
    },
  });

  // Super Admin
  const hashedPassword = await bcrypt.hash('Admin123!', 12);

  const superAdmin = await prisma.user.upsert({
    where: { email: 'admin@neavyinventory.com' },
    update: {},
    create: {
      email: 'admin@neavyinventory.com',
      password: hashedPassword,
      firstName: 'Super',
      lastName: 'Admin',
      role: UserRole.SUPER_ADMIN,
      emailVerified: true,
    },
  });

  // Demo Business
  const demoBusiness = await prisma.business.upsert({
    where: { slug: 'tienda-demo' },
    update: {},
    create: {
      name: 'Tienda Demo Neavy',
      slug: 'tienda-demo',
      description: 'Negocio de demostración',
      email: 'demo@neavyinventory.com',
      phone: '+57 300 123 4567',
      address: 'Calle 100 #15-20',
      city: 'Bogotá',
      country: 'CO',
      currency: 'COP',
    },
  });

  await prisma.subscription.upsert({
    where: { businessId: demoBusiness.id },
    update: {},
    create: {
      businessId: demoBusiness.id,
      planId: proPlan.id,
      status: 'TRIAL',
      trialEnds: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  });

  // Branches
  const branchCentro = await prisma.branch.upsert({
    where: { businessId_code: { businessId: demoBusiness.id, code: 'CENTRO' } },
    update: {},
    create: {
      businessId: demoBusiness.id,
      name: 'Sucursal Centro',
      code: 'CENTRO',
      address: 'Calle 100 #15-20',
      isMain: true,
    },
  });

  const branchNorte = await prisma.branch.upsert({
    where: { businessId_code: { businessId: demoBusiness.id, code: 'NORTE' } },
    update: {},
    create: {
      businessId: demoBusiness.id,
      name: 'Sucursal Norte',
      code: 'NORTE',
      address: 'Carrera 15 #80-10',
    },
  });

  // Owner
  const ownerPassword = await bcrypt.hash('Owner123!', 12);
  const owner = await prisma.user.upsert({
    where: { email: 'owner@demo.com' },
    update: {},
    create: {
      email: 'owner@demo.com',
      password: ownerPassword,
      firstName: 'Carlos',
      lastName: 'García',
      role: UserRole.OWNER,
      businessId: demoBusiness.id,
      branchId: branchCentro.id,
      emailVerified: true,
    },
  });

  // Manager
  const managerPassword = await bcrypt.hash('Manager123!', 12);
  await prisma.user.upsert({
    where: { email: 'manager@demo.com' },
    update: {},
    create: {
      email: 'manager@demo.com',
      password: managerPassword,
      firstName: 'María',
      lastName: 'López',
      role: UserRole.MANAGER,
      businessId: demoBusiness.id,
      branchId: branchCentro.id,
      emailVerified: true,
    },
  });

  // Categories
  const catBebidas = await prisma.category.upsert({
    where: { businessId_name: { businessId: demoBusiness.id, name: 'Bebidas' } },
    update: {},
    create: {
      businessId: demoBusiness.id,
      name: 'Bebidas',
      description: 'Bebidas y refrescos',
      color: '#3B82F6',
    },
  });

  const catSnacks = await prisma.category.upsert({
    where: { businessId_name: { businessId: demoBusiness.id, name: 'Snacks' } },
    update: {},
    create: {
      businessId: demoBusiness.id,
      name: 'Snacks',
      description: 'Snacks y golosinas',
      color: '#F59E0B',
    },
  });

  const catLimpieza = await prisma.category.upsert({
    where: { businessId_name: { businessId: demoBusiness.id, name: 'Limpieza' } },
    update: {},
    create: {
      businessId: demoBusiness.id,
      name: 'Limpieza',
      description: 'Productos de limpieza',
      color: '#10B981',
    },
  });

  // Products
  const products = [
    { name: 'Coca-Cola 350ml', sku: 'BEB-001', barcode: '7701234567890', categoryId: catBebidas.id, stock: 120, minStock: 20, purchasePrice: 1800, salePrice: 2500 },
    { name: 'Agua Cristal 600ml', sku: 'BEB-002', barcode: '7701234567891', categoryId: catBebidas.id, stock: 80, minStock: 15, purchasePrice: 1200, salePrice: 1800 },
    { name: 'Papas Margarita', sku: 'SNK-001', barcode: '7701234567892', categoryId: catSnacks.id, stock: 45, minStock: 10, purchasePrice: 2500, salePrice: 3500 },
    { name: 'Doritos Nacho', sku: 'SNK-002', barcode: '7701234567893', categoryId: catSnacks.id, stock: 5, minStock: 10, purchasePrice: 3200, salePrice: 4500 },
    { name: 'Detergente Ariel 1kg', sku: 'LIM-001', barcode: '7701234567894', categoryId: catLimpieza.id, stock: 30, minStock: 5, purchasePrice: 12000, salePrice: 15500 },
    { name: 'Jabón Protex', sku: 'LIM-002', barcode: '7701234567895', categoryId: catLimpieza.id, stock: 0, minStock: 8, purchasePrice: 3500, salePrice: 4800 },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { businessId_sku: { businessId: demoBusiness.id, sku: p.sku } },
      update: {},
      create: {
        businessId: demoBusiness.id,
        branchId: branchCentro.id,
        ...p,
      },
    });
  }

  // Customer
  await prisma.customer.upsert({
    where: { id: 'seed-customer-1' },
    update: {},
    create: {
      id: 'seed-customer-1',
      businessId: demoBusiness.id,
      name: 'Juan Pérez',
      email: 'juan@email.com',
      phone: '+57 310 987 6543',
    },
  });

  // Supplier
  await prisma.supplier.upsert({
    where: { id: 'seed-supplier-1' },
    update: {},
    create: {
      id: 'seed-supplier-1',
      businessId: demoBusiness.id,
      name: 'Distribuidora ABC',
      email: 'ventas@abc.com',
      phone: '+57 601 234 5678',
    },
  });

  console.log('✅ Seed completed!');
  console.log('');
  console.log('Demo credentials:');
  console.log('  Super Admin: admin@neavyinventory.com / Admin123!');
  console.log('  Owner:       owner@demo.com / Owner123!');
  console.log('  Manager:     manager@demo.com / Manager123!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
