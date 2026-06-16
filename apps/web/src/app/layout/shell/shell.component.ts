import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthStore } from '../../core/stores/auth.store';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen gradient-bg flex">
      <!-- Sidebar -->
      <aside
        class="fixed inset-y-0 left-0 z-40 w-64 glass-card rounded-none border-r transform transition-transform duration-300 lg:translate-x-0"
        [class.-translate-x-full]="!sidebarOpen()"
        [class.translate-x-0]="sidebarOpen()"
      >
        <div class="p-6 border-b border-white/5">
          <h1 class="text-lg font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            NeavyInventory
          </h1>
        </div>

        <nav class="p-4 space-y-1">
          @for (item of navItems; track item.route) {
            <a
              [routerLink]="item.route"
              routerLinkActive="bg-indigo-500/20 text-indigo-300"
              class="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-white/5 hover:text-white transition-all duration-200"
              (click)="sidebarOpen.set(false)"
            >
              <span class="text-lg">{{ item.icon }}</span>
              <span class="text-sm font-medium">{{ item.label }}</span>
            </a>
          }
        </nav>
      </aside>

      @if (sidebarOpen()) {
        <div class="fixed inset-0 bg-black/50 z-30 lg:hidden" (click)="sidebarOpen.set(false)"></div>
      }

      <!-- Main -->
      <div class="flex-1 lg:ml-64">
        <header class="sticky top-0 z-20 glass-card rounded-none border-b px-4 lg:px-8 py-4 flex items-center justify-between">
          <button class="lg:hidden text-zinc-400 p-2" (click)="sidebarOpen.set(!sidebarOpen())">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>

          <div class="flex-1"></div>

          <div class="flex items-center gap-4">
            <span class="text-sm text-zinc-400 hidden sm:block">{{ authStore.fullName() }}</span>
            <button (click)="logout()" class="text-sm text-zinc-400 hover:text-white transition-colors">
              Salir
            </button>
          </div>
        </header>

        <main class="p-4 lg:p-8 animate-fade-in">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class ShellComponent {
  protected authStore = inject(AuthStore);
  sidebarOpen = signal(false);

  navItems: NavItem[] = [
    { label: 'Dashboard', icon: '📊', route: '/app/dashboard' },
    { label: 'Inventario', icon: '📦', route: '/app/inventory' },
    { label: 'Ventas', icon: '💰', route: '/app/sales' },
    { label: 'Compras', icon: '🛒', route: '/app/purchases' },
    { label: 'Clientes', icon: '👥', route: '/app/customers' },
    { label: 'Proveedores', icon: '🏭', route: '/app/suppliers' },
    { label: 'Reportes', icon: '📈', route: '/app/reports' },
    { label: 'Maravilla AI', icon: '✨', route: '/app/ai' },
  ];

  logout() {
    this.authStore.logout();
  }
}
