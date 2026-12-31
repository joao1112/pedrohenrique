# Portfólio de Pedro Henrique

React, TypeScript, Vite e Motion. Fontes locais: Anybody e Instrument Sans.

## Rodar

    npm install
    npm run dev      # desenvolvimento
    npm run build    # versão final, na pasta dist/

A pasta `dist/` funciona em qualquer hospedagem estática (Vercel, Netlify, Hostinger).

## Editar

Todo o conteúdo fica em `src/content.ts`: vídeos, clientes, textos, contatos.

**Colocar um vídeo**

1. Exporte em MP4 (H.264, até 1080p, de preferência abaixo de 15 MB).
2. Salve em `public/videos/`.
3. No vídeo correspondente, preencha `arquivo: 'videos/nome.mp4'` e, se tiver, `capa`.
4. Depois que o Pedro confirmar que editou, mude `confirmado` para `true`.

Sem arquivo, o vídeo toca pelo player oficial do Instagram. Os marcados com `embed: false` só abrem no próprio Instagram. Nada é baixado do Instagram.

**Antes de divulgar**

`MODO_VALIDACAO` precisa estar em `false` (já está): esconde campos vazios e vídeos não confirmados.

## Vinheta

`public/videos/vinheta.mp4` é uma peça gráfica do site, não um trabalho de cliente.
A fonte está em `vinheta/`. Para gerar de novo: `python3 vinheta/render.py` (precisa de Playwright e ffmpeg).
Se o Pedro tiver um reel próprio, troque o `arquivo` do primeiro vídeo da lista.

## Publicação

O GitHub Pages serve a pasta `docs/`. Para atualizar o site: `npm run build:arquivo` e copie
`dist-arquivo/portfolio-pedro-henrique.html` para `docs/index.html`.
