import { Component, inject, OnInit, signal } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { firstValueFrom } from 'rxjs';
import { KpiCardComponent } from '../../shared/generative-ui/components/kpi-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [KpiCardComponent],
  template: `
    <div class="space-y-6">
      <div>
        <h1 class="text-2xl font-bold">Dashboard</h1>
        <p class="text-zinc-400 mt-1">Resumen de tu negocio</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <app-kpi-card [title]="'Ventas Hoy'" [value]="'$0'" [trend]="'up'" [percentage]="0" />
        <app-kpi-card [title]="'Ventas Semana'" [value]="'$0'" [trend]="'up'" [percentage]="0" />
        <app-kpi-card [title]="'Productos'" [value]="productCount().toString()" [trend]="'neutral'" />
        <app-kpi-card [title]="'Stock Bajo'" [value]="lowStockCount().toString()" [trend]="'down'" [percentage]="0" />
      </div>

      <div class="glass-card p-6">
        <h2 class="text-lg font-semibold mb-4">Actividad reciente</h2>
        <p class="text-zinc-400 text-sm">Los módulos de ventas y reportes estarán disponibles en la Fase 2.</p>
      </div>
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  private api = inject(ApiService);
  productCount = signal(0);
  lowStockCount = signal(0);

  async ngOnInit() {
    try {
      const [products, lowStock] = await Promise.all([
        firstValueFrom(this.api.get<{ total: number }>('/products', { limit: 1 })),
        firstValueFrom(this.api.get<unknown[]>('/products/low-stock')),
      ]);
      this.productCount.set(products.total);
      this.lowStockCount.set(lowStock.length);
    } catch { /* user may not have data yet */ }
  }
}
