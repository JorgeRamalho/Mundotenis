# Auditoria Playwright — Mundo Tênis

**URL auditada:** http://127.0.0.1:5502/index.html  
**Data:** 07/08/2026  
**Ferramenta:** Playwright MCP (navigate, evaluate, snapshot, screenshot, network, console)  
**Viewports:** 1440×900 (desktop), 768×1024 (tablet), 390×844 (mobile)

## Resumo executivo

A home apresenta identidade visual madura, tipografia expressiva e responsividade estável (sem overflow horizontal, CTAs tocáveis). O bloqueio crítico está nas páginas internas (`pages/*`): encoding UTF-8 corrompido. O segundo bloqueio é performance de mídia (≈6,8 MB só em imagens de conteúdo + logo de 838 KB).

| Dimensão | Nota | Veredicto |
|----------|------|-----------|
| SEO | 45/100 | Meta básica ok na home; falta OG/JSON-LD; pages quebradas |
| Usabilidade | 72/100 | Bom na home; encoding e a11y do menu mobile limitam |
| Responsividade | 82/100 | Breakpoints 900/600 eficazes |
| Layout | 76/100 | Hero forte; carrossel compete no 1º viewport |
| Identidade visual | 86/100 | Tokens claros; emojis enfraquecem o sistema |
| Tipografia | 84/100 | Hierarquia Syne/Manrope/Space Grotesk consistente |
| Performance | 34/100 | Imagens e logo sem otimização |
| Estrutura de projeto | 48/100 | Bundles + módulos duplicados; pastas órfãs |

**Média:** ≈66/100 (com P0 de encoding e performance puxando para baixo)

## Evidências Playwright

### Network (home)

- 23 requests, todos HTTP 200
- Sem erros/warnings de console
- Dependências externas: Google Fonts (CSS + 3 woff2)
- Assets locais: `styles.css?v=7`, `script.js`, 10 logos official, hero via CSS, 3 produtos lazy

### SEO (DOM)

| Check | Home | pages/* |
|-------|------|---------|
| `lang="pt-BR"` | sim | sim |
| `<title>` legível | sim | **não** (mojibake) |
| `meta description` | sim | **corrompida** |
| Open Graph / Twitter | não | não |
| `canonical` | não | não |
| JSON-LD | 0 | 0 |
| `theme-color` | não | não |
| 1× H1 | sim | sim (texto ok em partes) |
| Alts de produto | sim | parcial |

### Usabilidade / a11y

- Tap targets: botões 54px; menu 44×44 — dentro do alvo ≥44px
- Labels do formulário de cadastro associados aos controles
- 14 campos required no cadastro
- Menu mobile: `aria-expanded` existe; label permanece “Abrir menu”
- Nav fechado continua no accessibility tree (coords negativas) — preferir `inert` / `hidden`
- Highlights usam emoji (👟📱🎁) em vez de ícones do sistema visual

### Responsividade

| Viewport | Product grid | Nav |
|----------|--------------|-----|
| 1440 | 3 colunas | inline |
| 768 | 2 colunas | hamburger |
| 390 | 1 coluna | hamburger |

Overflow-X: não detectado nos três viewports.

### Tipografia medida (desktop)

- Body: Manrope
- H1: Syne 800, 64px, branco
- `.hero__brand`: Syne 800, 28px, `#c8f542`
- Captions: Space Grotesk 13px uppercase

### Encoding — falha confirmada

Título real no browser em `/pages/catalogo.html`:

```text
CatÃ¡logo | Mundo TÃªnis
```

Filtros: `ðŸ‡§ðŸ‡· Nacional`, `âœˆï¸ Importado`, etc.  
Mesmo padrão em `cadastro.html` e `sobre.html`.  
`index.html` está correto.

## Achados por prioridade

### P0 — corrigir agora

1. Regravar `pages/*.html` em UTF-8 sem BOM (ou converter Latin-1→UTF-8 corretamente)
2. Comprimir / converter imagens (WebP) e substituir `logo-mark.png` (838 KB) por SVG/PNG otimizado (~2–8 KB)

### P1 — curto prazo

3. Meta social + JSON-LD Organization/Store + Product nas fichas
4. Unificar cache-bust (`?v=7` na home vs `?v=3` nas pages)
5. Arquivar logos não usados (`svg/`, `cdn/`, `*-original.png`)
6. Definir fonte única de verdade para CSS e JS (ver `ARQUITETURA.md`)

### P2 — médio prazo

7. Reposicionar carrossel de marcas após o hero
8. Ícones SVG no lugar de emoji
9. `inert` no nav fechado; texto “Fechar menu”
10. Decidir destino de `react/` (labs vs Vite)

## Protocolo de re-teste

```text
1. browser_navigate → index + pages
2. browser_resize → 1440 / 768 / 390
3. browser_evaluate → title, mojibake regex, overflowX, tap sizes
4. browser_network_requests(static:true)
5. browser_console_messages(level:warning)
6. browser_take_screenshot fullPage + viewport
```

Critério de aceite encoding: `/Ã.|â.|ðŸ/` **não** deve casar em `document.body.innerText`.
