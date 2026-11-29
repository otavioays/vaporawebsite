# Vapora website

Frontend da aba **Início** da Vapora, para distribuidoras e transportadoras.

## Escopo desta versão

- Cabeçalho flutuante e navegação para o conteúdo já implementado.
- Hero com a copy aprovada, identidade Vapora e fotografia de logística.
- Bloco sobre o custo das rotinas administrativas repetitivas.
- Chamada para avaliar uma operação.
- Prévia acessível da avaliação em modal, com preparação e cópia de um resumo local.
- Layout responsivo, fonte Geist local, navegação por teclado e respeito a movimento reduzido.

O frontend não envia solicitações, não persiste dados e não usa CRM, APIs, rastreamento ou backend. O modal informa claramente que prepara apenas um resumo nesta sessão. A mensagem de recebimento de uma solicitação só deve ser adicionada quando existir uma integração real.

## Estrutura

    dist/index.html              Página estática
    dist/assets/styles.css       Tokens e estilos responsivos
    dist/assets/main.js          Menu e prévia da avaliação
    dist/assets/fonts/           Fonte local do design system
    dist/assets/hero-logistics.webp
    dist/assets/vapora-mark.svg
    docs/design-decisions.md     Adaptação do DS e direção visual
    .openai/hosting.json          Configuração da prévia hospedada

## Executar localmente

Não há dependências nem etapa de compilação.

    python3 -m http.server 8000 --directory dist

Depois, abra http://localhost:8000.

Para conferir a sintaxe do JavaScript:

    node --check dist/assets/main.js

Qualquer hospedagem estática pode servir o diretório dist. A URL absoluta da imagem Open Graph em dist/index.html deve acompanhar o domínio definitivo quando ele for escolhido.

## Design e conteúdo

O design system fornecido, Ledger, orienta tipografia, proporções, navegação, contornos, raios e espaçamento. A paleta foi adaptada à Vapora: preto, branco e amarelo ácido. A implementação não depende do CDN Tailwind, do runtime UnicornStudio nem dos dados de demonstração do template.

As demais abas serão implementadas em etapas posteriores. O menu atual aponta somente para conteúdo existente.
