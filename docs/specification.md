# Especificação funcional

## Nome do projeto

Assistente Inteligente de Suporte Técnico

## Objetivo

Desenvolver uma aplicação web que permita ao usuário
realizar perguntas de informática e receber respostas
geradas por inteligência artificial.

## Requisitos funcionais

RF01 - Permitir que o usuário digite uma pergunta.

RF02 - Enviar a pergunta para a inteligência artificial.

RF03 - Exibir a resposta recebida.

RF04 - Exibir um indicador de carregamento durante
o processamento da pergunta.

RF05 - Exibir mensagens de erro quando necessário.

RF06 - Exibir o histórico de perguntas e respostas
durante a utilização da aplicação.

RF07 - Permitir limpar o histórico exibido.

## Regras de negócio

RN01 - Uma pergunta não pode estar vazia.

RN02 - Uma pergunta deve possuir no máximo
2000 caracteres.

RN03 - Não permitir novos envios enquanto uma
pergunta estiver sendo processada.

RN04 - A inteligência artificial deve atuar como
especialista em suporte técnico de informática.

RN05 - As respostas devem ser em português.

RN06 - A inteligência artificial somente poderá responder
perguntas relacionadas a suporte técnico de informática.

RN07 - Perguntas fora do escopo de suporte técnico de TI
devem receber a resposta: "Não sei responder essa pergunta
porque ela não está relacionada a suporte de TI."

## Requisitos não funcionais

RNF01 - A aplicação deve possuir layout responsivo.

RNF02 - A chave da OpenAI deve permanecer no backend.

RNF03 - A comunicação deve utilizar HTTP e JSON.

RNF04 - O sistema deve apresentar mensagens de erro
amigáveis ao usuário.

## Fora do escopo

- Autenticação de usuários.
- Banco de dados.
- Histórico persistente.
- Memória conversacional da inteligência artificial.
- Publicação em produção.