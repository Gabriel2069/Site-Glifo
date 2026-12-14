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
    lead: "Uma ficha para usar em plena partida.",
    summary: "No Tadeon Nexus, jogadores e mestres de Tessitura do Vazio guardam fichas, consultam anotações e acompanham a campanha.",
    image: "/provas/tn-ficha.webp",
    alt: "A ficha de Iria dos Testemunhos no Tadeon Nexus",
    caption: "A ficha de Iria dos Testemunhos no Tadeon Nexus.",
    status: "Aplicação em evolução",
    scope: ["Interface e navegação", "Direção visual Véu & Trama", "Fichas e progressão", "Biblioteca e documentos", "Conhecimento em árvore e grafo", "Desenvolvimento web"],
    sections: [
      {
        title: "Quem está na mesa?",
        text: "A ficha de Iria dos Testemunhos começa com a descrição da personagem. O jogador encontra a feição, a âncora e o dossiê na primeira aba."
      },
      {
        title: "A vez de jogar.",
        text: "Na mesa, não dá para parar a cada rodada e procurar um valor no meio de uma página longa. A ficha reúne os recursos da personagem e permite abrir os detalhes de cada um."
      },
      {title: "O que ficou da sessão.", text: "A ficha guarda as mudanças da personagem. Os vínculos ajudam a lembrar de onde vieram e quem mais estava envolvido."}
    ],
    external: {url: "https://tadeon-nexus.gtadeusz.workers.dev", label: "Visitar o Tadeon Nexus"},
    materialIntro: "As telas da ficha usam uma personagem de teste. A abertura é a do site público.",
    materials: [
      {
        image: "/provas/tn-entrada.webp",
        title: "Entrada do Tadeon",
        caption: "A campanha fica na área privada. Do lado de fora, o primeiro contato é com os fios do livro."
      },
      {image: "/provas/tn-instrumentos.webp", title: "Instrumentos", caption: "O equipamento na ficha de celular."},
      {image: "/provas/tn-celular.webp", title: "Pessoa", caption: "Na tela estreita, os campos de identificação ficam em uma coluna."},
      {image: "/provas/tn-rolagem.webp", title: "Rolagem", caption: "A linha liga os resultados da jogada."},
      {image: "/provas/tn-constituicao.webp", title: "Constituição", caption: "O gráfico aproxima os quatro valores da personagem para facilitar a comparação."},
      {image: "/provas/tn-acao.webp", title: "Durante a partida", caption: "Os campos de ação ficam à mão quando a mesa começa a jogar."}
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
    lead: "Livros para ler e para jogar.",
    summary: "As capas de Tessitura do Vazio têm uma trama em comum. Nos livros de regras, a mesma linha ajuda a encontrar uma informação durante o jogo.",
    image: "/projects/tdv-cover.webp",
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
        text: "Nas capas originais, os fios atravessam a página em faixas de vermelho, verde e amarelo. Em Arden, dão lugar a arcos em azul e bronze. A posição do título ajuda a reconhecer a coleção."
      },
      {
        title: "Do texto à mesa.",
        text: "Nos capítulos de narrativa, o fio contorna a página. Nas fichas e nos quadros de consulta, ele divide campos para que o jogador encontre uma regra sem perder a vez."
      }
    ],
    materialIntro: "Os grafismos do Fio~Mestre podem ocupar a largura de uma página ou caber entre dois parágrafos.",
    materials: [
      {image: "/identities/tdv/collection-1.webp", title: "Três capas, três percursos", caption: "Fio~Mestre, Urdidura do Vazio e Livro de Regras."},
      {image: "/identities/tdv/collection-3.webp", title: "Aberturas de parte", caption: "O jogador, a conexão e a prática."},
      {image: "/identities/tdv/collection-2.webp", title: "Encerramentos", caption: "O título sai de cena e a trama acompanha a última frase."},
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
    lead: "Um dia no Orbit.",
    summary: "Do calendário ao painel no celular, o Orbit reúne ferramentas para organizar o dia e trabalhar no computador.",
    image: "/provas/orbit-agora.webp",
    alt: "A tela Agora do Orbit, em modo escuro",
    caption: "A tela Agora do Orbit, em modo escuro.",
    status: "Projeto autoral em desenvolvimento",
    scope: ["Identidade e ícones", "Interface web", "Aplicativos para Mac", "Painel para celular"],
    sections: [
      {
        title: "Antes do primeiro compromisso.",
        text: "No Notion, a agenda e as tarefas ficavam em páginas diferentes. Ao desenhar o Orbit, quis poder olhar para o intervalo entre duas reuniões e já saber o que cabia ali."
      },
      {
        title: "Uma segunda tela na mesa.",
        text: "Com o Deck, um celular pode ficar ao lado do teclado mostrando o relógio, os controles de música e os atalhos. A escolha do que aparece ali fica nos ajustes do computador."
      },
      {
        title: "Quando a cor desaparece.",
        text: "O gradiente azul funciona bem no ícone grande. Na barra de menus do Mac, a identificação depende do intervalo entre os traços. É esse corte que os sete símbolos têm em comum."
      }
    ],
    materials: [
      {image: "/provas/orbit-hoje.webp", title: "Hoje", caption: "Tarefas e compromissos dividem a tela com o progresso do dia."},
      {image: "/provas/orbit-foco.webp", title: "Foco", caption: "O cronômetro e a tarefa da vez."},
      {image: "/provas/orbit-projetos.webp", title: "Projetos", caption: "A lista de projetos e o detalhe da seleção lado a lado."}
    ],
    materialIntro: "O dia de trabalho em três telas do Orbit. Os dados são de demonstração."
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
    summary: "Um arquivo para retomar o trabalho de onde ele parou. No símbolo, o A também lembra um coração de cabeça para baixo.",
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
        title: "Um coração de cabeça para baixo.",
        text: "O vértice do A aponta para cima. As duas curvas na base lembram a parte de cima de um coração invertido. Entre elas, uma estrela de quatro pontas marca a entrada do ÁTRIO."
      },
      {
        title: "Um detalhe que vira moldura.",
        text: "As linhas das membranas se juntam nas pontas e se afastam no meio. Nos cantos de uma página, elas deixam o centro livre para o texto. Em escala maior, atravessam a abertura da interface."
      }
    ],
    materials: [
      {image: "/provas/at-assinatura.svg", title: "Nome e símbolo", caption: "A versão horizontal combina o lilás com o verde das folhas."},
      {image: "/provas/at-selo.svg", title: "Selo orbital", caption: "Os arcos se fecham ao redor da estrela."},
      {image: "/provas/at-portal.svg", title: "Portal bipartido", caption: "Duas metades emolduram o espaço da página."},
      {image: "/provas/at-faixa.svg", title: "Faixa de membranas", caption: "As linhas se juntam nas pontas e se abrem ao longo da faixa."}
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
    lead: "O traço que acompanha o nome.",
    summary: "O desenho da Delfas Corpore nas peças da clínica, do cartão de atendimento ao catálogo de cuidados.",
    image: "/identities/delfas/wordmark.webp",
    alt: "Assinatura Delfas Corpore em champanhe, preservada no manual",
    caption: "Desenho da marca preservado na direção visual aprovada.",
    status: "Identidade consolidada / Documentação v1.0",
    scope: ["Estratégia e identidade", "Manual de marca", "Linguagem editorial", "Instagram e WhatsApp"],
    materialIntro: "Estudos de aplicação da identidade da Delfas Corpore. As peças mostram como o desenho se comporta em papel, embalagem e tela.",
    materials: [
      {image: "/provas/df-cartao.webp", title: "Cartão de visita", caption: "O perfil dourado ao lado da assinatura."},
      {image: "/provas/df-envelope.webp", title: "Envelope", caption: "O padrão acompanha a dobra da aba."},
      {image: "/provas/df-obrigada.webp", title: "Agradecimento", caption: "Uma moldura de curvas em volta da mensagem."},
      {image: "/provas/df-vale.webp", title: "Vale-cuidado", caption: "O espaço para a dedicatória fica livre entre as bordas."},
      {image: "/provas/df-sacola.webp", title: "Sacola", caption: "O desenho se repete nas laterais da embalagem."},
      {image: "/provas/df-triplo.webp", title: "Tríptico", caption: "Os cuidados da clínica distribuídos entre três dobras."}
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
    lead: "Que carga você leva?",
    summary: "Site, marca e materiais de atendimento de Christiano Tadeu, consultor de caminhões Volkswagen na Belcar.",
    image: "/identities/ct/logo-dark.webp",
    alt: "Assinatura profissional de Christiano Tadeu",
    caption: "A cabine do caminhão aparece entre o C e o T do nome.",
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
    materialIntro: "As telas do site mostram como comparar modelos. Nas publicações, o ponto de partida é uma pergunta que o comprador costuma fazer.",
    materials: [
      {image: "/provas/ct-site.webp", title: "A página inicial", caption: "O primeiro caminho do site parte do tipo de operação."},
      {image: "/provas/ct-telefone.webp", title: "No celular", caption: "A entrada do site em tela estreita."},
      {image: "/provas/ct-links.webp", title: "Os canais de atendimento", caption: "A página de links reúne os atalhos para falar com Christiano."},
      {image: "/provas/ct-fichas.webp", title: "Fichas técnicas e cores", caption: "Consulta por família de caminhões."},
      {image: "/provas/ct-delivery.webp", title: "Delivery", caption: "A linha de caminhões para distribuição."},
      {image: "/provas/ct-constellation.webp", title: "Constellation", caption: "A página da família Constellation."},
      {image: "/provas/ct-meteor.webp", title: "Meteor", caption: "Um dos modelos para viagens de longa distância."},
      {image: "/provas/ct-financiamento.webp", title: "Financiamento", caption: "O custo da compra para além da parcela."},
      {image: "/provas/ct-comparacao.webp", title: "A escolha da família", caption: "Uma pergunta para começar a conversa com o consultor."}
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
    image: "/provas/acolher.webp",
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
    proofImage: "/provas/df-capa.webp",
    proofAlt: "Estudo de capa para o catálogo da Delfas",
    proofNote: "Estudos de identidade da Delfas no catálogo, na etiqueta e na embalagem.",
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
    proofImage: "/provas/deck-atalhos.webp",
    proofAlt: "Painel de atalhos do Orbit Deck",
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
