# Cenários de teste

## CT01 - Pergunta válida

Dado que o usuário digitou uma pergunta válida
Quando clicar em Enviar
Então deverá receber uma resposta da IA.

## CT02 - Pergunta vazia

Dado que o usuário não digitou uma pergunta
Então o botão Enviar deverá permanecer desabilitado.

## CT03 - Limite de caracteres

Dado que uma pergunta ultrapassa 2000 caracteres
Quando for validada
Então o envio deverá ser impedido.

## CT04 - Carregamento

Dado que uma pergunta foi enviada
Enquanto a resposta estiver sendo processada
Então deverá ser exibida uma mensagem de carregamento.

## CT05 - Histórico

Dado que duas perguntas foram respondidas
Então ambas deverão permanecer visíveis na tela.

## CT06 - Falha na API

Dado que o backend está indisponível
Quando enviar uma pergunta
Então deverá ser exibida uma mensagem de erro.

## CT07 - Segurança

Dado que a aplicação está em execução
Então nenhuma chave da OpenAI deverá estar presente
no código-fonte ou nas requisições do frontend.

## CT08 - Limpar histórico

Dado que existem mensagens cadastradas
Quando clicar em Limpar
Então as mensagens deverão ser removidas.

## CT09 - Pergunta relacionada a suporte de TI

Dado que o usuário envia uma pergunta sobre computadores,
redes, software, hardware, segurança ou outro assunto de TI
Quando a pergunta é processada pela OpenAI
Então deverá receber uma resposta em português.

## CT10 - Pergunta fora do escopo de suporte de TI

Dado que o usuário envia uma pergunta fora do assunto de TI
Quando a pergunta é processada pela OpenAI
Então deverá responder que não sabe responder porque o assunto
não está relacionado a suporte de TI.

## CT11 - Configuração do prompt restritivo

Dado que o backend cria a instrução enviada à OpenAI
Quando o prompt é configurado
Então ele deve limitar o assistente exclusivamente a suporte de TI
e definir a resposta padrão para assuntos fora do escopo.