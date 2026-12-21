import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChatRequest, ChatResponse } from '../models/chat.model';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://app-sdd-ia-1i1b.onrender.com/api/chat';

  enviarPergunta(pergunta: string): Observable<ChatResponse> {
    const request: ChatRequest = { pergunta };
    return this.http.post<ChatResponse>(this.apiUrl, request);
  }
}
