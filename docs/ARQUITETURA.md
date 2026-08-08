# Arquitetura — Mundo Tênis

## Visão

Site estático multi-página (MPA) para loja de tênis, servido via Live Server / `npx serve`. Sem bundler obrigatório no caminho crítico — os entrypoints públicos são:

| Entrypoint | Função |
|------------|--------|
| `index.html` + `pages/*.html` | Conteúdo e SEO |
| `css/styles.css` | Design system publicado |
| `js/script.js` | Interações (IIFE, sem ES modules) |

Motivo do bundle JS sem modules: caminhos com espaços (`area de trabalho`) quebram imports relativos em alguns servidores estáticos.

## Segmentos

1. **Identidade** — tokens em `variables.css` (cores, type, motion, focus)
2. **Layout** — header, hero, grids, footer, carrossel
3. **UI** — botões, badges, alerts, chips de filtro
4. **Formulários** — cadastro + cupom (`localStorage`)
5. **Comportamento** — nav, filtros, máscaras, ViaCEP, reveal
6. **Labs React** — espelho de componentes (não runtime)

## Estratégia de desenvolvimento recomendada

### Curto prazo (manter Live Server)

```
css/src/*.css  --concat-->  css/styles.css
js/src/*.js    --concat-->  js/script.js
```

- HTML só referencia os bundles.
- Documentar no README o comando de rebuild (PowerShell ou Python em `tools/`).
- Versionar `?v=` de forma única em todas as páginas.

### Médio prazo (opcional)

- Vite + multi-page ou migração gradual para React/Next usando `labs/react` como semente.
- Imagens via pipeline de otimização (sharp / squoosh) em `tools/`.

## Design system (tokens)

| Token | Valor | Uso |
|-------|-------|-----|
| `--color-lime` | `#c8f542` | CTA, captions, acento |
| `--color-ink` | `#0e0f12` | Fundo / texto sobre lima |
| `--color-teal` | `#2ec4b6` | Apoio em gradientes |
| `--font-display` | Syne | Títulos / marca |
| `--font-body` | Manrope | Texto corrido |
| `--font-accent` | Space Grotesk | UI, preços, nav |

## Conceitos de produto

- **Promessa:** nacionais e importados — performance + estilo urbano
- **Slogan / H1:** “O mundo aos seus pés.”
- **Conversão primária:** catálogo → detalhe (hoje stub) → cadastro/cupom
- **Prova social de marcas:** marquee de logos oficiais

## Riscos arquiteturais atuais

1. **Dupla fonte de verdade** — editar só `components.css` não altera o site se o HTML aponta para `styles.css`.
2. **Encoding** — páginas internas corrompem SEO.
3. **Mídia** — payload impede LCP aceitável em mobile.
4. **React desconectado** — risco de drift visual vs HTML.

## Contratos de qualidade

- `lang`, title único, 1 H1, description ≤160 caracteres
- CTAs ≥ 44px; focus-visible com `--focus-ring`
- `prefers-reduced-motion` respeitado no carrossel
- Zero mojibake em qualquer página
- Imagens hero/produto ≤ 200 KB (WebP) como meta
