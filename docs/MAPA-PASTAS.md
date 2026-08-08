# Mapa de pastas — Mundo Tênis

## Escopo

- **Raiz do site:** `Projeto-Mundotenis/`
- **Fora da raiz do site (mesmo workspace de estudos):** `Fron_End/Projetos/` contém dezenas de projetos irmãos (MyHype, Projeto-SportCenter, etc.). Eles **não** fazem parte do runtime do Mundo Tênis; não misturar assets entre pastas.
- **Pastas internas “fora do fluxo”:** `react/`, `scripts/` (agora alvo `tools/`), `assets/icons/` vazia, módulos CSS/JS não linkados pelo HTML.

## Estado atual (inventário)

```
Projeto-Mundotenis/
├── index.html                 # Home — encoding OK · CSS ?v=7
├── README.md
├── .gitignore
├── docs/                      # Documentação profissional (novo)
│   ├── AUDITORIA-PLAYWRIGHT.md
│   ├── ARQUITETURA.md
│   ├── MAPA-PASTAS.md
│   ├── ROADMAP.md
│   ├── brand/
│   └── research/
├── pages/                     # Encoding QUEBRADO
│   ├── catalogo.html          # CSS ?v=3
│   ├── cadastro.html
│   └── sobre.html
├── css/
│   ├── styles.css             # ★ Bundle único usado pelo HTML (~27 KB)
│   ├── variables.css          # Espelho / fonte (não importado pelo HTML)
│   ├── base.css
│   ├── components.css
│   ├── components-ui.css
│   ├── forms.css
│   └── brands-carousel.css    # Parcialmente absorvido em styles.css
├── js/
│   ├── script.js              # ★ Bundle único usado pelo HTML
│   ├── main.js                # Entry modular (não usado pela home)
│   ├── navigation.js
│   ├── reveal.js
│   ├── catalog.js
│   └── form-cadastro.js
├── assets/
│   ├── logo/
│   │   ├── logo-mark.png      # 838 KB — crítico
│   │   ├── logo-mark.svg      # 0,5 KB — preferir
│   │   └── logo-horizontal.png # 1,1 MB
│   ├── images/
│   │   ├── hero-tenis.jpg     # 2,5 MB
│   │   ├── produto-*.jpg      # ~1,3–1,5 MB cada
│   ├── brands/
│   │   ├── official/          # ★ Em uso no carrossel
│   │   ├── cdn/               # Legado
│   │   ├── *.svg              # Legado raiz
│   │   └── referencia-marcas.png
│   └── icons/                 # Vazia
├── react/                     # Kit espelho sem bundler
│   ├── components/
│   ├── styles/tokens.js
│   └── index.js
└── tools/                     # Utilitários Python (ex-scripts/)
    ├── extract_brand_logos.py
    └── update_brand_logos_batch.py
```

## Classificação por papel

| Pasta | Papel | Runtime do site? | Ação |
|-------|-------|------------------|------|
| `index.html` + `pages/` | Conteúdo | Sim | Corrigir encoding pages |
| `css/styles.css` | Estilo publicado | Sim | Manter como artefato de build |
| `css/*.css` (exceto styles) | Fonte modular | Não direto | Documentar como `src` |
| `js/script.js` | Comportamento publicado | Sim | Manter bundle |
| `js/*.js` (exceto script) | Fonte modular | Não direto | Documentar como `src` |
| `assets/logo` + `images` | Mídia | Sim | Otimizar pesos |
| `assets/brands/official` | Logos ativos | Sim | Manter + otimizar |
| `assets/brands/cdn` + svg | Legado | Não | Arquivar |
| `assets/icons` | Reservado | Não | Preencher ou remover |
| `react/` | Prototipação | Não | `labs/` ou Vite |
| `tools/` | Dev tooling | Não | Mantido (scripts/ removida) |
| `docs/` | Documentação | Não | Expandir |

## Árvore alvo (profissional)

```
Projeto-Mundotenis/
├── index.html
├── pages/
├── css/
│   ├── src/                   # variables, base, components, forms…
│   └── styles.css             # gerado ou concatenado (único link HTML)
├── js/
│   ├── src/                   # navigation, reveal, catalog, form…
│   └── script.js              # bundle Live-Server-safe
├── assets/
│   ├── logo/                  # SVG + PNG otimizado
│   ├── images/                # webp/ + jpg fallback
│   ├── brands/
│   │   ├── active/            # só oficiais em uso
│   │   └── _archive/          # cdn, svg, originais
│   └── icons/                 # SVGs de UI (substitui emoji)
├── docs/
│   ├── AUDITORIA-PLAYWRIGHT.md
│   ├── ARQUITETURA.md
│   ├── MAPA-PASTAS.md
│   ├── ROADMAP.md
│   ├── brand/IDENTIDADE.md
│   └── research/BRIEF.md
├── tools/                     # Python e scripts de manutenção
├── labs/react/                # opcional — kit React isolado
├── README.md
└── .gitignore
```

## Ordem de movimentação segura

1. Criar `docs/` e `tools/` (feito nesta auditoria).
2. Mover `scripts/*.py` → `tools/` (sem impacto no site).
3. Corrigir encoding em `pages/` **antes** de qualquer refactor visual.
4. Arquivar brands legadas sob `_archive/` e atualizar paths do carrossel se necessário.
5. Só então reorganizar `css/src` e `js/src` com script de concatenação documentado.
6. Decidir `react/` → `labs/react` ou app Vite separado.

## Pastas irmãs (contexto)

`J:\area de trabalho\Fron_End\Projetos\` lista outros projetos de portfólio. Manter **isolamento total**: nenhum `href` ou asset cruzado. O Mundo Tênis é um repositório autocontido.
