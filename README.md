# Vapora website

Frontend das seções **Início**, **Soluções**, **Como funciona**, **Economia**, **Dúvidas** e **Demonstração** da Vapora, para distribuidoras e transportadoras.

## Escopo desta versão

- Cabeçalho flutuante e navegação para o conteúdo já implementado.
- Hero com a copy aprovada, identidade Vapora e fotografia de logística.
- Bloco sobre o custo das rotinas administrativas repetitivas.
- Chamadas que levam diretamente à demonstração interativa.
- Seção Soluções com a copy aprovada e painéis para distribuidoras e transportadoras.
- Seletor de segmento acessível por teclado, com conteúdo legível também sem JavaScript.
- Seção Como funciona com três etapas e uma conversa estática, identificada como demonstração conceitual com dados fictícios.
- Seção Economia com critérios para avaliar horas manuais, capacidade e redução efetiva de despesas.
- Seção Dúvidas com seis respostas em controles expansíveis nativos, utilizáveis por teclado e sem JavaScript.
- Minichat Vapora Command com consultas a pedidos, estoque, frota e entregas de exemplo.
- Aprovação simulada de pedidos com confirmação, atualização do quadro operacional e reinício da sessão.
- Layout responsivo, fonte Geist local, navegação por teclado e respeito a movimento reduzido.

A demonstração usa respostas guiadas e dados fictícios, com estado somente em memória. As mensagens não são enviadas a um modelo de IA ou serviço externo. Não há persistência, CRM, rastreamento ou backend. Reiniciar ou recarregar a página restaura os pedidos iniciais. O antigo modal de avaliação foi substituído por esta seção.

## Estrutura

    dist/index.html               Página estática
    dist/assets/styles.css        Tokens e estilos responsivos
    dist/assets/solutions.css     Layout da seção Soluções
    dist/assets/how-it-works.css  Layout da seção Como funciona
    dist/assets/economy.css       Layout da seção Economia
    dist/assets/faq.css           Layout da seção Dúvidas
    dist/assets/demo.css          Layout do minichat e quadro operacional
    dist/assets/demo.js           Interação, mensagens e atualização da interface
    dist/assets/demo-engine.mjs    Comandos e estado da operação de exemplo
    dist/assets/main.js           Menu e segmentos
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
    node --check dist/assets/demo.js
    node --check dist/assets/demo-engine.mjs

Qualquer hospedagem estática pode servir o diretório dist. A URL absoluta da imagem Open Graph em dist/index.html deve acompanhar o domínio definitivo quando ele for escolhido.

## Publicação

O GitHub Pages publica somente `dist` pelo workflow `.github/workflows/static.yml`, a cada alteração em `main`. Há um único workflow de Pages para evitar publicações concorrentes. Não é necessário Jekyll.

Endereço público: https://otavioays.github.io/vaporawebsite/

## Design e conteúdo

O design system fornecido, Ledger, orienta tipografia, proporções, navegação, contornos, raios e espaçamento. A paleta foi adaptada à Vapora: preto, branco e amarelo ácido. A implementação não depende do CDN Tailwind, do runtime UnicornStudio nem dos dados de demonstração do template.

Por solicitação do usuário, Demonstração substitui a chamada Avaliar minha operação. No desktop, o acesso fica no botão do cabeçalho; em telas menores, também aparece na navegação. Todos os antigos CTAs de avaliação levam a #demonstracao. O bloco sobre a rotina manual faz parte de Início, e Conhecer a proposta leva a Soluções.

## Fluxo de demonstração

Selecione Ver pendências, consulte P1042 ou P1043, peça a aprovação e confirme. O número de registrados aumenta e o de aprovações pendentes diminui. Cancelar ou negar uma confirmação mantém os dados. IDs desconhecidos e comandos fora do escopo recebem uma orientação para os exemplos disponíveis.

Os dois pedidos iniciais ultrapassam o limite de desconto de 10% da operação fictícia. Uma confirmação pertence somente à revisão que a gerou; confirmações antigas e repetidas não executam outra aprovação. Texto digitado é renderizado como texto, nunca como HTML.
