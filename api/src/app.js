import express from 'express';
import OpenAI from 'openai';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

const envPath = fileURLToPath(new URL('../.env', import.meta.url));
dotenv.config({ path: envPath });

export const SUPORTE_TI_INSTRUCTIONS =
  'Voce atua exclusivamente como especialista em suporte tecnico de informatica. ' +
  'Responda somente a perguntas relacionadas a computadores, redes, sistemas operacionais, ' +
  'software, hardware, seguranca, internet, aplicativos e outros assuntos diretamente relacionados a suporte de TI. ' +
  'Nao responda perguntas sobre outros assuntos. Para qualquer pergunta fora desse escopo, diga exatamente: ' +
  '"Nao sei responder essa pergunta porque ela nao esta relacionada a suporte de TI." ' +
  'Responda sempre em portugues.';

export const app = express();

app.use(express.json());
app.use((request, response, next) => {
  response.header('Access-Control-Allow-Origin', '*');
  response.header('Access-Control-Allow-Headers', 'Content-Type');
  response.header('Access-Control-Allow-Methods', 'POST, OPTIONS');

  if (request.method === 'OPTIONS') {
    response.sendStatus(204);
    return;
  }

  next();
});

app.post('/api/chat', async (request, response) => {
  const pergunta = request.body?.pergunta;

  if (typeof pergunta !== 'string' || pergunta.trim().length === 0) {
    response.status(400).json({ erro: 'Digite uma pergunta.' });
    return;
  }

  if (pergunta.length > 2000) {
    response.status(400).json({ erro: 'A pergunta deve possuir no maximo 2000 caracteres.' });
    return;
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    response.status(502).json({ erro: 'Nao foi possivel processar a pergunta no momento.' });
    return;
  }

  try {
    const openai = new OpenAI({ apiKey });
    const result = await openai.responses.create({
      model: 'gpt-6-luna',
      instructions: SUPORTE_TI_INSTRUCTIONS,
      input: pergunta.trim()
    });

    const resposta = result.output_text?.trim();
    if (!resposta) {
      throw new Error('A resposta da OpenAI veio vazia.');
    }

    response.status(200).json({ resposta });
  } catch (error) {
    console.error('Falha ao integrar com a OpenAI:', error);
    response.status(502).json({ erro: 'Nao foi possivel processar a pergunta no momento.' });
  }
});

app.use((error, request, response, next) => {
  if (error instanceof SyntaxError && 'body' in error) {
    response.status(400).json({ erro: 'O corpo da requisicao deve estar em formato JSON valido.' });
    return;
  }

  next(error);
});
