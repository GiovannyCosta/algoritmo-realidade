import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { perguntas } from '../js/module/quiz-data.js';
import { calcularResultado, classificar } from '../js/module/quiz.js';

test('quiz possui 12 situações válidas e pesos entre 0 e 3', () => {
  assert.equal(perguntas.length, 12);
  perguntas.forEach((pergunta) => {
    assert.ok(pergunta.texto.length > 20);
    assert.ok(pergunta.opcoes.length >= 3);
    pergunta.opcoes.forEach((opcao) => assert.ok(opcao.pontos >= 0 && opcao.pontos <= 3));
  });
});

test('pontuação é normalizada de 0 a 100', () => {
  assert.equal(calcularResultado(Array(12).fill(0)).nota, 0);
  assert.equal(calcularResultado(Array(12).fill(3)).nota, 100);
  assert.equal(calcularResultado(Array(12).fill(2)).nota, 67);
});

test('classificações cobrem os limites definidos', () => {
  assert.match(classificar(0).titulo, /Atenção/);
  assert.match(classificar(40).titulo, /caminho certo/);
  assert.match(classificar(70).titulo, /Bons hábitos/);
  assert.match(classificar(90).titulo, /Excelente/);
});

test('HTML não repete IDs e contém os componentes essenciais', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  ['main-nav', 'direitos', 'seguranca', 'digital-habits-quiz', 'quiz-results', 'sobre'].forEach(
    (id) => assert.ok(ids.includes(id)),
  );
  assert.doesNotMatch(html, /Wesley/);
});
