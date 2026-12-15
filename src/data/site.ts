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
    summary: "Glifo é o nome do estúdio; grifo, por uma coincidência de uma letra, é seu mascote. O desenho da criatura inspirou o logotipo, as gravuras do Bestiário e a apresentação do site.",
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
    lead: "Uma ficha que acompanha o jogo.",
    summary: "O Tadeon Nexus reúne a criação de personagens e as ferramentas de jogo de um RPG. Desenvolvi a interface para que o jogador possa consultar a ficha, tomar decisões e rolar os dados sem perder o ritmo da sessão.",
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
        text: "Durante a partida, os recursos disponíveis e as ações ficam juntos. O jogador pode conferir o que ainda tem para gastar e ver o resultado da rolagem sem procurar a informação em outra seção."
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
    lead: "Uma coleção de RPG com identidade própria.",
    summary: "Tessitura do Vazio é um sistema de RPG que escrevi e diagramei. O projeto gráfico reúne livros com funções diferentes numa mesma coleção, pensada tanto para a leitura quanto para a consulta durante as partidas.",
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
        text: "As capas compartilham o fundo preto, mas cada volume tem uma trama de cor e desenho próprios. Assim, a coleção permanece reconhecível sem que todos os livros pareçam iguais."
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
    lead: "Uma família de aplicativos para macOS.",
    summary: "O Orbit reúne aplicativos para macOS. No projeto Orbit Midnight, desenhei uma família de sete símbolos que compartilham o mesmo traço e continuam reconhecíveis quando reduzidos à barra de menus.",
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
    materialIntro: "Os símbolos foram desenhados para funcionar tanto como ícones de aplicativos quanto em tamanho reduzido."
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
    summary: "O ÁTRIO é o sistema que uso para organizar projetos, decisões e referências. Sua identidade parte de um A que reúne o desenho de um arco, uma estrela e um coração invertido.",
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
        text: "A ponta do A coincide com a ponta do coração invertido. As curvas inferiores contornam a estrela e fazem as duas formas compartilharem a mesma estrutura."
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
    lead: "Uma nova apresentação para uma marca já conhecida.",
    summary: "A Delfas Corpore já tinha uma identidade reconhecível. Na renovação, mantive o perfil feminino e o desenho original das letras e desenvolvi novas proporções, cores e versões para os diferentes materiais da clínica.",
    image: "/selecao/df-horizontal-champanhe.svg",
    alt: "Perfil e nome da Delfas Corpore na assinatura horizontal",
    caption: "A assinatura horizontal da Delfas Corpore.",
    status: "Identidade em desenvolvimento",
    scope: [
      "Identidade visual",
      "Variações da assinatura",
      "Paleta e tipografia"
    ],
    materialIntro: "Variações da assinatura que preservam o perfil feminino e o desenho original do nome.",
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
    lead: "Um site para ajudar na escolha do caminhão.",
    summary: "Criei a identidade profissional e o site de Christiano Tadeu, consultor de caminhões Volkswagen. A navegação começa pelo tipo de operação do comprador e apresenta os modelos que ele pode discutir diretamente com o consultor.",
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
        text: "O site começa pela necessidade de transporte. Um comprador que faz entregas urbanas tem necessidades diferentes de quem trabalha com longas distâncias. Organizei a navegação em torno dessa escolha, antes de apresentar o catálogo."
      },
      {
        title: "A ficha à mão",
        text: "Depois de escolher uma família, o comprador pode conferir as versões, consultar as fichas técnicas e levar a dúvida direto ao Christiano pelo WhatsApp."
      }
    ],
    materialIntro: "O site, a página de links e as publicações nas redes fazem parte da mesma identidade profissional.",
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
    lead: "Identidade para um projeto de voluntariado.",
    summary: "Como voluntário do Projeto Acolher, desenvolvi materiais de identidade e comunicação para a Comissão Grão de Mostarda, responsável pela organização do encontro com as crianças.",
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
    line: "Conversar sobre o projeto.",
    text: "Quero entender o que você precisa, para quem é o trabalho e onde ele será usado. A partir dessa conversa, combinamos o que será feito, o prazo e o orçamento.",
    points: [["Intenção", "O objetivo do projeto"], ["Contexto", "Público e aplicações"], ["Direção", "Referências e prioridades"]]
  },
  {
    name: "Forma",
    verb: "Estruturar",
    line: "Desenvolver e revisar.",
    text: "Apresento as primeiras propostas e mostro como elas funcionam na prática. Conversamos sobre o que precisa mudar e refinamos o projeto até chegar à versão combinada.",
    points: [["Linguagem", "Direção visual e linguagem"], ["Estrutura", "Composição e organização"], ["Identidade", "Coerência entre as aplicações"]]
  },
  {
    name: "Presença",
    verb: "Expressar",
    line: "Entregar os materiais.",
    text: "Confiro os arquivos, links ou medidas da peça, conforme o projeto. Entrego os materiais nos formatos combinados e, quando necessário, explico como usá-los ou atualizá-los.",
    points: [["Aplicação", "Formatos de entrega"], ["Cuidado", "Revisão final"], ["Continuidade", "Orientações de uso"]]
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
    text: "Um “a” manuscrito e um “a” impresso podem ter formas diferentes sem deixar de ser a mesma letra. Cada uma dessas formas é um glifo.\n\nFoi esse sentido tipográfico que inspirou o nome do estúdio.",
    note: "II / A LETRA"
  },
  {
    title: "De glifo a grifo",
    text: "Glifo e grifo têm apenas uma letra de diferença. A coincidência entre o termo tipográfico e a criatura mitológica deu ao estúdio seu mascote.\n\nO grifo aparece na assinatura da marca e nas gravuras do Bestiário.",
    note: "III / O GRIFO"
  }
];

export const services = [
  {
    title: "Identidade de marca",
    copy: "Desenvolvo identidades visuais para novos negócios e marcas que precisam se renovar. O projeto inclui versões da assinatura, cores, tipografia e orientações para aplicar a marca nos seus materiais.",
    example: "delfas-corpore",
    proofImage: "/selecao/df-horizontal-champanhe.svg",
    proofAlt: "Assinatura da Delfas Corpore",
    proofNote: "Como manter a figura e o nome da clínica legíveis em formatos diferentes.",
    items: ["Logo e símbolo", "Paleta e tipografia", "Elementos e orientações de uso"]
  },
  {
    title: "Sites e páginas",
    copy: "Crio sites para apresentar negócios, serviços e portfólios, com navegação pensada para quem acessa pelo computador ou pelo celular.",
    example: "christiano-tadeu",
    proofImage: "/provas/ct-site.webp",
    proofAlt: "Página pública do site de Christiano Tadeu",
    proofNote: "No site de Christiano, a escolha do caminhão começa pelo tipo de carga.",
    items: ["Vitrines e páginas institucionais", "Páginas de links e contato", "Interfaces e áreas de gestão, conforme o projeto"]
  },
  {
    title: "Documentos e apresentações",
    copy: "Desenvolvo o projeto gráfico e a diagramação de livros, catálogos, manuais e apresentações, respeitando o conteúdo e a maneira como cada material será lido.",
    example: "tdv-editorial",
    proofImage: "/projects/tdv-cover.webp",
    proofAlt: "Capa de Urdidura do Vazio",
    proofNote: "Em Tessitura do Vazio, cada livro tem uma capa própria e os fios ligam a coleção.",
    items: ["Manuais e guias", "Livros e materiais editoriais", "Apresentações e documentos profissionais"]
  },
  {
    title: "Redes sociais e conteúdo",
    copy: "Crio materiais para Instagram e WhatsApp, de publicações pontuais a conjuntos de modelos que você pode reutilizar no dia a dia.",
    example: "christiano-tadeu",
    proofImage: "/provas/ct-perguntas.webp",
    proofAlt: "Perguntas para quem vai comprar um caminhão",
    proofNote: "As dúvidas sobre caminhões viram uma série de publicações.",
    items: ["Peças e modelos de publicação", "Textos e organização editorial", "Instagram e WhatsApp Business"]
  },
  {
    title: "Organização de marca",
    copy: "Se você já tem uma marca, posso revisar suas versões, organizar os arquivos e preparar orientações para que a equipe consiga usá-la com consistência.",
    example: "orbit",
    proofImage: "/provas/orbit.svg",
    proofAlt: "Símbolo do Orbit Midnight",
    proofNote: "Os sete símbolos do Orbit têm versões para fundos claros e escuros e para a barra de menus.",
    items: ["Revisão das versões", "Biblioteca de arquivos", "Guia de uso"]
  },
  {
    title: "Impressão 3D",
    copy: "Produzo peças sob medida, protótipos, brindes e objetos personalizados. Você pode enviar um modelo 3D pronto ou uma referência com as medidas; avaliamos a viabilidade, o material e o acabamento antes de imprimir.",
    items: ["Ajuste do modelo e das medidas", "Protótipos e peças sob medida", "Objetos com a sua marca em relevo"],
    proofImage: "/brand/inscricao/06_impressao.svg",
    proofAlt: "Símbolo de impressão 3D da Glifo",
    example: "glifo",
    proofNote: "Para pedir um orçamento, envie as medidas e a quantidade. Se tiver um modelo 3D, pode mandar o arquivo junto."
  }
];
