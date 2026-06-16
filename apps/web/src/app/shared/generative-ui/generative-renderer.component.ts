import { Component, Input, Type } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { GenerativeUIComponent } from '@neavyinventory/shared';
import { KpiCardComponent } from './components/kpi-card.component';
import { SalesChartComponent } from './components/sales-chart.component';

const COMPONENT_MAP: Record<string, Type<unknown>> = {
  'kpi-card': KpiCardComponent,
  'sales-chart': SalesChartComponent,
  'profit-chart': SalesChartComponent,
  'inventory-card': KpiCardComponent,
  'stock-alerts': KpiCardComponent,
  'ai-insight-card': KpiCardComponent,
  'purchase-recommendations': KpiCardComponent,
  'dashboard-widget': KpiCardComponent,
  'report-widget': KpiCardComponent,
  'analytics-widget': SalesChartComponent,
  'product-table': KpiCardComponent,
  'customer-table': KpiCardComponent,
  'supplier-table': KpiCardComponent,
};

@Component({
  selector: 'app-generative-renderer',
  standalone: true,
  imports: [NgComponentOutlet],
  template: `
    @for (comp of components; track $index) {
      @if (getComponent(comp)) {
        <ng-container
          *ngComponentOutlet="getComponent(comp)!; inputs: comp.props"
        />
      }
    }
  `,
})
export class GenerativeRendererComponent {
  @Input() components: GenerativeUIComponent[] = [];

  getComponent(comp: GenerativeUIComponent): Type<unknown> | null {
    return COMPONENT_MAP[comp.component] ?? null;
  }
}

export { COMPONENT_MAP };
