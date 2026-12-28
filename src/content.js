// Conteúdo do site. Fonte: Figma "Meu portifolio" (27/12/2026).
// Formatação no texto: **trecho** vira destaque; [texto](url) vira link.
// Tipos de bloco: p, list (ordered), quote, img (caption), map, compare.

export const site = {
  nome: 'Leandro Andrade',
  email: 'leandroandradedesign@gmail.com',
  linkedin: 'https://linkedin.com/in/leandroandradedesign',
  cv: '/CV-Leandro-Andrade-Product-Designer.pdf',
  disponibilidade: 'Disponível para novas oportunidades como Product Designer sênior.',
}

export const home = {
  titulo: 'O trabalho evolui, mas as ferramentas nem sempre acompanham.',
  paragrafos: [
    'Product Designer sênior, há mais de 15 anos no design. Nos últimos 7, projetei produtos digitais que apoiam o trabalho, aproximando as necessidades de quem usa dos objetivos de quem constrói e mantém.',
    'Hoje, meu foco está na próxima etapa dessa evolução, em que ferramentas inteligentes deixam de só apoiar o trabalho e passam a participar dele.',
  ],
}

export const sobre = {
  titulo: 'Mais de 15 anos de design, do gráfico ao produto.',
  bio: [
    'Comecei no design gráfico, passei pelo e-commerce e pela direção de arte. Nos últimos 7 anos, atuei pela Softtek em projetos de grandes empresas de educação, saúde e logística, como YDUQS, Amil e Logicalis.',
    'Meu trabalho começa antes da tela: conduzo discovery e pesquisa para entender o problema antes de desenhar a solução, e contribuo para as decisões de produto junto ao time de negócios.',
    'Uso IA em todo o processo, do discovery a protótipos funcionais em código, sem abrir mão do critério visual que trago da direção de arte.',
  ],
  carreira: [
    {
      periodo: '2019 — 2026',
      empresa: 'Softtek',
      cargo: 'Product Designer Sênior',
      texto: 'Consultoria de tecnologia. Fui o designer responsável por UX/UI na YDUQS (App do Docente, 2019–2022) e na Amil (portal e app do beneficiário, 2023–2025). Em 2026, atuei como analista de negócio no diagnóstico de modernização da Logicalis.',
      tags: ['Discovery', 'Design System', 'Pesquisa'],
    },
    {
      periodo: '2014 — 2019',
      empresa: 'Innersite',
      cargo: 'Diretor de Arte',
      texto: 'Direção criativa e UX de e-commerce para marcas como Globo, Pernambucanas e Som Livre: identidade visual, guidelines digitais e interfaces com foco em conversão.',
      tags: ['E-commerce', 'Direção de arte', 'Identidade visual'],
    },
    {
      periodo: '2010 — 2013',
      empresa: 'Comprafacil.com',
      cargo: 'Web Designer Sênior',
      texto: 'Entrei como estagiário e cheguei a Web Designer Sênior num dos maiores e-commerces da época, com foco em usabilidade, arquitetura de informação, wireframes e front-end (HTML e CSS).',
      tags: ['Usabilidade', 'Arquitetura de informação', 'Front-end'],
    },
  ],
}

export const cases = [
  {
    slug: 'nedion',
    card: {
      meta: 'Nedion • IA e produto • 2026',
      titulo: 'Um time de profissionais digitais que trabalha junto com as pessoas',
      frase: 'Uma plataforma em que agentes de IA têm papel, limites e uma pessoa responsável.',
      img: '/img/home/nedion.webp',
      alt: 'Ilustração: pessoas e agentes de IA trabalhando em estações lado a lado',
    },
    cliente: 'Nedion',
    titulo: 'Um time de profissionais digitais que trabalha junto com as pessoas.',
    resumo: 'Conduzi o design de uma plataforma em que **agentes de IA têm papel, limites e uma pessoa responsável**, e em que as decisões que importam continuam com quem é de direito.',
    funcao: 'Product Designer\n(colaboração com a Nossa Equipe)',
    periodo: '2026',
    abertura: {
      src: '/img/nedion/chat.webp', w: 1600, h: 1040,
      alt: 'Tela de chat do Nedion: o Master no topo, os Nedions na lista e um cartão de aprovação acima do campo de mensagem',
      caption: 'O chat com os agentes: antes de gravar a visita na agenda, o Nedion espera a aprovação de uma pessoa.',
    },
    secoes: [
      {
        id: 'problema', label: 'O problema e a proposta',
        titulo: 'As automações resolvem pedaços, mas nenhuma trata a IA como parte do time',
        blocos: [
          { t: 'p', s: 'Nas empresas, boa parte do dia vai para trabalho que não exige julgamento: responder o mesmo tipo de pergunta, consultar sistemas, copiar informação, lembrar do follow-up. O que exige julgamento (negociar, decidir, cuidar do cliente) fica espremido. As automações resolvem pedaços, mas nenhuma trata a IA como parte do time.' },
          { t: 'quote', s: 'Como colocar agentes de IA para trabalhar dentro de uma empresa sem tirar das pessoas as decisões que são delas?' },
          { t: 'p', s: 'A resposta foi um **time de profissionais digitais**, os Nedions. Cada um tem um papel (atendente, assistente de equipe, prospecção) e trabalha em duas frentes: no WhatsApp, com os clientes, e no painel, com a equipe. A unidade de valor não é a resposta, e sim a **tarefa concluída** nos sistemas que a empresa já usa.' },
          { t: 'p', s: 'Três princípios de design orientam todo Nedion:' },
          { t: 'list', items: [
            '**Não inventa número.** Preço, prazo ou valor só aparecem se vierem de uma consulta real.',
            '**Não grava em sistema externo sem autorização.** Toda escrita passa por uma fila de aprovação humana.',
            '**Não manda mensagem por conta própria.** Toda prospecção é aprovada por uma pessoa, com consentimento registrado.',
          ] },
        ],
      },
      {
        id: 'o-que-eu-fiz', label: 'O que eu fiz',
        titulo: 'Conduzi o design, do comportamento dos agentes ao código do painel',
        blocos: [
          { t: 'list', items: [
            '**Conduzi o design do produto** e criei o nome e a marca.',
            '**Escrevi as especificações de UX junto com a engenharia:** cada funcionalidade tem uma spec e um histórico de decisões.',
            '**Projetei e codifiquei o painel web** com Claude Code, em React, Tailwind e shadcn/ui: atendimento, CRM, chat com os agentes e editor de fluxos.',
            '**Adaptei a shadcn/ui ao produto:** tema, tokens de cor e componentes próprios.',
            '**Desenhei o comportamento do primeiro Nedion em campo,** a Sol, e estruturei a base de conhecimento dela.',
          ] },
        ],
      },
      {
        id: 'na-pratica', label: 'Um Nedion na prática',
        titulo: 'A Sol começou querendo resolver tudo',
        blocos: [
          { t: 'p', s: 'Para validar a plataforma com um caso real, começamos por uma única etapa do funil: **o primeiro contato** na AS Solar e a Gás, empresa de aquecimento solar e a gás. Toda a demanda chegava pelo WhatsApp da loja e passava por uma pessoa só. Muitos contatos eram só curiosidade, a resposta demorava e, fora do horário, ninguém respondia.' },
          { t: 'p', s: '**Discovery.** Conversei com o sócio comercial e com o atendente da loja para entender quem decide o quê. A principal descoberta: **orçamento não pode ser automatizado.** Ele depende de avaliação técnica, do tipo de instalação e da relação com o cliente.' },
          { t: 'p', s: '**Mesmo assim, a primeira versão quis resolver tudo.** A Sol passava faixa de preço, orientava sobre instalação e tirava dúvidas técnicas. Nos testes, vimos o risco: uma faixa de preço errada vira expectativa frustrada, e uma orientação técnica errada pode virar um problema real na casa do cliente. Reduzimos o escopo ao que um agente faz bem e onde errar é barato. Daí saiu a fronteira que definiu o design:' },
          { t: 'compare', cols: [
            { titulo: 'A Sol faz', items: ['Responde na hora, a qualquer momento', 'Identifica se é cliente ou lead novo', 'Entende a intenção, não só o serviço citado', 'Confere se a cidade está na área atendida', 'Coleta o essencial e passa para a equipe'] },
            { titulo: 'A Sol não faz', items: ['Dar preço ou orçamento', 'Confirmar prazos ou agenda', 'Fingir ser humana, se perguntarem', 'Tomar decisões comerciais'] },
          ] },
          { t: 'p', s: '**Mapa de comportamento.** Desenhei os fluxos de cliente e de lead novo, e as situações especiais: fora do horário, pedido direto de orçamento, fora da área e mensagem agressiva.' },
          { t: 'map' },
          { t: 'p', s: '**Tom e handoff.** A Sol conversa como um atendente bem treinado: uma pergunta por vez, sem menus nem linguagem robótica. Quando uma pessoa da equipe entra na conversa pelo próprio WhatsApp, a Sol para, e para o cliente a conversa segue sem interrupção.' },
          { t: 'p', s: '**Validação.** O primeiro protótipo, no Zaia, foi aprovado pelo sócio da empresa. Na plataforma NEDION, a Sol foi testada internamente e aguarda a entrada em produção.' },
          { t: 'img', src: '/img/nedion/atendimento.webp', w: 1600, h: 1040,
            alt: 'Tela de atendimento: a Sol qualifica uma lead no WhatsApp e encaminha para a equipe',
            caption: 'A Sol atende e encaminha para a equipe. O estado de cada conversa aparece de relance, assumir é um clique e o handoff fica registrado no histórico.' },
        ],
      },
      {
        id: 'produto', label: 'O produto',
        titulo: 'A aprovação humana virou um estado visível na interface',
        blocos: [
          { t: 'p', s: 'O painel é onde a equipe acompanha, corrige e comanda o time digital. No chat (a tela da abertura), as decisões foram:' },
          { t: 'list', ordered: true, items: [
            '**Agentes como colegas:** rosto, nome e cargo, no padrão de app de mensagens.',
            '**Um ponto de entrada:** o Master fica fixo no topo e distribui o trabalho entre os Nedions.',
            '**Transparência:** selo "IA" em cada Nedion e o aviso de que a IA pode errar.',
            '**Aprovação humana como estado visível:** o selo "Aguarda você" na lista e o cartão fixo acima do campo de mensagem, para a decisão não se perder no histórico.',
            '**Rastreabilidade:** avaliação e "ver trace" em cada resposta.',
          ] },
        ],
      },
      {
        id: 'ia', label: 'Como eu trabalho com IA',
        titulo: 'Spec antes do pixel, código no repositório da engenharia',
        blocos: [
          { t: 'list', items: [
            '**Spec e experimento antes da tela:** decidir o que construir e por quê vem antes do pixel; uma dúvida de design vira um protótipo descartável.',
            '**Biblioteca pronta, identidade própria:** num produto em validação, um design system do zero seria custo antes da hora.',
            '**Front-end de produção com Claude Code,** no mesmo repositório da engenharia, com branches e revisão. A IA acelera; quem decide o que fica é o designer.',
          ] },
        ],
      },
      {
        id: 'aprendi', label: 'O que eu aprendi',
        titulo: 'Desenhar um agente é desenhar limites',
        blocos: [
          { t: 'quote', s: 'Antes de criar um agente, pergunto: quanta expertise a tarefa exige, e o que acontece quando ele erra?' },
          { t: 'list', items: [
            '**O mais importante na Sol não é o que ela responde,** mas o que ela sabe que não deve responder.',
            '**O melhor agente sabe a hora de parar.** O handoff é parte central da experiência, não um plano B.',
            '**Discovery continua sendo discovery.** A tecnologia é nova, mas a pergunta é a mesma: quem decide o quê, e por quê.',
          ] },
          { t: 'note', s: 'Projeto da Nossa Equipe, em que colaborei como Product Designer.' },
        ],
      },
    ],
  },

  {
    slug: 'logicalis',
    card: {
      meta: 'Logicalis • Discovery e estratégia • 2026',
      titulo: 'O sistema não era o problema que parecia',
      frase: '7 em cada 10 chamados de suporte não eram defeito de software, e isso mudou a estratégia de modernização.',
      img: '/img/home/logicalis.webp',
      alt: 'Ilustração: estoque, esteira, base de dados e caminhão ligados a um painel central',
    },
    cliente: 'Logicalis',
    titulo: 'O sistema não era o problema que parecia.',
    resumo: 'No diagnóstico para modernizar o LEX, uma plataforma logística legada, mostrei que **7 em cada 10 chamados de suporte não eram defeito de software**. Essa leitura orientou o que modernizar, em que ordem e como trocar as telas sem quebrar a operação.',
    funcao: 'Analista de negócio e design\n(pela Softtek)',
    periodo: 'out–dez 2026',
    abertura: null,
    secoes: [
      {
        id: 'contexto', label: 'O contexto',
        titulo: 'Uma operação inteira apoiada num sistema antigo',
        blocos: [
          { t: 'p', s: 'O LEX sustenta a operação logística da Logicalis: compras, importação, armazenagem, transporte, faturamento e o portal onde o cliente acompanha o pedido. São 382 telas, feitas em várias tecnologias, com integrações agendadas e rotinas que dependem de alguém baixar um relatório à mão todos os dias.' },
          { t: 'p', s: 'A Softtek foi contratada para um diagnóstico e um plano de modernização. Entrei como **analista de negócio, responsável pela visão funcional,** e segui na fase de estratégia.' },
          { t: 'quote', s: 'O que realmente dói na operação, e o que uma modernização resolveria de fato?' },
          { t: 'p', s: '**Visão funcional.** O negócio não foi entrevistado diretamente. A leitura veio de quatro fontes cruzadas: sessões com o time da Logicalis, o código, o banco de dados e o histórico de chamados. Daí saíram os processos, o mapa de oito domínios de negócio, os fluxos críticos e as dependências operacionais.' },
          { t: 'img', src: '/img/logicalis/02.webp', w: 2400, h: 2086,
            alt: 'Diagrama dos seis fluxos críticos do LEX com os pontos de falha',
            caption: 'Os seis fluxos críticos, com os pontos de falha e os chamados ligados a cada um. Três são os mais frágeis.' },
        ],
      },
      {
        id: 'virada', label: 'A virada',
        titulo: 'A maior parte do suporte era trabalho manual, não defeito',
        blocos: [
          { t: 'p', s: 'Li os 332 chamados abertos de junho a setembro de 2026, um por um, e classifiquei cada um por tipo e por domínio. 73% eram correções operacionais ou falhas de integração resolvidas à mão; só 17% eram erro de sistema. Só para subir nota fiscal à mão, foram 33 chamados.' },
          { t: 'img', src: '/img/logicalis/01.webp', w: 2400, h: 1168,
            alt: 'Gráfico dos 332 chamados por tipo de pedido e por domínio',
            caption: 'O que chega ao suporte: os 332 chamados por tipo de pedido e por domínio.' },
          { t: 'p', s: 'Isso mudou a pergunta. Além de "qual tecnologia", passou a ser: **por que uma pessoa precisa abrir chamado para corrigir um status?** A resposta estava nos fluxos: eventos que não têm como ser desfeitos, notas rejeitadas sem aviso, integrações que falham em silêncio. Trocar a tecnologia sem olhar para isso manteria a mesma dor numa tela nova.' },
          { t: 'p', s: '**Volume não mede dor.** Em quase todos os domínios, três pessoas abrem mais de 70% dos chamados. Um domínio com muitos chamados pode ser só um domínio com um usuário muito ativo.' },
        ],
      },
      {
        id: 'ia', label: 'IA com revisão humana',
        titulo: 'A IA classificou, uma pessoa julgou',
        blocos: [
          { t: 'p', s: 'A classificação dos 332 chamados foi feita com apoio de IA, e eu revisei. Para saber se ela era confiável, montei um teste:' },
          { t: 'list', items: [
            '**Estabilidade.** Reli todos os chamados em ordem aleatória, sem ver a primeira leitura: 91% de concordância nos tipos e 97% nos domínios.',
            '**Segundo classificador às cegas.** O Copilot classificou 82 chamados sorteados, só com as regras escritas: kappa 0,84 nos tipos e 0,82 nos domínios, acima da meta de 0,70.',
            '**Revisão humana às cegas.** Decidi as 17 divergências sem saber qual opção era de qual classificador.',
            '**As divergências viraram regra.** Os pontos que a regra não resolvia entraram nas regras de classificação, e 7 chamados foram corrigidos.',
          ] },
          { t: 'note', s: 'Limites declarados no próprio entregável: é uma estimativa de volume, não de dor, e os casos em que as duas IAs concordaram não foram revistos um a um.' },
        ],
      },
      {
        id: 'estrategia', label: 'Da análise à estratégia',
        titulo: 'A prontidão dos domínios definiu a ordem das ondas',
        blocos: [
          { t: 'p', s: 'Na fase de estratégia, conduzi a **avaliação de prontidão** dos domínios: cada um lido em seis critérios, como dados próprios, quantos sistemas gravam neles e se há um dono definido. Essa leitura sustentou a ordem das ondas. A primeira é o Portal Delivery: o domínio mais pronto, que já roda separado e que o cliente final enxerga. Os domínios centrais, como pedido e nota fiscal, ficam para quando a convivência entre o novo e o antigo já estiver provada.' },
          { t: 'img', src: '/img/logicalis/03.webp', w: 2400, h: 1796,
            alt: 'Matriz de prontidão dos 15 domínios para separação',
            caption: 'Prontidão dos 15 domínios para separação. Leitura da Softtek, ainda não validada com os responsáveis de negócio.' },
          { t: 'p', s: '**Pessoas e IA no mesmo repositório.** Um painel mostrava o estado de cada passo, toda afirmação levava a procedência (confirmado, inferido, suspeito) e cada decisão ficava registrada com as alternativas e o motivo.' },
        ],
      },
      {
        id: 'telas', label: 'As 382 telas',
        titulo: '382 telas, nenhuma desenhada uma a uma',
        blocos: [
          { t: 'p', s: 'A direção do projeto era reescrever as telas com melhorias mínimas, sem mudar funcionalidade. Com 382 telas, desenhar uma a uma não cabia no plano. Respondi por essa parte da estratégia, com três decisões.' },
          { t: 'sub', s: '1. Uma fronteira clara para "melhoria mínima"' },
          { t: 'p', s: 'Sem definição, "melhoria mínima" vira escopo infinito na homologação. Desenhei a fronteira:' },
          { t: 'compare', cols: [
            { titulo: 'Entra', items: ['Padrão visual único, na identidade da Logicalis', 'Menu único, com o caminho até a tela visível', 'Componentes comuns, com estados de carregando e de lista vazia', 'Mensagem de recusa que diz o motivo', 'Acessibilidade básica e textos prontos para tradução'] },
            { titulo: 'Vira pedido de mudança', items: ['Mudar fluxo', 'Função nova', 'Mudar regra de negócio', 'Campo novo ou removido', 'Pesquisa e desenho tela a tela'] },
          ] },
          { t: 'sub', s: '2. Um design system enxuto em vez de telas' },
          { t: 'p', s: 'Uma biblioteca pronta com o tema da Logicalis, cerca de 12 componentes e quatro modelos de tela que cobrem o sistema: lista com filtro, cadastro, detalhe com abas e importação de planilha. Depois da aprovação visual, o código vira a fonte da verdade.' },
          { t: 'sub', s: '3. Aceite por paridade' },
          { t: 'p', s: 'Há regras que existem só na tela. O aceite precisa provar que nada se perdeu: inventário da tela antiga, roteiro de paridade com os casos de recusa, execução comparada no novo e no antigo e aceite do usuário-chave pelo roteiro.' },
          { t: 'quote', s: 'Diferença de comportamento é defeito. Diferença visual não é.' },
        ],
      },
      {
        id: 'nao-funcionou', label: 'O que não funcionou',
        titulo: 'Um número errado quase foi para o cliente',
        blocos: [
          { t: 'p', s: 'A primeira leitura dizia que 46% dos chamados eram de Delivery, a partir do campo "Serviço" da planilha. Lendo os chamados, notei uma quebra em junho: uma nova árvore de serviços mudava o preenchimento. A análise misturava dois períodos, e a IA não tinha visto isso. Restringimos ao período confiável, e Delivery caiu para 37%. O número antigo foi retirado.' },
          { t: 'list', items: [
            '**Entender o dado antes de contar.** De onde veio, como foi preenchido, se mudou no caminho. A IA conta rápido, mas não questiona a origem.',
            '**Volume não é dor.** Quantidade de chamados mede quem abre, não o que dói.',
            '**Discovery mesmo sem entrevista.** Código, banco e chamados contam muito sobre o usuário, mas o próximo passo seria validar com os donos de cada domínio.',
          ] },
        ],
      },
    ],
  },

  {
    slug: 'yduqs',
    card: {
      meta: 'YDUQS • App do Docente • 2019–2022',
      titulo: 'Um app interno que os professores quiseram usar',
      frase: 'Testar cada funcionalidade com professores antes de desenvolver levou o app à nota 4,8 nas lojas.',
      img: '/img/home/yduqs.webp',
      alt: 'Ilustração: um celular sobre um cartão-resposta de prova',
    },
    cliente: 'YDUQS',
    titulo: 'Um app interno que os professores quiseram usar.',
    resumo: 'Levei a primeira versão ao lançamento e concebi a segunda do app dos professores da Estácio, Wyden, Ibmec e IDOMED. Com pesquisa contínua com os docentes, **uma ferramenta interna chegou à nota 4,8 nas lojas**.',
    funcao: 'Product Designer\n(pela Softtek)',
    periodo: '2019–2022',
    abertura: {
      src: '/img/yduqs/01.webp', w: 2130, h: 1482,
      alt: 'Telas do app do docente: turma, câmera lendo o cartão-resposta e nota lançada',
      caption: 'Da turma à correção automática: o professor fotografa o cartão-resposta e o app lança a nota.',
    },
    secoes: [
      {
        id: 'contexto', label: 'O contexto',
        titulo: 'Uma ferramenta de trabalho, não uma vitrine',
        blocos: [
          { t: 'p', s: 'O app dos alunos é o que aparece. O dos professores é ferramenta de trabalho: lançar frequência, registrar o conteúdo da aula, dar nota, acompanhar a turma. Até então, tudo isso passava pelo sistema acadêmico, no computador, muitas vezes depois da aula.' },
          { t: 'quote', s: 'Como tirar do professor o trabalho burocrático da aula, num app que ele use de verdade?' },
          { t: 'p', s: '**Herdar antes de criar.** Entrei no projeto para cobrir uma lacuna de design: as primeiras telas tinham sido feitas por um designer de outro projeto. Meu primeiro trabalho foi levar essa versão até o lançamento, mesmo com um visual que não era meu. Com ela nas lojas, concebi a nova versão. Eu era o único designer da squad.' },
        ],
      },
      {
        id: 'marcas', label: 'Um app, quatro marcas',
        titulo: 'Um app só, vestindo a marca de cada instituição',
        blocos: [
          { t: 'p', s: 'A nova versão foi pensada como **whitelabel**: um único app que veste a marca de cada instituição. O mesmo fluxo e os mesmos componentes servem a Estácio, a Wyden, o Ibmec e o IDOMED; muda a cor primária, a logo e a tela de entrada. Cada funcionalidade nova foi testada com docentes de mais de uma marca.' },
          { t: 'img', src: '/img/yduqs/02.webp', w: 2324, h: 1203,
            alt: 'Telas de entrada do app com a identidade de cada instituição',
            caption: 'A mesma base com a identidade de cada instituição.' },
          { t: 'p', s: '**Um design system que separa marca de estrutura.** Uma cor primária por marca e uma base comum: cores de texto, linha e fundo, estados, tipografia, ícones próprios e o Harry, um personagem que criei para os momentos do app, como mensagem enviada, nova versão ou nada pendente.' },
          { t: 'img', src: '/img/yduqs/03.webp', w: 1916, h: 1217,
            alt: 'Design system: cores por marca, base comum, ícones e o personagem Harry',
            caption: 'Cores por marca, base comum, ícones e o Harry, o personagem do app.' },
          { t: 'p', s: '**Um símbolo para não ser confundido.** Os apps de alunos e de docentes usavam o mesmo símbolo. Muitos alunos baixavam o app do docente por engano e, sem conseguir entrar, davam nota baixa. Criei um símbolo próprio para o app do docente, e as avaliações passaram a vir de quem de fato usava o app.' },
          { t: 'img', src: '/img/yduqs/04.webp', w: 700, h: 420, fit: true,
            alt: 'Símbolo próprio do app do docente',
            caption: 'O símbolo próprio do app do docente.' },
        ],
      },
      {
        id: 'testar', label: 'Testar antes de desenvolver',
        titulo: 'Cada funcionalidade passava pelos professores antes do código',
        blocos: [
          { t: 'p', s: 'Cada funcionalidade importante passava por um teste remoto com protótipo antes do desenvolvimento: missões no Maze, mapa de cliques, nota de usabilidade e perguntas abertas. O recrutamento era pelo próprio app, com um grupo de docentes beta de cada marca. O maior teste, do novo lançamento de pauta em junho de 2021, teve 974 docentes em 8 dias.' },
          { t: 'p', s: 'O teste também mostrou o que não funcionava: **o sinal de pendência passava despercebido.** Na versão final, a pendência aparece em três níveis (home, turma e calendário da pauta), e o lançamento em lote marca todos de uma vez.' },
          { t: 'img', src: '/img/yduqs/05.webp', w: 2324, h: 1203,
            alt: 'Telas do lançamento de pauta: aulas por data, frequência e confirmação',
            caption: 'Lançamento de pauta: aulas por data com pendências marcadas, frequência aluno a aluno ou em lote, e confirmação.' },
          { t: 'sub', s: 'Uma hipótese que caiu' },
          { t: 'p', s: 'Para reportar um aluno que assiste à aula mas não está na lista, testamos com 739 docentes das três marcas. A hipótese era que a chamada acontecia no início da aula. **A maioria faz no fim.** Com isso, o reporte foi para perto do fim da lista de frequência, o momento real em que o professor percebe o aluno.' },
        ],
      },
      {
        id: 'correcao', label: 'Correção automática',
        titulo: 'Uma oportunidade da jornada virou funcionalidade lançada',
        blocos: [
          { t: 'p', s: 'Em setembro de 2021, mapeamos a jornada dos docentes presenciais ao longo de um semestre. Na etapa de avaliação, a dor era clara: corrigir provas e lançar notas tomava tempo e gerava conflito na revisão com os alunos. Uma das oportunidades do mapa, usar a câmera para ler o cartão-resposta, virou funcionalidade e foi lançada:' },
          { t: 'list', ordered: true, items: [
            'Na turma, o professor abre a correção automática.',
            'Fotografa o cartão-resposta; a câmera guia o enquadramento e lê o QR Code do cartão.',
            'Revisa os cartões capturados e refaz a foto se precisar.',
            'Envia. O app corrige e lança a nota do aluno.',
          ] },
          { t: 'img', src: '/img/yduqs/06.webp', w: 2110, h: 1402,
            alt: 'Fluxo da correção automática no app',
            caption: 'O que antes era correção manual e digitação de nota virou uma foto.' },
        ],
      },
      {
        id: 'resultado', label: 'Resultado',
        titulo: 'Uma ferramenta interna com nota 4,8 nas lojas',
        blocos: [
          { t: 'p', s: 'Nota 4,8 nas lojas, NPS 76 na pesquisa de lançamento de pauta e a correção automática lançada. Mesmo sendo uma ferramenta interna, ao lado de um app de alunos com muito mais visibilidade, o app teve grande repercussão na instituição.' },
          { t: 'quote', s: '"Muito boa a ferramenta, extremamente prática e bem mais funcional que o SIA!"', cite: 'Docente, na pesquisa de lançamento de pauta.' },
        ],
      },
      {
        id: 'nao-funcionou', label: 'O que não funcionou',
        titulo: 'A jornada do docente contada por coordenadores',
        blocos: [
          { t: 'p', s: 'No mapeamento da jornada, muitos participantes também coordenavam cursos, e a conversa escorregava para as dores da coordenação. A lição entrou no processo: recrutar seguindo a persona e separar os papéis na conversa.' },
          { t: 'list', items: [
            '**Herdar também é design.** Lançar o que já existia ganhou a confiança do time e a chance de redesenhar com o produto nas mãos dos usuários.',
            '**O próprio produto é o canal de pesquisa.** Recrutar pelo app e manter docentes beta deu escala e velocidade aos testes.',
            '**Testar derruba certezas.** A chamada no fim da aula e a pendência invisível só apareceram porque perguntamos antes de construir.',
          ] },
        ],
      },
    ],
  },
]
