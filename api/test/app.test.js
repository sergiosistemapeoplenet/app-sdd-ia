import assert from 'node:assert/strict';
import test from 'node:test';
import { app, SUPORTE_TI_INSTRUCTIONS } from '../src/app.js';

async function startApp() {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const address = server.address();
  return {
    server,
    baseUrl: `http://127.0.0.1:${address.port}`
  };
}

test('pergunta vazia retorna 400', async () => {
  const { server, baseUrl } = await startApp();

  try {
    const response = await fetch(`${baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pergunta: '' })
    });

    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), { erro: 'Digite uma pergunta.' });
  } finally {
    server.close();
  }
});

test('pergunta acima de 2000 caracteres retorna 400', async () => {
  const { server, baseUrl } = await startApp();

  try {
    const response = await fetch(`${baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pergunta: 'a'.repeat(2001) })
    });

    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), {
      erro: 'A pergunta deve possuir no maximo 2000 caracteres.'
    });
  } finally {
    server.close();
  }
});

test('JSON invalido retorna 400 com mensagem amigavel', async () => {
  const { server, baseUrl } = await startApp();

  try {
    const response = await fetch(`${baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{pergunta:}'
    });

    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), {
      erro: 'O corpo da requisicao deve estar em formato JSON valido.'
    });
  } finally {
    server.close();
  }
});

test('prompt permite somente perguntas de suporte de TI', () => {
  assert.match(SUPORTE_TI_INSTRUCTIONS, /exclusivamente como especialista em suporte tecnico de informatica/i);
  assert.match(SUPORTE_TI_INSTRUCTIONS, /Nao sei responder essa pergunta porque ela nao esta relacionada a suporte de TI/i);
});
