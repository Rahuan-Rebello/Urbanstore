# UrbanStore

Loja virtual demonstrativa de moda e acessórios.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

## Sobre o projeto

Projeto pessoal de portfólio desenvolvido com HTML, CSS e JavaScript puro, sem necessidade de instalação de dependências ou compilação.

Implementar uma experiência de compra interativa e praticar gerenciamento de estado, filtros e cálculos comerciais no front-end.

## Funcionalidades

- Catálogo com pesquisa, filtros e ordenação
- Lista de favoritos e carrinho com ajuste de quantidades
- Cálculo de valores em reais e cupom de desconto
- Cadastro local de produtos e restauração do catálogo
- Compartilhamento de pedido pelo WhatsApp
- Interface responsiva para computadores e dispositivos móveis.

## Demonstração

[Acessar o projeto](https://rahuan-rebello.github.io/Urbanstore/)

A demonstração online poderá ser acessada pelo GitHub Pages após a publicação.

## Tecnologias e conceitos

- HTML5 — estrutura da interface.
- CSS3 — estilização e responsividade.
- JavaScript — lógica e interações.
- Conceitos aplicados: DOM, arrays, eventos, LocalStorage, formatação monetária e gerenciamento de estado.

## Estrutura do projeto

```text
urbanstore/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── .editorconfig
├── .nojekyll
└── README.md
```

## Como executar localmente

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no VS Code.
3. Execute o comando abaixo no terminal (requer Python instalado) ou utilize a extensão Live Server.

```bash
python -m http.server 8000
```

Acesse [http://localhost:8000](http://localhost:8000).


## Observações e limitações

Para testar, adicione produtos ao carrinho e aplique o cupom `URBAN10` (10% de desconto). O catálogo, favoritos e carrinho são armazenados localmente. Não há pagamento real, autenticação administrativa, estoque compartilhado ou backend. Imagens externas dependem de internet.

## Autor

**Rahuan Rebello** — projeto pessoal de portfólio em Engenharia da Computação.
