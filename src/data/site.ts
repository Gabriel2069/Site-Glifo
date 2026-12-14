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
    categories: ["Identidade", "Direção visual", "Digital"],
    lead: "Uma letra separa o glifo do grifo.",
    summary: "A identidade do estúdio, dos primeiros traços do grifo às peças desenhadas para impressão 3D.",
    image: "/brand/oficio/assinatura-glifo-lunar.svg",
    board: "glifo",
    kind: "mark",
    theme: "glifo",
    scope: ["Direção de arte", "Identidade visual", "Bestiário", "Site", "Modelagem para impressão 3D"],
    status: "Projeto autoral em desenvolvimento",
    alt: "Assinatura final da Glifo, em cinza-azulado, com detalhes alados."
  },
  {
    board: "tdv",
    slug: "tadeon",
    title: "Tadeon Nexus",
    label: "Projeto autoral",
    year: "2026",
    categories: ["Digital", "Direção visual"],
    theme: "tadeon",
    kind: "screen",
    lead: "A ficha muda a cada sessão.",
    summary: "Fichas de personagem, anotações e mapas de relações para jogar Tessitura do Vazio no navegador.",
    image: "/projects/tadeon.webp",
    alt: "Estudo de interface do Tadeon Nexus com navegação, trama e painéis de consulta",
    caption: "Prancha de interface Véu & Trama. Composição ilustrativa com dados de demonstração.",
    status: "Aplicação em evolução",
    scope: ["Interface e navegação", "Direção visual Véu & Trama", "Fichas e progressão", "Biblioteca e documentos", "Conhecimento em árvore e grafo", "Desenvolvimento web"],
    sections: [
      {
        title: "Depois da sessão.",
        text: "Num RPG, a mesma ficha pode atravessar meses de campanha. É preciso guardar as escolhas do personagem e encontrar depressa o que mudou desde a última partida."
      },
      {
        title: "O que fica à vista?",
        text: "Durante o jogo, o jogador consulta os recursos da ficha a cada rodada. Ao preparar uma sessão, o mestre precisa de mais espaço para ler e organizar os documentos da campanha."
      },
      {
        title: "De uma pista a outra.",
        text: "A árvore mostra onde uma anotação foi guardada. No grafo, dá para seguir as relações entre um personagem, um lugar e um acontecimento."
      },
      {
        title: "Do livro ao navegador.",
        text: "Os fios das capas de Tessitura do Vazio passam a ligar pontos na tela. A paleta escura dos livros aparece nos painéis de consulta."
      }
    ],
    external: {url: "https://tadeon-nexus.gtadeusz.workers.dev", label: "Visitar o Tadeon Nexus"},
    materialIntro: "O estudo de interface usa dados fictícios. As capas mostram de onde vieram as cores e os fios que aparecem na tela.",
    materials: [
      {
        image: "/projects/tadeon.webp",
        title: "Véu & Trama na interface",
        caption: "Estudo de interface com dados ilustrativos. A trama organiza navegação, planos e áreas de consulta."
      },
      {image: "/acervo/livros.webp", title: "Seis direções de composição", caption: "Capas e páginas de consulta do Fio~Mestre."}
    ]
  },
  {
    board: "tdv",
    slug: "tdv-editorial",
    title: "Tessitura do Vazio",
    label: "Projeto autoral / Editorial",
    year: "2026",
    categories: ["Editorial", "Identidade", "Direção visual"],
    theme: "tdv",
    kind: "book",
    lead: "Um RPG para ler e consultar à mesa.",
    summary: "Em Tessitura do Vazio, um fio muda de direção para distinguir um livro de cenário de um caderno de regras.",
    image: "/acervo/urdidura.webp",
    alt: "Capa de Urdidura do Vazio",
    caption: "Urdidura do Vazio, capa da coleção.",
    status: "Coleção e identidade editoriais autorais",
    scope: ["Escrita e organização", "Identidade editorial", "Hierarquia de leitura", "Direção artística"],
    sections: [
      {
        title: "Quando a partida para.",
        text: "Quem abre um livro de regras no meio de uma partida costuma procurar uma resposta curta. Quem abre Urdidura do Vazio pode passar a tarde inteira lendo sobre a origem do mundo. Os dois livros pertencem ao mesmo RPG."
      },
      {
        title: "Fio~Mestre.",
        text: "Medo, Tempo e Conhecimento têm fios de cores próprias. Eles se encontram no disco da marca e voltam a se separar nas páginas. Em Arden, o azul e o bronze passam para a capa."
      },
      {
        title: "Do texto à mesa.",
        text: "Nos capítulos de narrativa, o fio contorna a página. Nas fichas e nos quadros de consulta, ele divide campos para que o jogador encontre uma regra sem perder a vez."
      }
    ],
    materialIntro: "As capas, as aberturas de capítulo e os diagramas mostram como a trama muda de um livro para outro.",
    materials: [
      {image: "/acervo/livros.webp", title: "Seis direções de composição", caption: "Capas e páginas de consulta do Fio~Mestre."},
      {image: "/acervo/sinais.webp", title: "Sinais da Malha", caption: "Fio, Malha e Véu abrem a sequência de desenhos."},
      {image: "/acervo/gestos.webp", title: "O movimento da linha", caption: "A curva se dobra, se cruza e volta a se abrir."},
      {image: "/identities/tdv/collection-4.webp", title: "Arden", label: "A expressão do cenário", caption: "Bronze e azul na capa do cenário."},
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
    label: "Projeto autoral",
    year: "2026",
    categories: ["Digital", "Identidade", "Direção visual"],
    theme: "orbit",
    kind: "screen",
    board: "orbit",
    lead: "O que cabe no dia de hoje?",
    summary: "Uma agenda pessoal e uma família de aplicativos para Mac. Cada ferramenta tem seu próprio símbolo e todas usam a mesma escala de azuis.",
    image: "/acervo/orbit.webp",
    alt: "Símbolo do Orbit em azul metálico sobre fundo Midnight",
    caption: "Símbolo do Orbit em azul metálico sobre fundo Midnight.",
    status: "Projeto autoral em desenvolvimento",
    scope: ["Identidade do Orbit", "Família de ícones", "Interface web", "Design de aplicativos para macOS"],
    sections: [
      {
        title: "Da agenda ao aplicativo.",
        text: "O Orbit começou com uma rotina organizada no Notion. Na passagem para um aplicativo, uma pergunta ajudou a decidir o que ficava na primeira tela. O que preciso ter à vista quando abro o computador de manhã?\n\nA agenda mostra os horários já ocupados. Ao lado dela, as tarefas e os projetos ajudam a escolher o que fazer no intervalo entre dois compromissos."
      },
      {
        title: "Seis ferramentas no Mac.",
        text: "O ponteiro do mouse, uma janela e um elo deram origem aos ícones de Click, Dock e Link. Ao lado de Deck, Peak e Sleek, eles dividem a barra de menus do Mac.\n\nAli, com poucos pixels de altura, o espaço entre dois traços faz tanta diferença quanto a espessura da linha."
      },
      {
        title: "Orbit Midnight.",
        text: "Na janela de ajustes, o azul indica a seleção atual. Na barra de menus, onde a cor pode desaparecer, é o contorno de cada símbolo que identifica o aplicativo."
      }
    ],
    materials: [
      {image: "/acervo/familia.webp", title: "Aplicativos para Mac", caption: "Deck, Dock e Peak na primeira fileira. Click, Sleek e Link na segunda."},
      {image: "/acervo/barra.webp", title: "Em uma cor", caption: "As aberturas nos contornos ajudam a distinguir os ícones em tamanho pequeno."},
      {image: "/acervo/crivo.webp", title: "Os sete símbolos", caption: "A mesma família em azul metálico, em uma cor e na escala da barra de menus."}
    ],
    materialIntro: "Do ícone de aplicativo à barra de menus, o desenho perde o degradê e conserva as aberturas."
  },
  {
    slug: "atrio",
    title: "ÁTRIO",
    label: "Projeto autoral",
    year: "2026",
    categories: ["Digital", "Identidade", "Direção visual"],
    theme: "atrio",
    kind: "screen",
    board: "atrio",
    lead: "Onde ficou a última decisão?",
    summary: "O ÁTRIO reúne referências, versões e decisões de projeto. A identidade parte de um A que, visto de perto, também é uma passagem.",
    image: "/acervo/atrio.webp",
    alt: "Assinatura do ÁTRIO entre membranas lilás e verde",
    caption: "Assinatura do ÁTRIO entre membranas lilás e verde.",
    status: "Projeto autoral em desenvolvimento",
    scope: ["Identidade visual", "Desenho da assinatura", "Biblioteca de elementos vetoriais", "Interface"],
    sections: [
      {
        title: "Voltar a um trabalho.",
        text: "Depois de algumas semanas longe de um projeto, encontrar o arquivo é só parte da tarefa. Ainda é preciso descobrir qual versão foi aprovada e por que uma ideia ficou de fora.\n\nO ÁTRIO nasceu para guardar essas decisões junto das fontes. Na mesa de trabalho, dá para retomar o que ficou em aberto."
      },
      {
        title: "Um A com uma estrela no centro.",
        text: "As laterais da letra se curvam para dentro e deixam uma abertura na base. No espaço entre elas, uma estrela de quatro pontas dá ao símbolo um centro de luz."
      },
      {
        title: "Um detalhe que vira moldura.",
        text: "As linhas das membranas se juntam nas pontas e se afastam no meio. Nos cantos de uma página, elas deixam o centro livre para o texto. Em escala maior, atravessam a abertura da interface."
      }
    ],
    materials: [
      {image: "/acervo/entrada.webp", title: "Mesa de trabalho", caption: "A abertura escura dá lugar à área clara de consulta."},
      {image: "/acervo/atrio-tinta.webp", title: "Assinatura horizontal", caption: "O símbolo ao lado do nome em tinta berinjela sobre fundo osso."},
      {image: "/acervo/membranas.webp", title: "Células da membrana", caption: "Quatro variações de cor para uma trama de linhas finas."}
    ],
    materialIntro: "O desenho ocupa a tela inteira na abertura e cabe no canto de um documento na versão de uma cor."
  },
  {
    slug: "delfas-corpore",
    title: "Delfas Corpore",
    label: "Identidade e comunicação",
    year: "2024–2026",
    categories: ["Identidade", "Comunicação"],
    theme: "delfas",
    kind: "mark",
    lead: "A estrela da Delfas Corpore.",
    summary: "Atualização da identidade",
    image: "/identities/delfas/wordmark.webp",
    alt: "Assinatura Delfas Corpore em champanhe, preservada no manual",
    caption: "Desenho da marca preservado na direção visual aprovada.",
    status: "Identidade consolidada / Documentação v1.0",
    scope: ["Estratégia e identidade", "Manual de marca", "Linguagem editorial", "Instagram e WhatsApp"],
    materialIntro: "O manual traz as versões da marca. Os dois guias mostram como apresentar os serviços no Instagram e responder às dúvidas de quem entra em contato pelo WhatsApp.",
    materials: [
      {image: "/identities/delfas/manual-11.webp", title: "As composições da marca", caption: "O nome e a figura preservados, reunidos em uma aplicação horizontal."},
      {image: "/identities/delfas/manual-13.webp", title: "As oito cores", caption: "Paleta consolidada e função de cada cor."},
      {image: "/identities/delfas/manual-16.webp", title: "Estrelas, glitter e curvas", caption: "O repertório gráfico acompanha áreas de expressão e de leitura."},
      {image: "/identities/delfas/manual-1.webp", title: "Manual de identidade", caption: "Fundamentos e critérios para as aplicações."},
      {image: "/identities/delfas/editorial-1.webp", title: "Guia editorial e textos", caption: "Apresentação, linguagem e organização da comunicação."},
      {image: "/identities/delfas/canais-1.webp", title: "Instagram e WhatsApp", caption: "Continuidade entre os canais e o atendimento pessoal."}
    ],
    sections: [
      {
        title: "O que manter na marca da clínica?",
        text: "Fátima já atendia pelo nome Delfas Corpore. Mantivemos a figura em movimento e as letras da assinatura. A mudança aparece no roxo mais profundo, no champanhe e nos pequenos pontos de luz."
      },
      {
        title: "O brilho faz parte do desenho.",
        text: "Nas capas, as estrelas aparecem grandes. Nas páginas de leitura, o brilho se concentra nas margens e deixa o texto livre. A Arapey nos títulos contrasta com a Manrope das descrições."
      },
      {
        title: "A comunicação acompanha o atendimento.",
        text: "Que produtos entram em um tratamento? Quais podem ser levados para casa? O guia separa as informações sobre os produtos usados pela clínica das orientações para a revenda da Floervas."
      }
    ],
    board: "delfas-corpore"
  },
  {
    board: "christiano-tadeu",
    slug: "christiano-tadeu",
    title: "Christiano Tadeu",
    label: "Marca profissional",
    year: "2026",
    categories: ["Identidade", "Digital", "Comunicação"],
    theme: "christiano",
    kind: "mark",
    lead: "Da apresentação profissional à organização do atendimento.",
    summary: "Marca profissional de Christiano Tadeu, com identidade, materiais comerciais, site público e uma área restrita para organizar o atendimento.",
    image: "/identities/ct/logo-dark.webp",
    alt: "Assinatura profissional de Christiano Tadeu",
    caption: "A assinatura profissional dá continuidade à presença comercial e digital.",
    status: "Presença digital publicada",
    scope: ["Estratégia e identidade", "Manual e guias editoriais", "Kit de mídia", "Site público e página de links", "Área restrita de gestão"],
    sections: [
      {
        title: "Uma marca com o nome de quem atende.",
        text: "O cliente encontra Christiano no site, volta a falar com ele pelo WhatsApp e recebe o material de uma proposta. O nome e o desenho do caminhão ajudam a reconhecer o contato nas três situações."
      },
      {
        title: "A informação acompanha a escolha.",
        text: "Um caminhão de entregas urbanas e um que passa dias na estrada têm exigências bem diferentes. No site, o cliente pode começar pelo tipo de operação e depois consultar as fichas das famílias Delivery, Constellation e Meteor."
      },
      {
        title: "As dúvidas de quem compra.",
        text: "As perguntas mais frequentes sobre a escolha do caminhão viraram temas para publicações. A página de links reúne as fichas técnicas e os caminhos para falar com Christiano."
      },
      {
        title: "O material de atendimento.",
        text: "Nos bastidores do site, Christiano tem uma área privada para acompanhar os contatos e consultar o histórico de atendimento."
      }
    ],
    materialIntro: "O site, as fichas e as publicações apresentam os caminhões de acordo com o uso que o cliente tem em mente.",
    materials: [
      {
        image: "/identities/ct/logo-dark.webp",
        title: "A assinatura profissional",
        label: "Identidade",
        caption: "Nome, caminhão e descritor localizam quem atende. A assinatura é preservada nos materiais comerciais e digitais."
      },
      {
        image: "/projects/christiano-home.webp",
        title: "O site completo",
        label: "Presença digital",
        caption: "Apresentação profissional, famílias de caminhões, aplicações, diagnóstico e caminhos de contato. A gestão tem acesso separado para organizar o atendimento."
      },
      {
        image: "/projects/christiano-links.webp",
        title: "A página de links",
        label: "Entrada para os canais",
        caption: "Um acesso rápido aos canais e ao site completo, útil para quem chega pelas redes sociais."
      },
      {
        image: "/identities/ct/media-1.webp",
        title: "Destaques e organização",
        label: "Kit de mídia",
        caption: "Os estudos de capa organizam as entradas do conteúdo e mantêm a assinatura entre assuntos diferentes."
      },
      {
        image: "/identities/ct/media-2.webp",
        title: "Perguntas antes da compra",
        label: "Conteúdo comercial",
        caption: "Uma mensagem adaptada a vários formatos, preservando a hierarquia entre a pergunta e a orientação. Estudos extraídos do catálogo de revisão."
      },
      {
        image: "/identities/ct/media-3.webp",
        title: "Diagnóstico da operação",
        label: "Conteúdo e atendimento",
        caption: "A sequência orienta a coleta das informações que ajudam a entender o caminhão necessário."
      },
      {
        image: "/identities/ct/manual-1.webp",
        title: "Manual de identidade",
        label: "Critérios da marca",
        caption: "O documento reúne posicionamento, assinaturas e critérios para manter a continuidade da comunicação."
      },
      {
        image: "/identities/ct/editorial-1.webp",
        title: "Guia editorial",
        label: "Linguagem",
        caption: "A organização dos textos acompanha as dúvidas e as etapas de uma conversa comercial."
      },
      {
        image: "/identities/ct/organization-1.webp",
        title: "Instagram e WhatsApp",
        label: "Organização dos canais",
        caption: "Orientações de apresentação e uso dos canais profissionais."
      }
    ],
    external: {url: "https://caminhoes.christianotadeu.workers.dev", label: "Visitar o site completo"}
  },
  {
    slug: "acolher-comissao",
    board: "acolher",
    title: "Acolher e Grão de Mostarda",
    label: "Projeto social · Voluntariado",
    year: "2025–2026",
    categories: ["Identidade", "Editorial", "Comunicação"],
    theme: "acolher",
    kind: "mark",
    lead: "Uma tarde com as crianças do Acolher.",
    summary: "Participei como voluntário do Projeto Acolher. Minha contribuição incluiu os materiais que a Comissão Grão de Mostarda usou para orientar a equipe.",
    image: "/identities/acolher/acolher.webp",
    alt: "Marca circular do Projeto Acolher, com coração, mãos e cores vibrantes",
    caption: "Os símbolos do Projeto Acolher e da Comissão Grão de Mostarda.",
    status: "Participação voluntária, sem remuneração.",
    scope: ["Identidade visual", "Manual de uso", "Apresentação para voluntários"],
    sections: [
      {
        title: "Quem preparou o encontro.",
        text: "A Comissão Grão de Mostarda reúne alunos que ajudam a organizar as ações da Pastoral. Uma delas é o Acolher, uma tarde de atividades com crianças. Participei da equipe como voluntário."
      },
      {
        title: "Qual marca vai na capa?",
        text: "Nas orientações gerais da Comissão, aparece a semente. Na reunião de quem vai receber as crianças, entram as mãos e o coração do Acolher. O manual ajuda a equipe a escolher qual assinatura usar."
      },
      {
        title: "Antes da chegada das crianças.",
        text: "A apresentação da reunião explica a proposta do encontro e o que cabe a cada voluntário. Os títulos são curtos para que a equipe possa acompanhar a conversa e voltar às orientações depois."
      }
    ],
    materialIntro: "Estes são os desenhos e os materiais de orientação usados pela equipe de voluntários.",
    materials: [
      {image: "/acervo/comissao.webp", title: "Comissão Grão de Mostarda", caption: "O broto no centro do selo da Comissão."},
      {image: "/acervo/acolher.webp", title: "Projeto Acolher", caption: "As mãos acompanham a curva do coração."},
      {image: "/identities/acolher/comissao-slide-1.webp", title: "Apresentação institucional", caption: "Abertura de uma apresentação da Comissão."},
      {image: "/identities/acolher/acolher-slide-1.webp", title: "Reunião de voluntários", caption: "Capa da reunião de voluntários do Acolher."},
      {image: "/identities/acolher/acolher-slide-3.webp", title: "A apresentação do projeto", caption: "Página de introdução ao encontro."},
      {image: "/identities/acolher/acolher-slide-4.webp", title: "Orientações da reunião", caption: "Orientações para quem vai receber as crianças."}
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
    proofImage: "",
    proofAlt: "",
    proofNote: "Na Delfas, a estrela da assinatura também aparece sozinha em peças menores.",
    items: ["Logo e símbolo", "Paleta e tipografia", "Elementos e orientações de uso"]
  },
  {
    title: "Sites e páginas",
    copy: "Crio páginas para apresentar seu trabalho, mostrar o que você oferece e facilitar o contato.",
    example: "christiano-tadeu",
    proofImage: "/projects/christiano-home.webp",
    proofAlt: "Página pública do site de Christiano Tadeu",
    proofNote: "No site de Christiano, a escolha do caminhão começa pelo tipo de carga.",
    items: ["Vitrines e páginas institucionais", "Páginas de links e contato", "Interfaces e áreas de gestão, conforme o projeto"]
  },
  {
    title: "Documentos e apresentações",
    copy: "Organizo o texto, as imagens e os títulos de livros, catálogos e apresentações.",
    example: "tdv-editorial",
    proofImage: "/acervo/urdidura.webp",
    proofAlt: "Capa de Urdidura do Vazio",
    proofNote: "Em Tessitura do Vazio, cada livro tem uma capa própria e os fios ligam a coleção.",
    items: ["Manuais e guias", "Livros e materiais editoriais", "Apresentações e documentos profissionais"]
  },
  {
    title: "Redes sociais e conteúdo",
    copy: "Preparo capas, posts e sequências de telas que você pode atualizar quando surgir um assunto novo.",
    example: "christiano-tadeu",
    proofImage: "/identities/ct/media-2.webp",
    proofAlt: "Materiais de conteúdo comercial de Christiano Tadeu",
    proofNote: "As dúvidas sobre caminhões viram uma série de publicações.",
    items: ["Peças e modelos de publicação", "Textos e organização editorial", "Instagram e WhatsApp Business"]
  },
  {
    title: "Organização de marca",
    copy: "Reúno as versões da marca, reviso os arquivos e preparo um guia para quem vai usar o material.",
    example: "orbit",
    proofImage: "/acervo/familia.webp",
    proofAlt: "Ícones da família Orbit Midnight",
    proofNote: "Os sete símbolos do Orbit têm versões para fundos claros e escuros e para a barra de menus.",
    items: ["Revisão das versões", "Biblioteca de arquivos", "Guia de uso"]
  },
  {
    title: "Impressão 3D",
    copy: "Pode mandar um modelo pronto ou um desenho com as medidas. Antes de imprimir, combinamos o material e o acabamento de acordo com o uso da peça.",
    items: ["Ajuste do modelo e das medidas", "Protótipos e peças sob medida", "Objetos com a sua marca em relevo"],
    proofImage: "/acervo/matriz.webp",
    proofAlt: "Simulação da matriz de selar da Glifo em relevo dourado",
    example: "glifo",
    proofNote: "Simulações em 3D da matriz de selar, da placa de bancada e do módulo Talho."
  }
];
