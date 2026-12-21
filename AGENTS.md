# Diretrizes do projeto

## Metodologia

Este projeto utiliza Specification-Driven Development (SDD).

Antes de implementar qualquer funcionalidade, leia:

- docs/specification.md
- docs/plan.md
- docs/tasks.md
- docs/tests.md

## Regras técnicas

- Utilizar Angular 22.
- Utilizar componentes standalone.
- Utilizar TypeScript.
- Utilizar Signals para gerenciamento de estado.
- Utilizar Reactive Forms para formulários.
- Utilizar HttpClient para comunicação HTTP.
- Utilizar Node.js e Express no backend.
- Integrar a OpenAI através da Responses API.
- Utilizar variáveis de ambiente para credenciais.
- Nunca expor a chave da OpenAI no frontend.

## Regras de implementação

- Implementar somente funcionalidades especificadas.
- Priorizar código simples e organizado.
- Separar responsabilidades.
- Validar os dados recebidos pela API.
- Implementar tratamento de erros.
- Não adicionar dependências sem necessidade.
- Não alterar requisitos sem autorização.

## Processo de desenvolvimento

1. Ler a documentação.
2. Identificar a tarefa solicitada.
3. Implementar a funcionalidade.
4. Executar os testes aplicáveis.
5. Validar os critérios de aceitação.
6. Atualizar o status da tarefa.