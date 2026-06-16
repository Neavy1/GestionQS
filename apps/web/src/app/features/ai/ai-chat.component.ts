import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { GenerativeUIResponse } from '@neavyinventory/shared';
import { GenerativeRendererComponent } from '../../shared/generative-ui/generative-renderer.component';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-ai-chat',
  standalone: true,
  imports: [ReactiveFormsModule, GenerativeRendererComponent],
  template: `
    <div class="space-y-6">
      <div>
        <h1 class="text-2xl font-bold flex items-center gap-2">
          <span>✨</span> Maravilla AI
        </h1>
        <p class="text-zinc-400 mt-1">Tu analista virtual de negocio</p>
      </div>

      <div class="glass-card p-6 min-h-[400px] flex flex-col">
        <div class="flex-1 space-y-4 mb-4">
          @if (response()) {
            @if (response()!.message) {
              <p class="text-zinc-300">{{ response()!.message }}</p>
            }
            <app-generative-renderer [components]="response()!.components" />
          } @else {
            <div class="text-center text-zinc-500 py-12">
              <p class="text-lg mb-2">¿En qué puedo ayudarte?</p>
              <p class="text-sm">Pregunta sobre inventario, ventas o recomendaciones</p>
            </div>
          }
        </div>

        <form [formGroup]="form" (ngSubmit)="send()" class="flex gap-3">
          <input
            formControlName="message"
            class="input-field flex-1"
            placeholder="¿Qué debo comprar esta semana?"
          />
          <button type="submit" class="btn-primary" [disabled]="form.invalid || loading()">
            {{ loading() ? '...' : 'Enviar' }}
          </button>
        </form>
      </div>
    </div>
  `,
})
export class AiChatComponent {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  form = this.fb.group({ message: [''] });
  loading = signal(false);
  response = signal<GenerativeUIResponse | null>(null);

  async send() {
    const message = this.form.value.message;
    if (!message) return;
    this.loading.set(true);
    try {
      const res = await firstValueFrom(
        this.api.post<GenerativeUIResponse>('/ai/chat', { message }),
      );
      this.response.set(res);
      this.form.reset();
    } finally {
      this.loading.set(false);
    }
  }
}
