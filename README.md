# Mundo Tênis

Site front-end para loja de **tênis nacionais e importados**, com identidade visual própria, layout responsivo e formulário de cadastro + cupom prêmio surpresa.

**Slogan:** *O mundo aos seus pés.*

## Como abrir

Com **Live Server** no VS Code/Cursor: clique com o botão direito em `index.html` → *Open with Live Server*.

Ou via terminal:

```bash
npx serve .
```

O site usa `js/script.js` (sem ES modules) para evitar falhas de carregamento em pastas com espaços no caminho.

## Documentação profissional

| Documento | Conteúdo |
|-----------|----------|
| [docs/AUDITORIA-PLAYWRIGHT.md](docs/AUDITORIA-PLAYWRIGHT.md) | Auditoria completa (SEO, UX, layout, tipografia, performance) |
| [docs/ARQUITETURA.md](docs/ARQUITETURA.md) | Estratégia MPA, bundles, tokens, riscos |
| [docs/MAPA-PASTAS.md](docs/MAPA-PASTAS.md) | Inventário atual + árvore alvo |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Fases 0–4 de adequação |
| [docs/brand/IDENTIDADE.md](docs/brand/IDENTIDADE.md) | Paleta, tipografia, voz |
| [docs/research/BRIEF.md](docs/research/BRIEF.md) | Plano de pesquisas |

## Estrutura (resumo)

```
Projeto-Mundotenis/
├── index.html                 # Home
├── pages/                     # Catálogo, cadastro, sobre
├── css/styles.css             # Bundle CSS publicado
├── js/script.js               # Bundle JS publicado
├── assets/                    # Logo, imagens, marcas
├── docs/                      # Auditoria, arquitetura, brand
├── tools/                     # Scripts de manutenção (Python)
└── react/                     # Kit espelho (não é o runtime)
```

> **Status (08/08/2026):** Fase 0 concluída — encoding UTF-8 corrigido nas 4 páginas,
> CSS `?v=8`, logo SVG, Open Graph básico e brands legadas arquivadas.
> Próximo foco: compressão de mídia (WebP) e JSON-LD.

## Identidade visual

| Item | Definição |
|------|-----------|
| Marca | Mundo Tênis |
| Slogan | O mundo aos seus pés. |
| Display | Syne (títulos) |
| Corpo | Manrope |
| Acento | Space Grotesk (botões, legendas, preços) |
| Primária | Lima elétrica `#C8F542` |
| Base | Asfalto `#0E0F12` → `#1A1C22` |
| Apoio | Teal `#2EC4B6` |

## Formulário de cadastro

Coleta: nome, e-mail, telefone, CPF, nascimento, gênero, numeração, estilo, endereço (ViaCEP), origem do contato, observações, opt-in e termos.

Ao enviar com sucesso, gera cupom `MT-AAxxxx` e salva em `localStorage` (`mundoTenisCadastro`).

## Segmento React

A pasta `react/` contém componentes reutilizáveis e tokens. É um kit para integrar em Vite/Next — **não** substitui as páginas HTML estáticas. Destino futuro sugerido: `labs/react/` (ver roadmap).

## Tools

Scripts em `tools/` (extração/atualização de logos). Não fazem parte do runtime do site.
