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

## Estrutura por segmento

```
Projeto-Mundotenis/
├── index.html                 # Home
├── pages/
│   ├── catalogo.html          # Catálogo com filtros
│   ├── cadastro.html          # Formulário + cupom
│   └── sobre.html             # Identidade, tipografia e cores
├── css/
│   ├── styles.css             # Entry (imports)
│   ├── variables.css          # Tokens: cores, fontes, degradês
│   ├── base.css               # Reset e tipografia
│   ├── components.css         # Layout / hero / grid
│   ├── components-ui.css      # Botões, badges, alerts
│   └── forms.css              # Formulário de cadastro
├── js/
│   ├── main.js                # Entry
│   ├── navigation.js          # Header + menu mobile
│   ├── reveal.js              # Animação on-scroll
│   ├── catalog.js             # Filtros do catálogo
│   └── form-cadastro.js       # Validação, máscaras, ViaCEP, cupom
├── assets/
│   ├── logo/                  # Logo marca e símbolo
│   └── images/                # Hero e produtos
└── react/                     # Segmento React espelhado
    ├── components/
    └── styles/tokens.js
```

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
| Degradê CTA | Lima → Teal |

## Formulário de cadastro

Coleta: nome, e-mail, telefone, CPF, nascimento, gênero, numeração, estilo, endereço completo (com busca ViaCEP), origem do contato, observações, opt-in de sorteio/newsletter e aceite de termos.

Ao enviar com sucesso, gera cupom no formato `MT-AAxxxx` e salva o cadastro em `localStorage` (`mundoTenisCadastro`).

## Segmento React

A pasta `react/` contém componentes reutilizáveis (`Hero`, `BrandMark`, `ProductCard`, `CadastroForm`) e tokens de marca. É um kit para integrar em um app Vite/Next — não substitui as páginas HTML estáticas.
