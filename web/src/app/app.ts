import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ChatMessage, ChatErrorResponse } from './models/chat.model';
import { ChatService } from './services/chat.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly formBuilder = inject(FormBuilder);
  private readonly chatService = inject(ChatService);

  protected readonly historico = signal<ChatMessage[]>([]);
  protected readonly carregando = signal(false);
  protected readonly mensagemErro = signal('');

  protected readonly formulario = this.formBuilder.nonNullable.group({
    pergunta: ['', [Validators.required, Validators.maxLength(2000)]],
  });

  protected enviarPergunta(): void {
    if (this.formulario.invalid || this.carregando()) {
      this.formulario.markAllAsTouched();
      return;
    }

    const pergunta = this.formulario.controls.pergunta.value.trim();
    if (!pergunta) {
      this.formulario.controls.pergunta.setErrors({ required: true });
      return;
    }

    this.carregando.set(true);
    this.mensagemErro.set('');
    this.formulario.controls.pergunta.disable();

    this.chatService.enviarPergunta(pergunta).subscribe({
      next: ({ resposta }) => {
        this.historico.update((mensagens) => [
          ...mensagens,
          { pergunta, resposta },
        ]);
        this.formulario.reset();
        this.formulario.controls.pergunta.enable();
        this.carregando.set(false);
      },
      error: (error: HttpErrorResponse) => {
        const respostaErro = error.error as ChatErrorResponse | undefined;
        this.mensagemErro.set(
          respostaErro?.erro ??
            'Nao foi possivel conectar ao assistente. Tente novamente.',
        );
        this.formulario.controls.pergunta.enable();
        this.carregando.set(false);
      },
    });
  }

  protected limparHistorico(): void {
    this.historico.set([]);
    this.mensagemErro.set('');
  }
}
