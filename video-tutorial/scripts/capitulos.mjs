/**
 * Gera ../tutorial/capitulos.json a partir do roteiro e das durações da voz: título,
 * início (em segundos) e as abas do app de cada capítulo — o player oferece "ir direto"
 * para o capítulo da aba aberta. Rode depois de gerar a voz.
 */
import fs from 'node:fs';
import path from 'node:path';

import { FPS, linhaDoTempo } from '../src/roteiro.js';

const duracoes = JSON.parse(fs.readFileSync('public/voz/duracoes.json', 'utf8'));
const cenas = linhaDoTempo(duracoes);
const total = cenas.reduce((n, c) => n + c.duracao, 0);

const capitulos = [];
for (const c of cenas) {
  if (c.capitulo) capitulos.push({ titulo: c.capitulo, inicio: Math.round((c.inicio / FPS) * 10) / 10, abas: [] });
  if (c.abas && capitulos.length) capitulos[capitulos.length - 1].abas.push(...c.abas);
}

const destino = path.resolve('../tutorial/capitulos.json');
fs.mkdirSync(path.dirname(destino), { recursive: true });
fs.writeFileSync(destino, JSON.stringify({ duracao: Math.round(total / FPS), capitulos }, null, 2) + '\n');
console.log(`ok: ${capitulos.length} capítulos, ${Math.round(total / FPS)} s ->`, destino);
