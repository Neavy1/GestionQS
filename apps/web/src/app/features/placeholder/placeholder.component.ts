import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-placeholder',
  standalone: true,
  template: `
    <div class="glass-card p-12 text-center animate-fade-in">
      <span class="text-4xl mb-4 block">{{ icon }}</span>
      <h2 class="text-xl font-semibold mb-2">{{ title }}</h2>
      <p class="text-zinc-400">{{ description }}</p>
    </div>
  `,
})
export class PlaceholderComponent {
  @Input() title = 'Próximamente';
  @Input() description = 'Este módulo estará disponible en una próxima fase.';
  @Input() icon = '🚀';
}
