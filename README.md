# Mapa Interativo do Nordeste (Vite + React + Tailwind + PWA)

## Como usar (local)
1. Instale dependências:
   ```
   npm install
   ```
2. Rode em desenvolvimento:
   ```
   npm run dev
   ```
3. Build:
   ```
   npm run build
   npm run preview
   ```

## O que está incluso
- Vite + React app
- Leaflet para mapa
- Tailwind CSS (já configurado)
- Service worker básico e manifest (PWA)
- Rotas para páginas de cada estado

## Deploy sugerido
- Netlify, Vercel ou GitHub Pages.

## Ícones PWA gerados
Inclui ícones de estilo geografia (bússola/pino - placeholders). Substitua `icons/*` por imagens reais se desejar.

## Deploy com Vercel (um clique)
Clique no botão abaixo para criar um deploy automático no Vercel (será pedido que conecte ao seu GitHub):
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/import/project?template=https://github.com/username/repo)

> Troque `https://github.com/username/repo` pelo link do seu repositório após subir o código ao GitHub.

## Service Worker (Workbox)
Atualizei `sw.js` para usar o CDN do Workbox (precache + estratégias de cache):
- **Precaching**: lista básica incluída — atualize durante o build para versões com revisão (workbox-cli ou workbox-build).
- **Cache-first**: para assets estáticos (CSS/JS/Images).
- **Network-first**: para chamadas à API do IBGE (garante dados atualizados).

### Para gerar um service worker com Workbox durante o build:
1. Instale Workbox CLI (opcional):
   ```bash
   npm install --save-dev workbox-cli
   ```
2. Gere um SW com `workbox generateSW` ou use `workbox-build` no script de build. Consulte https://developers.google.com/web/tools/workbox.

