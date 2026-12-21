# Planejamento técnico

## Frontend

Tecnologias:

- Angular 22
- TypeScript
- Standalone Components
- Reactive Forms
- Signals
- HttpClient
- HTML e CSS

## Backend

Tecnologias:

- Node.js
- Express
- SDK oficial da OpenAI
- Variáveis de ambiente

## Modelo de inteligência artificial

gpt-6-luna

## Comunicação

POST /api/chat

## Requisição

{
  "pergunta": "O que é uma API REST?"
}

## Resposta

{
  "resposta": "Uma API REST é..."
}

## Códigos HTTP

200 - Pergunta processada com sucesso.
400 - Pergunta inválida.
502 - Falha na comunicação com a OpenAI.

## Arquitetura

Angular -> API Node.js -> OpenAI

## Segurança

A chave da OpenAI deverá ser armazenada
em uma variável de ambiente no backend.

O arquivo .env não poderá ser versionado.

## Estado da aplicação

O histórico das mensagens será armazenado
em memória utilizando Angular Signals.

O histórico será perdido ao atualizar a página.

Cada pergunta enviada à OpenAI será processada
independentemente das anteriores.

O prompt da OpenAI restringirá as respostas ao suporte técnico
de informática. Perguntas fora desse escopo deverão receber
explicitamente a mensagem informando que o assistente não sabe
responder.