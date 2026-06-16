import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-kpi-card',
  standalone: true,
  template: `
    <div class="glass-card p-5 animate-fade-in hover:scale-[1.02] transition-transform duration-200">
      <p class="text-sm text-zinc-400 mb-1">{{ title }}</p>
      <p class="text-2xl font-bold">{{ value }}</p>
      @if (trend && trend !== 'neutral') {
        <p class="text-xs mt-2" [class.text-green-400]="trend === 'up'" [class.text-red-400]="trend === 'down'">
          {{ trend === 'up' ? '↑' : '↓' }} {{ percentage }}%
        </p>
      }
    </div>
  `,
})
export class KpiCardComponent {
  @Input() title = '';
  @Input() value = '';
  @Input() trend: 'up' | 'down' | 'neutral' = 'neutral';
  @Input() percentage = 0;
}
