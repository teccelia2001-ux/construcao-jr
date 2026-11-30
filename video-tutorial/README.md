# Vídeo tutorial do app da JR Construções

Vídeo explicando cada função do app, aberto pelo botão **❓ Tutorial → Vídeo tutorial**
(mesmo padrão do vídeo do sistema de Programação). O MP4 pronto fica em
`../tutorial/tutorial-construtora.mp4`, a capa em `../tutorial/tutorial-capa.jpg` e os
capítulos em `../tutorial/capitulos.json`.

| Parte | Ferramenta |
| --- | --- |
| Montagem | Remotion 4.0.547 (cada cena é um componente React animado quadro a quadro) |
| Cenas 3D (abertura e encerramento) | three.js com `@remotion/three`: a casa se monta tijolo por tijolo |
| Fonte | Poppins, via `@fontsource/poppins` (a mesma do app) |
| Voz | edge-tts, voz neural Francisca (pt-BR) |
| Legendas | geradas no código, sincronizadas com cada fala |
| Trilha | gerada por código (`scripts/gerar-trilha.mjs`) |
| Telas do app | capturas do app rodando localmente com um banco de demonstração (nomes fictícios), pelo Chromium sem janela |

## Refazer o vídeo

1. `npm install` nesta pasta e `python3 -m pip install edge-tts`.
2. Na raiz do repositório: `python3 -m http.server 8766`.
3. Capturas: `node captura/capturar.cjs` (dados de demonstração em `captura/demo.cjs`).
4. Voz, trilha e capítulos: `node scripts/gerar-voz.mjs`, `node scripts/gerar-trilha.mjs` e `node scripts/capitulos.mjs`.
5. Render:
   `npx remotion render src/index.jsx Tutorial out/tutorial-construtora.mp4 --codec h264 --crf 26`
   e `npx remotion still src/index.jsx Capa out/capa.png`; depois copie o MP4 para `../tutorial/`
   e converta a capa para `../tutorial/tutorial-capa.jpg`.
   No Linux sem placa de vídeo, acrescente `--gl=swangle` (e `--browser-executable=` se o Chrome do Remotion não baixar).

O texto falado fica em `src/roteiro.js`: mudou o texto, refaça a voz, os capítulos e o render.
Mudou o app (uma tela nova, um botão que mudou de lugar)? Refaça as capturas também.
