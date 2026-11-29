# Mundo Tênis

Loja de tênis nacionais e importados para quem busca performance e estilo urbano.

🌐 **Site:** [https://mundotenis.vercel.app/](https://mundotenis.vercel.app/)  
📂 **Repositório:** [github.com/JorgeRamalho/Mundotenis](https://github.com/JorgeRamalho/Mundotenis)

## Sobre

O Mundo Tênis é uma vitrine de tênis nacionais e importados, com running, street e lifestyle no mesmo catálogo. A pessoa percorre a coleção, filtra por origem e estilo e se cadastra para receber um cupom. A marca, o carrossel de parceiros e o formulário com endereço preenchido pela ViaCEP concentram a experiência numa loja, em vez de uma lista genérica de produtos.

## Funcionalidades

- Carrossel contínuo com as marcas Nike, Adidas, Asics, Fila, Mizuno, Vans, Reebok, Puma, New Balance e Under Armour
- Carrossel de fotos na abertura, com a marca da imagem, botões de anterior e próximo e troca automática que para quando o sistema pede menos movimento
- Vitrine da semana na página inicial, com preço e origem de cada modelo
- Catálogo com os filtros Todos, Nacional, Importado, Running, Street e Lifestyle
- Menu fixo que abre e fecha no celular, nas páginas Início, Catálogo, Sobre e Cadastro
- Cadastro com máscara de CPF, telefone e CEP, validação de CPF e e-mail, preenchimento de endereço pela ViaCEP e cupom gravado no navegador (localStorage)

## Tecnologias

- HTML, CSS e JavaScript
- Google Fonts (Manrope, Space Grotesk e Syne)
- ViaCEP, para completar o endereço no cadastro

O site publicado não usa React, TypeScript nem Node.js. A pasta `react/` guarda um espelho em JSX que as páginas HTML não carregam.

## Como executar

Não há `package.json`. As páginas usam `css/styles.css` e `js/script.js`.

```bash
git clone https://github.com/JorgeRamalho/Mundotenis.git
cd Mundotenis
python3 -m http.server 8000
```

O site abre em `http://localhost:8000`. Também é possível abrir o arquivo `index.html` direto no navegador. A busca de CEP precisa de internet.

## Estrutura do projeto

Detalhes de arquitetura e de pastas estão em [docs/](docs/).

| Pasta ou arquivo | Função |
| --- | --- |
| `index.html` | Página inicial |
| `pages/` | Catálogo, sobre e cadastro |
| `css/styles.css` | Estilo ligado às páginas |
| `js/script.js` | Menu, carrossel, filtros, cadastro e cupom |
| `assets/` | Logo, fotos dos modelos e marcas |
| `docs/` | Arquitetura, mapa de pastas e identidade |
| `react/` | Espelho em JSX, fora do site publicado |
| `tools/` | Scripts em Python para as logos das marcas |

## Autor

**Jorge R. Barbosa**  
💼 LinkedIn: [jorge-ramalho-barbosa-aabb0417b](https://www.linkedin.com/in/jorge-ramalho-barbosa-aabb0417b/)  
👾 GitHub: [JorgeRamalho](https://github.com/JorgeRamalho)  
☎️ Contato: (41) 99143-4153

## Licença

Este projeto está sob a licença MIT.
