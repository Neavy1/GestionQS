import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthStore } from '../../../core/stores/auth.store';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div class="glass-card w-full max-w-md p-8 animate-fade-in">
        <div class="text-center mb-8">
          <h1 class="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Crear cuenta
          </h1>
          <p class="text-zinc-400 mt-2">Comienza a gestionar tu negocio</p>
        </div>

        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-sm text-zinc-400 mb-1.5">Nombre</label>
              <input formControlName="firstName" class="input-field" />
            </div>
            <div>
              <label class="block text-sm text-zinc-400 mb-1.5">Apellido</label>
              <input formControlName="lastName" class="input-field" />
            </div>
          </div>
          <div>
            <label class="block text-sm text-zinc-400 mb-1.5">Nombre del negocio</label>
            <input formControlName="businessName" class="input-field" />
          </div>
          <div>
            <label class="block text-sm text-zinc-400 mb-1.5">Email</label>
            <input type="email" formControlName="email" class="input-field" />
          </div>
          <div>
            <label class="block text-sm text-zinc-400 mb-1.5">Contraseña</label>
            <input type="password" formControlName="password" class="input-field" />
          </div>

          @if (error()) {
            <p class="text-red-400 text-sm">{{ error() }}</p>
          }

          <button type="submit" class="btn-primary w-full" [disabled]="form.invalid || authStore.loading()">
            {{ authStore.loading() ? 'Creando...' : 'Crear cuenta' }}
          </button>
        </form>

        <p class="mt-6 text-center text-sm text-zinc-400">
          ¿Ya tienes cuenta?
          <a routerLink="/auth/login" class="text-indigo-400 hover:underline">Inicia sesión</a>
        </p>
      </div>
    </div>
  `,
})
export class RegisterComponent {
  protected authStore = inject(AuthStore);
  private fb = inject(FormBuilder);
  error = signal('');

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    businessName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  async onSubmit() {
    if (this.form.invalid) return;
    this.error.set('');
    try {
      await this.authStore.register(this.form.getRawValue() as {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        businessName: string;
      });
    } catch {
      this.error.set('Error al crear la cuenta');
    }
  }
}
