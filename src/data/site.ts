export const site = {
  name: 'Glifo',
  motto: 'Há outros sinais a desenhar. O seu pode ser o próximo',
  author: 'Gabriel Tadeu de Souza',
  description: 'Estúdio de Gabriel Tadeu em Goiânia. Identidade visual, sites, design editorial e impressão 3D.',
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
    summary: "A identidade do estúdio nasce do encontro entre uma letra e um animal. A asa, o olho e a garra do grifo aparecem no logotipo, nas gravuras e no próprio site.",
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
    lead: "A ficha muda com a partida.",
    summary: "No Tadeon Nexus, a mesma ficha serve para criar uma personagem e jogar com ela. O desafio era deixar à mão o que o jogador consulta a cada rodada.",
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
        text: "A criação começa pelo nome e pela descrição da personagem. Agrupei a história, os vínculos e as escolhas que explicam quem ela é. No celular, cada assunto ganha a largura da tela."
      },
      {
        title: "Uma ficha para jogar",
        text: "No meio da sessão, interessa saber o que ainda se pode gastar e qual dado rolar. O modo de jogo aproxima os recursos e as ações. O resultado da rolagem aparece junto da escolha."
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
        caption: "O gráfico aproxima os quatro valores da personagem para facilitar a comparação."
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
    lead: "Livros para consultar durante o jogo.",
    summary: "Em Tessitura do Vazio, escrevi e diagramei uma coleção de RPG. Os fios distinguem os volumes na capa e guiam a leitura entre capítulos, regras e diagramas.",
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
        title: "Encontrar o livro certo",
        text: "As capas partem do mesmo fundo preto. Cada volume tem uma trama própria, que muda de posição e de cor. Mesmo com os títulos pequenos, dá para procurar o livro pelo desenho."
      },
      {
        title: "Depois da capa",
        text: "No miolo, o fio fica mais fino. Ele contorna aberturas e separa trechos de texto. Os sinais que se repetem ao longo das páginas indicam onde começa outro assunto."
      }
    ],
    materialIntro: "Os grafismos do Fio~Mestre podem ocupar a largura de uma página ou caber entre dois parágrafos.",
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
    label: "Projeto autoral · Ícones",
    year: "2026",
    categories: [
      "Digital",
      "Identidade",
      "Direção visual"
    ],
    theme: "orbit",
    kind: "screen",
    board: "orbit",
    lead: "Sete ícones na mesma barra.",
    summary: "Em uma barra de menus, cada aplicativo tem poucos pixels para se distinguir dos outros. Desenhei os sete símbolos do Orbit para funcionar também em uma única cor.",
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
        text: "O elo do Link, a tela do Dock e o mouse do Click têm contornos bem diferentes. O peso da linha, as pontas arredondadas e os pequenos cortes fazem os três parecerem da mesma família."
      }
    ],
    materials: [
      {
        image: "/acervo/crivo.webp",
        title: "A família Midnight",
        caption: "Os sete símbolos em cor, a uma tinta e em miniatura."
      }
    ],
    materialIntro: "O traço precisa sobreviver à redução. Compare os ícones lado a lado em duas escalas."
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
    summary: "O ÁTRIO guarda o histórico dos projetos. Desenhei o símbolo a partir de um arco, com a estrela no vão da letra e um coração de cabeça para baixo.",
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
        text: "Siga o contorno da letra. A ponta do A é também a ponta do coração. As duas curvas ao pé da letra fecham o desenho em torno da estrela."
      },
      {
        title: "A curva sai da letra",
        text: "Separei o arco e a estrela para que pudessem aparecer em outras partes do arquivo. Na abertura, o arco ocupa quase a página toda. No selo, ele cabe na palma da mão."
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
    materialIntro: "Os elementos da identidade também funcionam separados da assinatura."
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
    lead: "O que fica quando a marca muda?",
    summary: "Na revisão da Delfas Corpore, preservei o perfil feminino e o desenho das letras que já identificavam a clínica. O trabalho começou pelo espaço entre os dois.",
    image: "/selecao/df-horizontal-champanhe.svg",
    alt: "Perfil e nome da Delfas Corpore na assinatura horizontal",
    caption: "A assinatura horizontal da Delfas Corpore.",
    status: "Identidade em desenvolvimento",
    scope: [
      "Identidade visual",
      "Variações da assinatura",
      "Paleta e tipografia"
    ],
    materialIntro: "Compare as proporções e a distância entre a figura e as letras.",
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
    summary: "O cliente de Christiano Tadeu sabe o que precisa transportar. Nem sempre sabe o nome do caminhão. Criei um site que começa pela carga e leva o comprador até o consultor.",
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
        text: "Na entrada do site, o visitante escolhe o tipo de operação. Quem faz entregas na cidade e quem cruza o país chega a opções diferentes. No celular, a pergunta vem antes do catálogo."
      },
      {
        title: "A ficha à mão",
        text: "Depois de escolher uma família, o comprador pode conferir as versões, consultar as fichas técnicas e levar a dúvida direto ao Christiano pelo WhatsApp."
      }
    ],
    materialIntro: "Uma mesma pergunta pode começar no Instagram, passar pelo site e chegar à conversa com o consultor.",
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
    lead: "Quem organiza e quem acolhe.",
    summary: "Participei como voluntário do Projeto Acolher. Preparei os materiais para a equipe da Comissão Grão de Mostarda organizar o encontro com as crianças.",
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
        text: "O broto identifica a Comissão Grão de Mostarda, que organiza o encontro. As mãos em volta do coração identificam o Acolher. Reuni as duas assinaturas em um manual para os voluntários."
      },
      {
        title: "Antes do encontro",
        text: "A apresentação para a equipe explica a proposta do Acolher e orienta quem vai receber as crianças. A sequência acompanha a pauta da reunião."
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
    line: "Entender o pedido.",
    text: "Na primeira conversa, quero saber quem vai usar a peça, onde ela vai aparecer e para quando você precisa dela. Uma referência ou um rascunho já ajuda.",
    points: [["Intenção", "O que precisa ganhar expressão"], ["Contexto", "Onde a ideia vai existir"], ["Direção", "O sentido que orienta as escolhas"]]
  },
  {
    name: "Forma",
    verb: "Estruturar",
    line: "Testar as escolhas.",
    text: "Mostro os primeiros desenhos no tamanho em que vão ser usados. É a hora de comparar, testar a leitura e acertar os detalhes com você.",
    points: [["Linguagem", "Como a ideia se apresenta"], ["Estrutura", "Como as partes se relacionam"], ["Identidade", "O que permanece reconhecível"]]
  },
  {
    name: "Presença",
    verb: "Expressar",
    line: "Preparar o uso.",
    text: "Antes da entrega, confiro os arquivos, os links ou as medidas da peça. Se você for atualizar o material depois, explico como fazer.",
    points: [["Aplicação", "Onde a forma ganha vida"], ["Cuidado", "Leitura e acabamento"], ["Continuidade", "A coerência entre os materiais"]]
  }
];

export const myth = [
  {
    title: "O desenho entre as estrelas",
    text: "Para mostrar o Cruzeiro do Sul a alguém, você aponta as estrelas e traça uma cruz no ar. Quem já conhece o desenho encontra a constelação em segundos.\n\nNa constelação da Glifo, liguei os pontos seguindo as curvas da asa, da cauda e do bico.",
    note: "I / O CÉU"
  },
  {
    title: "Duas formas de escrever um a",
    text: "Veja o “a” deste parágrafo e compare com o que você escreve à mão. Um pode ter dois andares, o outro uma volta só. A letra é a mesma. Cada desenho é um glifo.\n\nNum projeto de identidade, às vezes é nesse detalhe que o nome ganha uma voz própria.",
    note: "II / A LETRA"
  },
  {
    title: "De glifo a grifo",
    text: "Troque o L pelo R e o termo da tipografia vira uma criatura com cabeça de águia e corpo de leão.\n\nNa assinatura da Glifo, a asa sobe à esquerda e o bico se volta para a direita. Nas gravuras do Bestiário, dá para chegar mais perto e distinguir até as barbas de uma pena.",
    note: "III / O GRIFO"
  }
];

export const services = [
  {
    title: "Identidade de marca",
    copy: "Desenho a marca e preparo versões para os lugares em que ela vai aparecer, do perfil nas redes à fachada.",
    example: "delfas-corpore",
    proofImage: "/selecao/df-horizontal-champanhe.svg",
    proofAlt: "Assinatura da Delfas Corpore",
    proofNote: "Como manter a figura e o nome da clínica legíveis em formatos diferentes.",
    items: ["Logo e símbolo", "Paleta e tipografia", "Elementos e orientações de uso"]
  },
  {
    title: "Sites e páginas",
    copy: "Crio páginas para apresentar seu trabalho, mostrar o que você oferece e facilitar o contato.",
    example: "christiano-tadeu",
    proofImage: "/provas/ct-site.webp",
    proofAlt: "Página pública do site de Christiano Tadeu",
    proofNote: "No site de Christiano, a escolha do caminhão começa pelo tipo de carga.",
    items: ["Vitrines e páginas institucionais", "Páginas de links e contato", "Interfaces e áreas de gestão, conforme o projeto"]
  },
  {
    title: "Documentos e apresentações",
    copy: "Organizo o texto, as imagens e os títulos de livros, catálogos e apresentações.",
    example: "tdv-editorial",
    proofImage: "/projects/tdv-cover.webp",
    proofAlt: "Capa de Urdidura do Vazio",
    proofNote: "Em Tessitura do Vazio, cada livro tem uma capa própria e os fios ligam a coleção.",
    items: ["Manuais e guias", "Livros e materiais editoriais", "Apresentações e documentos profissionais"]
  },
  {
    title: "Redes sociais e conteúdo",
    copy: "Preparo capas, posts e sequências de telas que você pode atualizar quando surgir um assunto novo.",
    example: "christiano-tadeu",
    proofImage: "/provas/ct-perguntas.webp",
    proofAlt: "Perguntas para quem vai comprar um caminhão",
    proofNote: "As dúvidas sobre caminhões viram uma série de publicações.",
    items: ["Peças e modelos de publicação", "Textos e organização editorial", "Instagram e WhatsApp Business"]
  },
  {
    title: "Organização de marca",
    copy: "Reúno as versões da marca, reviso os arquivos e preparo um guia para quem vai usar o material.",
    example: "orbit",
    proofImage: "/provas/orbit.svg",
    proofAlt: "Símbolo do Orbit Midnight",
    proofNote: "Os sete símbolos do Orbit têm versões para fundos claros e escuros e para a barra de menus.",
    items: ["Revisão das versões", "Biblioteca de arquivos", "Guia de uso"]
  },
  {
    title: "Impressão 3D",
    copy: "Pode mandar um modelo pronto ou um desenho com as medidas. Antes de imprimir, combinamos o material e o acabamento de acordo com o uso da peça.",
    items: ["Ajuste do modelo e das medidas", "Protótipos e peças sob medida", "Objetos com a sua marca em relevo"],
    proofImage: "/brand/inscricao/06_impressao.svg",
    proofAlt: "Símbolo de impressão 3D da Glifo",
    example: "glifo",
    proofNote: "Para pedir um orçamento, envie as medidas e a quantidade. Se tiver um modelo 3D, pode mandar o arquivo junto."
  }
];
