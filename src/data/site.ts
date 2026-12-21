export const site = {
  name: 'Glifo',
  motto: 'Há outros sinais a desenhar. O seu pode ser o próximo',
  author: 'Gabriel Tadeu de Souza',
  description: 'Estúdio de design de Gabriel Tadeu, em Goiânia. Criação de marcas, sites, materiais editoriais e peças em impressão 3D.',
  contact: { email: null as string | null, whatsapp: 'https://wa.me/5562983010176' },
};
export interface Project {
 slug:string; title:string; label:string; year:string; categories:string[]; lead:string; summary:string; image:string; alt:string;
 theme?:string; kind?:string; caption?:string; status?:string; scope?:string[]; materialIntro?:string; materials?:{image:string;title:string;caption:string;label?:string}[]; sections?:{title:string;text:string}[]; gallery?:{image:string;alt:string;caption:string}[]; external?:{url:string;label:string}; board?:string;
}
export const projects: Project[] = [
  {
    slug: "glifo",
    title: "Glifo",
    label: "Projeto autoral",
    year: "2026",
    categories: [
      "Identidade",
      "Direção visual",
      "Digital"
    ],
    lead: "Uma letra separa o glifo do grifo.",
    summary: "Desenhei a asa do grifo à esquerda do nome e deixei a cauda fechar a palavra. Depois, fui separando as partes da criatura. O olho virou estampa e as penas ganharam páginas inteiras no Bestiário.",
    image: "/brand/oficio/assinatura-glifo-lunar.svg",
    board: "glifo",
    kind: "mark",
    theme: "glifo",
    scope: [
      "Direção de arte",
      "Identidade visual",
      "Bestiário",
      "Site"
    ],
    status: "Projeto autoral em desenvolvimento",
    alt: "Assinatura final da Glifo, em cinza-azulado, com detalhes alados."
  },
  {
    board: "tdv",
    slug: "tadeon",
    title: "Tadeon Nexus",
    label: "Projeto autoral · Produto digital",
    year: "2026",
    categories: [
      "Digital",
      "Direção visual"
    ],
    theme: "tadeon",
    kind: "screen",
    lead: "A ficha muda quando o jogo começa.",
    summary: "Criar um personagem de RPG pede tempo para escolher habilidades e escrever sua história. Na hora de jogar, você quer encontrar uma ação em segundos. Desenhei dois modos para a mesma ficha no Tadeon Nexus.",
    image: "/provas/tn-entrada.webp",
    alt: "Página pública do Tadeon Nexus",
    caption: "Entrada pública do Tadeon Nexus.",
    status: "Aplicação em desenvolvimento",
    scope: [
      "Arquitetura da informação",
      "Interface da ficha",
      "Versão para celular"
    ],
    sections: [
      {
        title: "Uma ficha para preencher",
        text: "Ao criar um personagem, você escreve a história dele e escolhe com quem ele tem vínculos. Deixei essas informações juntas. No celular, cada seção ocupa a largura da tela."
      },
      {
        title: "Uma ficha para jogar",
        text: "Já no meio de uma rodada, o que importa é saber se ainda dá para agir. Por isso, deixei o custo da ação perto dos recursos disponíveis e o resultado dos dados na mesma tela."
      }
    ],
    external: {
      url: "https://tadeon-nexus.gtadeusz.workers.dev",
      label: "Visitar o Tadeon Nexus"
    },
    materialIntro: "Capturas do ambiente de testes do Tadeon com a personagem Iria dos Testemunhos.",
    materials: [
      {
        image: "/provas/tn-constituicao.webp",
        title: "Constituição",
        caption: "O gráfico permite comparar as quatro Matrizes de Iria."
      },
      {
        image: "/provas/tn-instrumentos.webp",
        title: "Instrumentos",
        caption: "O equipamento na ficha de celular."
      },
      {
        image: "/provas/tn-rolagem.webp",
        title: "Rolagem",
        caption: "A linha liga os resultados da jogada."
      }
    ]
  },
  {
    board: "tdv",
    slug: "tdv-editorial",
    title: "Tessitura do Vazio",
    label: "Projeto autoral / Editorial",
    year: "2026",
    categories: [
      "Editorial",
      "Identidade",
      "Direção visual"
    ],
    theme: "tdv",
    kind: "book",
    lead: "De qual livro era essa regra?",
    summary: "Escrevi e diagramei os livros de Tessitura do Vazio, meu sistema de RPG. Durante uma partida, às vezes basta uma olhada na capa para saber onde procurar uma regra. Foi pensando nisso que desenhei uma trama diferente para cada volume.",
    image: "/projects/tdv-cover.webp",
    alt: "Capa de Urdidura do Vazio",
    caption: "Urdidura do Vazio, capa da coleção.",
    status: "Coleção e identidade editoriais autorais",
    scope: [
      "Escrita e organização",
      "Identidade editorial",
      "Hierarquia de leitura",
      "Direção artística"
    ],
    sections: [
      {
        title: "De longe, as capas",
        text: "O fundo preto se repete na coleção. Na capa de Arden, os fios são azuis e bronze. Nos volumes de Orbis Ardex, uma faixa colorida identifica a disciplina."
      },
      {
        title: "De perto, os fios",
        text: "Nas aberturas de capítulo, a trama ocupa a página. Entre dois parágrafos, uma linha fina marca a mudança de assunto. Nos diagramas, ele indica quais pontos estão ligados."
      }
    ],
    materialIntro: "Alguns dos desenhos que usei nas páginas de Fio~Mestre.",
    materials: [
      {
        image: "/identities/tdv/collection-1.webp",
        title: "Três capas, três percursos",
        caption: "Fio~Mestre, Urdidura do Vazio e Livro de Regras."
      },
      {
        image: "/identities/tdv/collection-3.webp",
        title: "Aberturas de parte",
        caption: "O jogador, a conexão e a prática."
      },
      {
        image: "/identities/tdv/collection-2.webp",
        title: "Encerramentos",
        caption: "O título sai de cena e a trama acompanha a última frase."
      },
      {
        image: "/identities/tdv/collection-4.webp",
        title: "Arden",
        label: "A expressão do cenário",
        caption: "Bronze e azul na capa do cenário."
      },
      {
        image: "/identities/tdv/collection-5.webp",
        title: "Transcendental e Bestial",
        label: "Expansões",
        caption: "As figuras de cada expansão ocupam o centro da capa."
      },
      {
        image: "/identities/tdv/collection-6.webp",
        title: "Orbis Ardex",
        label: "Livros de consulta",
        caption: "Uma faixa colorida distingue as disciplinas nos livros de consulta."
      },
      {
        image: "/identities/tdv/collection-7.webp",
        title: "A coleção e seus diagramas",
        label: "O repertório gráfico",
        caption: "As linhas que aparecem nas capas também ligam os pontos dos diagramas."
      }
    ]
  },
  {
    slug: "orbit",
    title: "Orbit",
    label: "Projeto autoral · Aplicativos",
    year: "2026",
    categories: [
      "Digital",
      "Identidade",
      "Direção visual"
    ],
    theme: "orbit",
    kind: "screen",
    board: "orbit",
    lead: "Sete ícones para o Orbit.",
    summary: "O Orbit organiza a agenda e as tarefas do dia. O Deck põe os controles do Mac na tela do celular. Desenhei os sete ícones da família a partir do anel do Orbit. Na barra de menus, cada um precisa ser reconhecível com apenas 16 pixels.",
    image: "/provas/orbit.svg",
    alt: "Anel azul do Orbit",
    caption: "Os sete símbolos do Orbit Midnight.",
    status: "Orbit Midnight · Série de sete ícones",
    scope: [
      "Identidade visual",
      "Família de ícones",
      "Versões para a barra de menus"
    ],
    sections: [
      {
        title: "O que muda de um ícone para o outro",
        text: "No Click, o traço se interrompe na lateral do mouse. No Link, a abertura separa os elos. Mantive a espessura e as pontas arredondadas nos sete desenhos, mas escolhi onde fazer o corte em cada um."
      }
    ],
    materials: [
      {
        image: "/acervo/crivo.webp",
        title: "A família Midnight",
        caption: "Os sete símbolos em cor, a uma tinta e em miniatura."
      }
    ],
    materialIntro: "No conjunto abaixo, compare os pontos em que o traço de cada ícone se abre."
  },
  {
    slug: "atrio",
    title: "ÁTRIO",
    label: "Projeto autoral",
    year: "2026",
    categories: [
      "Digital",
      "Identidade",
      "Direção visual"
    ],
    theme: "atrio",
    kind: "screen",
    board: "atrio",
    lead: "Um A que também é uma entrada.",
    summary: "Uso o ÁTRIO para guardar referências e registrar as decisões de cada projeto. Quis que a inicial lembrasse a entrada de um arquivo. O arco do A também esconde um coração de cabeça para baixo.",
    image: "/provas/at-assinatura.svg",
    alt: "Assinatura ÁTRIO",
    caption: "Assinatura do ÁTRIO.",
    status: "Projeto autoral em desenvolvimento",
    scope: [
      "Símbolo e logotipo",
      "Composição da marca",
      "Elementos vetoriais"
    ],
    sections: [
      {
        title: "Um coração de cabeça para baixo",
        text: "Se você virar o símbolo, as duas curvas que ficam junto à base do A passam para cima. A ponta da letra vira a ponta do coração, com a estrela no meio."
      },
      {
        title: "A curva sai da letra",
        text: "Usei o arco em duas escalas. Na abertura, ele emoldura a página inteira. No selo, os arcos se fecham em volta da estrela."
      }
    ],
    materials: [
      {
        image: "/provas/at-selo.svg",
        title: "Selo orbital",
        caption: "Os arcos se fecham ao redor da estrela."
      },
      {
        image: "/provas/at-portal.svg",
        title: "Portal bipartido",
        caption: "Duas metades emolduram o espaço da página."
      },
      {
        image: "/provas/at-faixa.svg",
        title: "Faixa de membranas",
        caption: "As linhas se juntam nas pontas e se abrem ao longo da faixa."
      }
    ],
    materialIntro: "Variações do arco que usei no selo e nas páginas do ÁTRIO."
  },
  {
    slug: "delfas-corpore",
    title: "Delfas Corpore",
    label: "Identidade de clínica",
    year: "2024 a 2026",
    categories: [
      "Identidade",
      "Comunicação"
    ],
    theme: "delfas",
    kind: "mark",
    lead: "O perfil da Delfas.",
    summary: "O rosto de perfil e as letras do nome já faziam parte da história da clínica. Mantive os dois na nova identidade da Delfas Corpore e ajustei a proporção entre eles para a marca caber tanto numa faixa quanto num cartão.",
    image: "/selecao/df-horizontal-champanhe.svg",
    alt: "Perfil e nome da Delfas Corpore na assinatura horizontal",
    caption: "A assinatura horizontal da Delfas Corpore.",
    status: "Identidade em desenvolvimento",
    scope: [
      "Identidade visual",
      "Variações da assinatura",
      "Paleta e tipografia"
    ],
    materialIntro: "O perfil e as letras da Delfas em versões que também podem ser usadas separadamente.",
    materials: [
      {
        image: "/selecao/df-horizontal-ameixa.svg",
        title: "Assinatura sobre fundo claro",
        caption: "Perfil e nome em ameixa sobre marfim."
      },
      {
        image: "/selecao/df-letras-champanhe.svg",
        title: "O nome",
        caption: "O desenho original das letras, sem a figura."
      }
    ],
    sections: [
      {
        title: "O mesmo nome em formatos diferentes",
        text: "Quando há largura, o perfil fica à esquerda do nome. Num espaço estreito, ele sobe e os dois elementos se alinham pelo centro. Assim dá para manter as letras grandes sem apertar o desenho."
      },
      {
        title: "A cor do fundo muda a leitura",
        text: "Sobre ameixa, o perfil aparece em champanhe. Sobre o marfim, usei o tom mais escuro da paleta para que os traços finos continuem visíveis."
      }
    ],
    board: "delfas-corpore"
  },
  {
    board: "christiano-tadeu",
    slug: "christiano-tadeu",
    title: "Christiano Tadeu",
    label: "Site e identidade profissional",
    year: "2026",
    categories: [
      "Identidade",
      "Digital",
      "Comunicação"
    ],
    theme: "christiano",
    kind: "mark",
    lead: "Que carga você leva?",
    summary: "Quem procura um caminhão costuma saber o que vai transportar, mesmo sem conhecer os modelos. Criei a identidade e o site de Christiano Tadeu, consultor de caminhões Volkswagen, com essa primeira conversa em mente.",
    image: "/identities/ct/logo-dark.webp",
    alt: "Assinatura profissional de Christiano Tadeu",
    caption: "Christiano Tadeu, consultor de caminhões Volkswagen na Belcar.",
    status: "Site publicado",
    scope: [
      "Identidade visual",
      "Site responsivo",
      "Página de links",
      "Conteúdo para redes sociais"
    ],
    sections: [
      {
        title: "Da carga ao modelo",
        text: "Entregar mercadorias na cidade e passar dias na estrada são trabalhos bem diferentes. No site, a pessoa escolhe o tipo de transporte antes de comparar os caminhões das linhas Delivery, Constellation e Meteor."
      },
      {
        title: "A ficha à mão",
        text: "Nas páginas de cada linha, dá para comparar versões, abrir a ficha técnica e perguntar ao Christiano pelo WhatsApp sobre o modelo escolhido."
      }
    ],
    materialIntro: "O caminhão e as iniciais de Christiano aparecem também na página de links e nas publicações que ele usa no atendimento.",
    materials: [
      {
        image: "/provas/ct-constellation.webp",
        title: "Constellation",
        caption: "A página da família Constellation."
      },
      {
        image: "/provas/ct-links.webp",
        title: "Os canais de atendimento",
        caption: "A página de links reúne os atalhos para falar com Christiano."
      },
      {
        image: "/provas/ct-comparacao.webp",
        title: "A escolha da família",
        caption: "Uma pergunta para começar a conversa com o consultor."
      }
    ],
    external: {
      url: "https://caminhoes.christianotadeu.workers.dev",
      label: "Visitar o site completo"
    }
  },
  {
    slug: "acolher-comissao",
    board: "acolher",
    title: "Acolher e Grão de Mostarda",
    label: "Projeto social · Voluntariado",
    year: "2025 a 2026",
    categories: [
      "Identidade",
      "Editorial",
      "Comunicação"
    ],
    theme: "acolher",
    kind: "mark",
    lead: "Nos preparativos do Acolher.",
    summary: "Participei do Projeto Acolher como voluntário. Preparei materiais para a Comissão Grão de Mostarda e para a equipe que receberia as crianças no dia do encontro.",
    image: "/provas/acolher.webp",
    alt: "Marca circular do Projeto Acolher, com coração, mãos e cores vibrantes",
    caption: "Os símbolos do Projeto Acolher e da Comissão Grão de Mostarda.",
    status: "Participação voluntária, sem remuneração.",
    scope: [
      "Identidade visual",
      "Manual de uso",
      "Apresentação para voluntários"
    ],
    sections: [
      {
        title: "Duas assinaturas, duas funções",
        text: "O broto identifica a Comissão Grão de Mostarda. As mãos em volta do coração são o símbolo do Acolher. Reuni as duas marcas em um manual para os voluntários consultarem na hora de preparar cada material."
      },
      {
        title: "Antes do encontro",
        text: "Preparei a apresentação para a reunião dos voluntários. Ela explica a proposta do Acolher e orienta a equipe que vai receber as crianças."
      }
    ],
    materialIntro: "Duas páginas da apresentação interna para a equipe de voluntários.",
    materials: [
      {
        image: "/identities/acolher/acolher-slide-3.webp",
        title: "A apresentação do projeto",
        caption: "Página de introdução ao encontro."
      },
      {
        image: "/identities/acolher/acolher-slide-4.webp",
        title: "Orientações da reunião",
        caption: "Orientações para quem vai receber as crianças."
      }
    ]
  }
];

export const process = [
  {
    name: "Ideia",
    verb: "Decifrar",
    line: "Por onde começamos?",
    text: "Você pode chegar com um pedido bem definido ou só com uma dificuldade. Se a sua marca some na foto de perfil, por exemplo, quero ver como ela aparece ali antes de sugerir uma mudança.",
    points: [["Pedido", "O que você quer fazer ou mudar?"], ["Uso", "Onde vai aparecer e para quem?"], ["Referências", "O que já existe e vale manter?"]]
  },
  {
    name: "Forma",
    verb: "Estruturar",
    line: "O primeiro teste.",
    text: "Se estamos fazendo um livro, por exemplo, você vê uma página diagramada com o seu texto. É a hora de conferir se a letra está confortável para ler e se as ilustrações cabem bem na página.",
    points: [["Proposta", "O desenho e o motivo das escolhas"], ["Revisão", "O que funcionou e o que precisa mudar"], ["Aprovação", "A versão que você escolheu"]]
  },
  {
    name: "Presença",
    verb: "Expressar",
    line: "A entrega.",
    text: "Se você vai editar uma apresentação, precisa saber trocar o texto. Se vai mandar uma peça para a gráfica, precisa do arquivo certo para impressão. Organizo a entrega de acordo com o uso que combinamos.",
    points: [["Conferência", "Medidas, arquivos ou links"], ["Entrega", "Os materiais nos formatos combinados"], ["Uso", "Como editar, publicar ou imprimir"]]
  }
];

export const myth = [
  {
    title: "O desenho entre as estrelas",
    text: "Quando você mostra o Cruzeiro do Sul a alguém, provavelmente desenha uma cruz no ar. É um jeito de dizer quais estrelas olhar e em que ordem.\n\nPara desenhar o céu da Glifo, fiz o caminho inverso. Comecei com o grifo inteiro e marquei com estrelas as curvas da asa, do bico e da cauda.",
    note: "I / O CÉU"
  },
  {
    title: "Duas formas de escrever um a",
    text: "Compare o “a” que você escreve à mão com o que está lendo aqui. Talvez o seu tenha uma volta só, e o deste texto, duas.\n\nA letra é a mesma. Na tipografia, cada desenho que ela pode ter é um glifo.",
    note: "II / A LETRA"
  },
  {
    title: "De glifo a grifo",
    text: "Troque o L de Glifo por um R e aparece o grifo, uma criatura com cabeça de águia e corpo de leão. Foi assim que escolhi o mascote.\n\nA asa e a cauda aparecem no logotipo. Nas gravuras do Bestiário, dá para ver até as fileiras de penas.",
    note: "III / O GRIFO"
  }
];

export const services = [
  {
    title: "Identidade de marca",
    copy: "Desenho a marca e preparo versões para os lugares onde você vai usá-la. Se a ideia é renovar uma identidade, começamos pelo que seus clientes já reconhecem.",
    example: "delfas-corpore",
    proofImage: "/selecao/df-horizontal-champanhe.svg",
    proofAlt: "Assinatura da Delfas Corpore",
    proofNote: "Na versão horizontal da Delfas, o perfil fica ao lado do nome. Na vertical, ele vai para cima.",
    items: ["Logo e símbolo", "Paleta e tipografia", "Elementos e orientações de uso"]
  },
  {
    title: "Sites e páginas",
    copy: "O que alguém precisa encontrar no seu site? Pode ser o preço de um serviço, uma ficha técnica ou um jeito de falar com você. A resposta orienta o que vai na primeira tela e como organizo as páginas.",
    example: "christiano-tadeu",
    proofImage: "/provas/ct-site.webp",
    proofAlt: "Página pública do site de Christiano Tadeu",
    proofNote: "No site de Christiano, a escolha do caminhão começa pelo tipo de carga.",
    items: ["Vitrines e páginas institucionais", "Páginas de links e contato", "Interfaces e áreas de gestão, conforme o projeto"]
  },
  {
    title: "Documentos e apresentações",
    copy: "Um manual costuma ser aberto no meio, na página que resolve uma dúvida. Já numa apresentação, a ordem dos assuntos acompanha a fala. É essa diferença que orienta a diagramação.",
    example: "tdv-editorial",
    proofImage: "/projects/tdv-cover.webp",
    proofAlt: "Capa de Urdidura do Vazio",
    proofNote: "Na capa de Urdidura do Vazio, os fios formam a ilustração. No livro, separam os assuntos.",
    items: ["Manuais e guias", "Livros e materiais editoriais", "Apresentações e documentos profissionais"]
  },
  {
    title: "Redes sociais e conteúdo",
    copy: "Posso preparar uma publicação avulsa, escrever uma série a partir das dúvidas dos seus clientes ou criar modelos que você edita e compartilha no Instagram e no WhatsApp.",
    example: "christiano-tadeu",
    proofImage: "/provas/ct-perguntas.webp",
    proofAlt: "Perguntas para quem vai comprar um caminhão",
    proofNote: "As dúvidas sobre caminhões viram uma série de publicações.",
    items: ["Peças e modelos de publicação", "Textos e organização editorial", "Instagram e WhatsApp Business"]
  },
  {
    title: "Organização de marca",
    copy: "Quando a equipe precisa perguntar “qual é o logo certo?” a cada novo pedido, vale organizar os arquivos. Separo as versões por uso e preparo um guia com exemplos.",
    example: "orbit",
    proofImage: "/provas/orbit.svg",
    proofAlt: "Símbolo do Orbit Midnight",
    proofNote: "Os sete símbolos do Orbit têm versões para fundos claros e escuros e para a barra de menus.",
    items: ["Revisão das versões", "Biblioteca de arquivos", "Guia de uso"]
  },
  {
    title: "Impressão 3D",
    copy: "Imprimo peças sob medida, protótipos e brindes. Se a peça precisa encaixar em outra, uma foto com as medidas ajuda a definir o modelo. Antes de imprimir, combinamos o material e o acabamento.",
    items: ["Ajuste do modelo e das medidas", "Protótipos e peças sob medida", "Objetos com a sua marca em relevo"],
    proofImage: "/impressao/camadas.webp",
    proofAlt: "Detalhe das camadas azuis e violetas de um fidget impresso em 3D",
    example: "glifo",
    proofNote: "O azul e o violeta vêm do mesmo filamento. Quando você mexe no fidget, cada dobra reflete a luz de um jeito."
  }
];

export const orbitApps = [
  {
    slug: 'orbit', name: 'Orbit', context: 'Web · Demonstração',
    alt: 'Central ORB com o planeta azul entre os indicadores do dia',
    copy: 'O planeta no centro da tela tem o mesmo anel inclinado do ícone. Ao redor dele, a central ORB reúne a agenda, as pendências e as prioridades do dia.',
    width: 2160, height: 1440
  },
  {
    slug: 'deck', name: 'Deck', context: 'Android · Demonstração',
    alt: 'Relógio do Deck em modo StandBy, com os minutos em cobre',
    copy: 'Em repouso, o celular vira um relógio de mesa. A linha do horizonte atravessa os números e muda o tom de cobre dos minutos.',
    width: 2000, height: 975
  },
  {
    slug: 'link', name: 'Link', context: 'Deck · Demonstração',
    alt: 'Controle do Orbit Link desligado na central de páginas do Deck',
    copy: 'O Link permite usar o mouse e o teclado do Mac no celular. Os dois elos marcam o botão que liga essa função no Deck.',
    width: 2000, height: 975
  },
  {
    slug: 'dock', name: 'Dock', context: 'macOS · Visão geral',
    alt: 'Orbit Dock com os controles de miniaturas e seleção de janelas',
    copy: 'Para escolher uma janela, basta passar o cursor sobre o ícone do aplicativo no Dock. Aqui dá para configurar as prévias e os atalhos.',
    width: 1010, height: 655
  },
  {
    slug: 'click', name: 'Click', context: 'macOS · Demonstração',
    alt: 'Orbit Click mostrando os três pontos de contato no Magic Mouse',
    copy: 'Com três dedos, dá para fazer um clique central no Magic Mouse. O Click mostra onde cada dedo tocou e qual gesto o Mac reconheceu.',
    width: 2020, height: 1290
  },
  {
    slug: 'peak', name: 'Peak', context: 'macOS · Ajustes',
    alt: 'Ajustes do Orbit Peak com os módulos de música, calendário, notas e bateria',
    copy: 'O Peak usa o espaço em volta da câmera do Mac para mostrar os controles de música e os avisos do sistema.',
    width: 1010, height: 655
  },
  {
    slug: 'sleek', name: 'Sleek', context: 'macOS · Verificação',
    alt: 'Verificação inteligente do Orbit Sleek com as opções Limpar, Velocidade e Arquivos',
    copy: 'Quando falta espaço no Mac, o Sleek ajuda a encontrar arquivos grandes e pastas que ficaram para trás depois de desinstalar um aplicativo.',
    width: 2020, height: 1250
  }
];

export const printPieces = [
  {
    name: 'Fidget articulado',
    detail: 'Filamento tricolor',
    actions: ['Ver de perto','Ver peça inteira'],
    views: [
      {file:'fidget',width:2031,height:2048,alt:'Fidget em forma de estrela com camadas móveis em azul e violeta'},
      {file:'camadas',width:1579,height:2048,alt:'Detalhe dos reflexos azuis e violetas nas camadas do fidget'}
    ]
  },
  {
    name: 'Estojo duplo',
    actions: ['Ver fechado','Ver aberto'],
    detail: 'Encaixe para dois frascos',
    views: [
      {file:'estojo-aberto',width:1536,height:2048,alt:'Estojo rosa aberto com dois frascos nos encaixes internos'},
      {file:'estojo-fechado',width:1536,height:2048,alt:'Estojo rosa fechado com a trava frontal encaixada'}
    ]
  },
  {
    name: 'Goku',
    detail: 'Figura impressa em partes',
    views: [
      {file:'figura',width:1536,height:2048,alt:'Figura montada do Goku, com uniforme laranja, faixa e botas azuis'}
    ]
  }
];
