import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthStore } from '../../../core/stores/auth.store';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div class="glass-card w-full max-w-md p-8 animate-fade-in">
        <div class="text-center mb-8">
          <h1 class="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            NeavyInventory
          </h1>
          <p class="text-zinc-400 mt-2">Control total de tu negocio</p>
        </div>

        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
          <div>
            <label class="block text-sm text-zinc-400 mb-1.5">Email</label>
            <input type="email" formControlName="email" class="input-field" placeholder="tu@email.com" />
          </div>
          <div>
            <label class="block text-sm text-zinc-400 mb-1.5">Contraseña</label>
            <input type="password" formControlName="password" class="input-field" placeholder="••••••••" />
          </div>

          @if (error()) {
            <p class="text-red-400 text-sm">{{ error() }}</p>
          }

          <button type="submit" class="btn-primary w-full" [disabled]="form.invalid || authStore.loading()">
            {{ authStore.loading() ? 'Ingresando...' : 'Iniciar sesión' }}
          </button>
        </form>

        <div class="mt-6 text-center text-sm text-zinc-400">
          <a routerLink="/auth/forgot-password" class="text-indigo-400 hover:underline">¿Olvidaste tu contraseña?</a>
          <p class="mt-3">
            ¿No tienes cuenta?
            <a routerLink="/auth/register" class="text-indigo-400 hover:underline">Regístrate</a>
          </p>
        </div>
      </div>
    </div>
  `,
})
export class LoginComponent {
  protected authStore = inject(AuthStore);
  private fb = inject(FormBuilder);

  error = signal('');

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  async onSubmit() {
    if (this.form.invalid) return;
    this.error.set('');
    try {
      const { email, password } = this.form.getRawValue();
      await this.authStore.login(email!, password!);
    } catch (e: unknown) {
      this.error.set('Credenciales inválidas');
    }
  }
}
