# Vapora website

Frontend das seções **Início**, **Soluções**, **Como funciona**, **Economia** e **Dúvidas** da Vapora, para distribuidoras e transportadoras.

## Escopo desta versão

- Cabeçalho flutuante e navegação para o conteúdo já implementado.
- Hero com a copy aprovada, identidade Vapora e fotografia de logística.
- Bloco sobre o custo das rotinas administrativas repetitivas.
- Chamada para avaliar uma operação.
- Seção Soluções com a copy aprovada e painéis para distribuidoras e transportadoras.
- Seletor de segmento acessível por teclado, com conteúdo legível também sem JavaScript.
- Seção Como funciona com três etapas e uma conversa estática, identificada como demonstração conceitual com dados fictícios.
- Seção Economia com critérios para avaliar horas manuais, capacidade e redução efetiva de despesas.
- Seção Dúvidas com seis respostas em controles expansíveis nativos, utilizáveis por teclado e sem JavaScript.
- Prévia acessível da avaliação em modal, com preparação e cópia de um resumo local.
- Layout responsivo, fonte Geist local, navegação por teclado e respeito a movimento reduzido.

O frontend não envia solicitações, não persiste dados e não usa CRM, APIs, rastreamento ou backend. O modal informa claramente que prepara apenas um resumo nesta sessão. A mensagem de recebimento de uma solicitação só deve ser adicionada quando existir uma integração real.

## Estrutura

    dist/index.html               Página estática
    dist/assets/styles.css        Tokens e estilos responsivos
    dist/assets/solutions.css     Layout da seção Soluções
    dist/assets/how-it-works.css  Layout da seção Como funciona
    dist/assets/economy.css       Layout da seção Economia
    dist/assets/faq.css           Layout da seção Dúvidas
    dist/assets/main.js           Menu, segmentos e prévia da avaliação
    dist/assets/fonts/            Fonte local do design system
    dist/assets/hero-logistics.webp
    dist/assets/vapora-mark.svg
    docs/design-decisions.md      Adaptação do DS e direção visual
    .openai/hosting.json           Configuração da prévia hospedada

## Executar localmente

Não há dependências nem etapa de compilação.

    python3 -m http.server 8000 --directory dist

Depois, abra http://localhost:8000.

Para conferir a sintaxe do JavaScript:

    node --check dist/assets/main.js

Qualquer hospedagem estática pode servir o diretório dist. A URL absoluta da imagem Open Graph em dist/index.html deve acompanhar o domínio definitivo quando ele for escolhido.

## Publicação

O GitHub Pages publica somente `dist` pelo workflow `.github/workflows/static.yml`, a cada alteração em `main`. Há um único workflow de Pages para evitar publicações concorrentes. Não é necessário Jekyll.

Endereço público: https://otavioays.github.io/vaporawebsite/

## Design e conteúdo

O design system fornecido, Ledger, orienta tipografia, proporções, navegação, contornos, raios e espaçamento. A paleta foi adaptada à Vapora: preto, branco e amarelo ácido. A implementação não depende do CDN Tailwind, do runtime UnicornStudio nem dos dados de demonstração do template.

O fechamento comercial será implementado em uma etapa posterior. O menu atual reúne as seções Início, Soluções, Como funciona, Economia e Dúvidas. O bloco sobre a rotina manual faz parte de Início, e Conhecer a proposta leva a Soluções.
