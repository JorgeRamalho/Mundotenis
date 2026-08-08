# Roadmap — organização e melhorias

Plano derivado da auditoria Playwright (07/08/2026). Ordem pensada para maximizar impacto com baixo risco.

## Fase 0 — Correções bloqueadoras (1 sessão)

- [x] Regravar `pages/catalogo.html`, `pages/sobre.html`, `pages/cadastro.html` em UTF-8
- [x] Remover emojis corrompidos dos filtros; usar texto ou SVG
- [x] Alinhar `?v=` do CSS em todas as páginas (`?v=8`)
- [x] Trocar favicon/`brand__mark` para `logo-mark.svg`
- [x] Re-teste Playwright: regex de mojibake = 0 matches (4/4 páginas)

## Fase 1 — Organização da pasta raiz (1–2 sessões)

- [x] Mover `scripts/*.py` → `tools/`
- [x] Criar `assets/brands/_archive/` e mover `cdn/`, SVGs raiz, `*-original.png`
- [ ] Preencher `assets/icons/` com 3–5 ícones SVG (substitui emoji dos highlights)
- [x] Atualizar README com mapa alvo + link para `docs/`
- [x] Adicionar `docs/brand/IDENTIDADE.md` (paleta, voz, dos/donts)

## Fase 2 — Performance e SEO (2 sessões)

- [ ] Exportar hero e produtos em WebP (larguras 800/1200) + fallback JPG
- [ ] `loading="lazy"` / `fetchpriority="high"` no LCP conforme posição
- [x] Open Graph + Twitter Card + theme-color em todas as páginas
- [ ] JSON-LD `Organization` + `Store`; produtos com `Product`/`Offer`
- [ ] `robots.txt` + `sitemap.xml` quando houver domínio

## Fase 3 — UX / layout (1–2 sessões)

- [ ] Mover carrossel de marcas para baixo do hero (1º viewport = marca + H1 + CTA + imagem)
- [x] Nav mobile: `inert` quando fechado; label Abrir/Fechar
- [ ] Reativar reveal com respeito a `prefers-reduced-motion`
- [ ] Páginas de detalhe de produto (mesmo que estáticas)

## Fase 4 — Arquitetura de código (quando estável)

- [ ] Introduzir `css/src` + `js/src` e script `tools/build-assets.ps1`
- [ ] Decidir: arquivar `react/` em `labs/` **ou** bootstrap Vite
- [ ] Testes Playwright smoke em CI (opcional): home + 3 pages + mobile menu

## Pesquisa planejada (`docs/research/`)

| Estudo | Objetivo | Método |
|--------|----------|--------|
| BRIEF.md | Posicionamento vs concorrentes de tênis BR | Desk research |
| LCP-baseline.md | Medir LCP antes/depois da compressão | Playwright + Performance API |
| copy-audit.md | Tom de voz, hierarquia de CTAs | Heurística + snapshot a11y |
| form-friction.md | Campos do cadastro vs taxa esperada | Contagem de required + UX review |

## Critérios de “projeto profissionalmente organizado”

1. README aponta para docs e explica como rebuildar CSS/JS
2. Zero arquivos mortos no caminho crítico de assets
3. Encoding UTF-8 validado em todas as HTML
4. Uma fonte de verdade documentada para estilos e scripts
5. Auditoria reexecutável (checklist Playwright acima)
