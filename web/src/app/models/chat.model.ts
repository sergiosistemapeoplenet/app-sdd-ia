export interface ChatRequest {
  pergunta: string;
}

export interface ChatResponse {
  resposta: string;
}

export interface ChatErrorResponse {
  erro?: string;
}

export interface ChatMessage {
  pergunta: string;
  resposta: string;
}
