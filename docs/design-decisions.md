# Direção visual do website da Vapora

## Referência fornecida

Pacote developer-monetizati-design-system(1).zip. Principais referências:

- design-system.html
- assets/overview/index.html
- assets/overview/assets/developer-monetizati.aura.build/ledger.css

Aplicações: container de 1400px; navegação em pill; tipografia Geist leve; hero em duas colunas; contornos brancos discretos; superfícies escuras; espaçamento amplo; animação breve de entrada.

## Adaptação Vapora

- Fundo: #050607.
- Superfícies: #0B0D0F e #121518.
- Destaque: #E5FF00.
- Texto principal: #F5F5F1.
- Texto secundário: #A5A6AA.
- Fotografia humana industrial com acento lima; estética de megacorp futurista sem HUDs ou hologramas.
- Símbolo V vetorial criado para esta prévia, substituível pelo arquivo oficial da marca.
- Conteúdo da primeira aba aprovado em conversa.

## Ativo fotográfico

Arquivo: dist/assets/hero-logistics.webp.

Original PNG 1586 × 992, gerado com a ferramenta integrada de imagem para esta implementação e convertido para WebP de 118.290 bytes para exibição na página. Uma versão JPEG otimizada é usada como imagem Open Graph. Representação conceitual; não é fotografia de instalações ou clientes da Vapora.

Prompt utilizado:

Use case: ads-marketing. Asset type: premium website hero photograph for Vapora, a Brazilian AI administration company serving distribution and road transport businesses. Create a single wide 16:10 landscape image, cinematic editorial photography with a realistic human presence. A modern Brazilian logistics distribution center at blue hour, seen from a dark elevated mezzanine office through huge industrial glass windows. A real operations manager, casually professional in a dark shirt with one subtle acid-lime safety detail, stands naturally seen from behind or in profile in the right third, quietly looking across the warehouse, loading docks and a few trucks in the background. The person occupies approximately 15% of the frame, not a portrait. Grand industrial architecture, realistic steel, glass, concrete and slightly imperfect surfaces. Deep graphite black and charcoal palette with restrained white practical lighting and exactly one restrained acid yellow/lime architectural accent. Subtle futuristic megacorporation feeling through scale, precision and atmosphere. No text, logos, watermarks, holograms, HUD overlays, robots or RGB neon.

## Comportamento do frontend

Todos os CTAs abrem uma prévia local. A preparação do resumo não dispara requisições nem salva dados no navegador. O texto informa isso antes do preenchimento e depois da preparação. O resumo só vai para a área de transferência quando a pessoa clica em Copiar resumo.

O modal nativo mantém foco e aceita Escape. Fechá-lo devolve o foco ao botão que o abriu. Não há callbacks de envio simulado.

## Publicação futura

Ao implementar o fluxo comercial real, substituir a prévia por uma integração explícita e apresentar confirmação de recebimento somente após a resposta bem-sucedida do backend. A próxima aba pode ser adicionada sem modificar as bases de tipografia, cores e navegação.

## Seção Soluções

A seção seguinte preserva a copy aprovada de Soluções. Um painel por segmento apresenta três rotinas candidatas à avaliação: pedidos, conferências e acompanhamento para distribuidoras; solicitações, ocorrências e comprovantes para transportadoras.

O seletor Distribuidoras / Transportadoras reduz o volume de conteúdo mostrado de uma vez. Os controles aceitam clique, setas esquerda/direita e Home/End. Sem JavaScript, os dois segmentos permanecem visíveis. A navegação identifica a seção em leitura, e Conhecer a proposta passa a levar a Soluções.

O layout mantém tipografia Geist, contornos finos, superfícies escuras e amarelo ácido nos controles. As tarefas são apresentadas como linhas de texto com separadores, sem criar um cartão para cada item. Os CTAs continuam abrindo a avaliação local já documentada.

## Seção Como funciona

A terceira seção conserva a copy aprovada e apresenta a execução proposta em três etapas: receber e organizar, conferir e executar, e mostrar o resultado. Uma lista ordenada mantém a sequência compreensível também sem estilos ou JavaScript.

A conversa com a Vapora é uma ilustração estática da central de comando. O rótulo Demonstração conceitual · Dados fictícios permanece dentro do mesmo quadro, antes das mensagens. Os números da conversa pertencem somente ao exemplo, e a seção não ativa chat, microfone ou integração operacional.

O fechamento explica como serão definidas as regras, as aprovações e o acompanhamento das pendências. O novo link Como funciona entra na navegação existente; a chamada para avaliação reutiliza o modal local.

## Seção Economia

A quarta seção preserva a copy aprovada e separa três critérios de avaliação: horas manuais, capacidade com a estrutura atual e redução efetiva de despesas. A explicação considera a implantação e o custo recorrente em períodos comparáveis, sem apresentar valores, percentuais de economia ou resultados não medidos.

O layout editorial reúne a explicação à esquerda e os três resultados a avaliar em linhas à direita. O convite final pede uma tarefa real e reutiliza a avaliação local existente. A nota sobre avaliar os resultados separadamente permanece visível abaixo dele.

O menu passa a seguir as seções principais aprovadas: Início, Soluções, Como funciona e Economia. A descrição da rotina manual permanece na primeira seção da narrativa, com a âncora rotina preservada.

O destaque de navegação também reconhece o fim da página, para identificar a última seção mesmo quando uma janela alta impede que seu topo alcance a linha de ativação do menu.

## Seção Dúvidas

A quinta seção mantém as seis perguntas e respostas aprovadas: trabalho administrativo, estágio de contratação, ERP/TMS, exceções e erros, custos e avaliação do retorno. A copy preserva o estágio de desenvolvimento e trata a implantação como um escopo a avaliar.

Cada resposta usa details e summary nativos. A primeira começa aberta; as demais podem ser abertas e fechadas independentemente, por clique ou teclado, inclusive sem JavaScript. O indicador de mais/menos é decorativo; o navegador fornece o estado expandido às tecnologias assistivas.

O layout apresenta o título e a chamada de avaliação ao lado de uma lista com separadores discretos. Em telas pequenas, os blocos ficam em uma coluna. O novo item Dúvidas acompanha a navegação existente, e o CTA utiliza a mesma avaliação local.

O destaque do menu considera a área superior de leitura da janela, com limite de 240 pixels, para acompanhar a seção também quando a expansão de uma resposta ajusta a posição da rolagem.
