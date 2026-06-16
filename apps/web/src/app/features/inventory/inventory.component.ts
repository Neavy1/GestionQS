import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { firstValueFrom } from 'rxjs';

interface Product {
  id: string;
  name: string;
  sku: string;
  barcode?: string;
  stock: number;
  minStock: number;
  purchasePrice: number;
  salePrice: number;
  status: string;
  category?: { name: string };
}

interface PaginatedProducts {
  items: Product[];
  total: number;
  page: number;
  totalPages: number;
}

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [ReactiveFormsModule, DecimalPipe],
  template: `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold">Inventario</h1>
          <p class="text-zinc-400 mt-1">{{ total() }} productos</p>
        </div>
        <button class="btn-primary" (click)="showForm.set(!showForm())">
          {{ showForm() ? 'Cancelar' : '+ Nuevo producto' }}
        </button>
      </div>

      <!-- Search -->
      <div class="flex gap-3">
        <input
          type="search"
          class="input-field flex-1"
          placeholder="Buscar por nombre, SKU o código de barras..."
          [value]="searchQuery()"
          (input)="onSearch($event)"
        />
      </div>

      <!-- Create Form -->
      @if (showForm()) {
        <div class="glass-card p-6 animate-slide-in">
          <h2 class="text-lg font-semibold mb-4">Nuevo producto</h2>
          <form [formGroup]="productForm" (ngSubmit)="createProduct()" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input formControlName="name" class="input-field" placeholder="Nombre" />
            <input formControlName="sku" class="input-field" placeholder="SKU" />
            <input formControlName="barcode" class="input-field" placeholder="Código de barras" />
            <input formControlName="unit" class="input-field" placeholder="Unidad" />
            <input type="number" formControlName="stock" class="input-field" placeholder="Stock" />
            <input type="number" formControlName="minStock" class="input-field" placeholder="Stock mínimo" />
            <input type="number" formControlName="purchasePrice" class="input-field" placeholder="Precio compra" />
            <input type="number" formControlName="salePrice" class="input-field" placeholder="Precio venta" />
            <button type="submit" class="btn-primary sm:col-span-2" [disabled]="productForm.invalid || saving()">
              {{ saving() ? 'Guardando...' : 'Guardar producto' }}
            </button>
          </form>
        </div>
      }

      <!-- Products Table -->
      @if (loading()) {
        <div class="space-y-3">
          @for (i of [1,2,3,4,5]; track i) {
            <div class="skeleton h-16"></div>
          }
        </div>
      } @else {
        <div class="glass-card overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead>
                <tr class="border-b border-white/5 text-zinc-400">
                  <th class="text-left p-4 font-medium">Producto</th>
                  <th class="text-left p-4 font-medium hidden sm:table-cell">SKU</th>
                  <th class="text-right p-4 font-medium">Stock</th>
                  <th class="text-right p-4 font-medium hidden md:table-cell">Precio</th>
                  <th class="text-right p-4 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody>
                @for (product of products(); track product.id) {
                  <tr class="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td class="p-4">
                      <p class="font-medium">{{ product.name }}</p>
                      @if (product.category) {
                        <p class="text-xs text-zinc-500">{{ product.category.name }}</p>
                      }
                    </td>
                    <td class="p-4 text-zinc-400 hidden sm:table-cell">{{ product.sku }}</td>
                    <td class="p-4 text-right">
                      <span
                        [class.text-red-400]="product.stock <= product.minStock"
                        [class.text-yellow-400]="product.stock > 0 && product.stock <= product.minStock"
                        [class.text-green-400]="product.stock > product.minStock"
                      >
                        {{ product.stock }}
                      </span>
                    </td>
                    <td class="p-4 text-right hidden md:table-cell">
                      {{ product.salePrice | number:'1.0-0' }}
                    </td>
                    <td class="p-4 text-right">
                      <button
                        class="text-xs text-indigo-400 hover:underline"
                        (click)="openMovement(product)"
                      >
                        Movimiento
                      </button>
                    </td>
                  </tr>
                } @empty {
                  <tr>
                    <td colspan="5" class="p-8 text-center text-zinc-400">
                      No hay productos. Crea el primero.
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }

      <!-- Movement Modal -->
      @if (selectedProduct()) {
        <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" (click)="selectedProduct.set(null)">
          <div class="glass-card p-6 w-full max-w-md" (click)="$event.stopPropagation()">
            <h3 class="text-lg font-semibold mb-4">Movimiento: {{ selectedProduct()!.name }}</h3>
            <form [formGroup]="movementForm" (ngSubmit)="createMovement()" class="space-y-4">
              <select formControlName="type" class="input-field">
                <option value="ENTRADA">Entrada</option>
                <option value="SALIDA">Salida</option>
                <option value="AJUSTE">Ajuste</option>
                <option value="TRANSFERENCIA">Transferencia</option>
              </select>
              <input type="number" formControlName="quantity" class="input-field" placeholder="Cantidad" />
              <input formControlName="reason" class="input-field" placeholder="Motivo" />
              <button type="submit" class="btn-primary w-full" [disabled]="movementForm.invalid">Registrar</button>
            </form>
          </div>
        </div>
      }
    </div>
  `,
})
export class InventoryComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  products = signal<Product[]>([]);
  total = signal(0);
  loading = signal(true);
  saving = signal(false);
  showForm = signal(false);
  searchQuery = signal('');
  selectedProduct = signal<Product | null>(null);

  productForm = this.fb.group({
    name: ['', Validators.required],
    sku: ['', Validators.required],
    barcode: [''],
    unit: ['unidad'],
    stock: [0],
    minStock: [0],
    purchasePrice: [0],
    salePrice: [0],
  });

  movementForm = this.fb.group({
    type: ['ENTRADA', Validators.required],
    quantity: [1, [Validators.required, Validators.min(0.001)]],
    reason: [''],
  });

  async ngOnInit() {
    await this.loadProducts();
  }

  async loadProducts(search?: string) {
    this.loading.set(true);
    try {
      const params: Record<string, string | number> = { limit: 50 };
      if (search) params['search'] = search;
      const res = await firstValueFrom(
        this.api.get<PaginatedProducts>('/products', params),
      );
      this.products.set(res.items);
      this.total.set(res.total);
    } finally {
      this.loading.set(false);
    }
  }

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
    this.loadProducts(value || undefined);
  }

  async createProduct() {
    if (this.productForm.invalid) return;
    this.saving.set(true);
    try {
      await firstValueFrom(this.api.post('/products', this.productForm.value));
      this.productForm.reset({ unit: 'unidad', stock: 0, minStock: 0, purchasePrice: 0, salePrice: 0 });
      this.showForm.set(false);
      await this.loadProducts();
    } finally {
      this.saving.set(false);
    }
  }

  openMovement(product: Product) {
    this.selectedProduct.set(product);
    this.movementForm.reset({ type: 'ENTRADA', quantity: 1, reason: '' });
  }

  async createMovement() {
    const product = this.selectedProduct();
    if (!product || this.movementForm.invalid) return;
    await firstValueFrom(
      this.api.post(`/inventory/movements/${product.id}`, this.movementForm.value),
    );
    this.selectedProduct.set(null);
    await this.loadProducts();
  }
}
