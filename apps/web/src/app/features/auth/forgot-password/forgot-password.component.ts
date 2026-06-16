import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div class="glass-card w-full max-w-md p-8 animate-fade-in">
        <h1 class="text-xl font-bold mb-2">Recuperar contraseña</h1>
        <p class="text-zinc-400 text-sm mb-6">Te enviaremos instrucciones a tu email</p>

        @if (sent()) {
          <p class="text-green-400 mb-4">{{ message() }}</p>
        } @else {
          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
            <input type="email" formControlName="email" class="input-field" placeholder="tu@email.com" />
            <button type="submit" class="btn-primary w-full" [disabled]="form.invalid || loading()">
              Enviar instrucciones
            </button>
          </form>
        }

        <a routerLink="/auth/login" class="block mt-6 text-center text-indigo-400 text-sm hover:underline">
          Volver al login
        </a>
      </div>
    </div>
  `,
})
export class ForgotPasswordComponent {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  loading = signal(false);
  sent = signal(false);
  message = signal('');

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  async onSubmit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    try {
      const res = await firstValueFrom(
        this.api.post<{ message: string }>('/auth/forgot-password', this.form.value),
      );
      this.message.set(res.message);
      this.sent.set(true);
    } finally {
      this.loading.set(false);
    }
  }
}
