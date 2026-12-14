export interface IdentityMaterial {image:string;title:string;caption:string;}
export interface IdentityBoard {
 slug:string; name:string; subtitle:string; intro:string; theme:string; caseSlug:string; hero:string; marks:IdentityMaterial[];
 colors:{name:string;hex:string;role:string}[]; types:{name:string;sample:string;family:string;weight:number;role:string}[];
 language:{title:string;copy:string}[]; materials:IdentityMaterial[];
}
export const identities: IdentityBoard[] = [
  {
    slug: "glifo",
    name: "Glifo",
    subtitle: "O grifo e a assinatura do estúdio",
    theme: "glifo",
    caseSlug: "glifo",
    hero: "/brand/oficio/assinatura-glifo-lunar.svg",
    intro: "A asa começa à esquerda do nome e a cauda fecha a assinatura. Quando falta espaço para a palavra inteira, o grifo aparece sozinho.",
    marks: [
      {
        image: "/brand/oficio/assinatura-glifo-lunar.svg",
        title: "O nome desenhado",
        caption: "Assinatura nominal final. A asa e a cauda aproximam o nome da figura escolhida pela marca."
      },
      {
        image: "/brand/oficio/emblema-do-grifo-lunar.svg",
        title: "Um glifo representativo",
        caption: "O grifo é o emblema da Glifo e uma das figuras de seu imaginário. Ele pode aparecer sozinho quando o nome já estiver conhecido."
      }
    ],
    colors: [
      {name: "Azul-tinta", hex: "#091321", role: "Fundo principal."},
      {name: "Violeta", hex: "#351F53", role: "Capas e campos de expressão."},
      {name: "Petróleo", hex: "#123F49", role: "Planos de apoio."},
      {name: "Prata", hex: "#C5CFD2", role: "Legendas e detalhes."},
      {name: "Lunar", hex: "#E8EBE9", role: "Páginas claras e assinaturas."},
      {name: "Latão", hex: "#C4AA78", role: "Marcas de atenção e pequenos sinais."}
    ],
    types: [
      {name: "Almendra", sample: "O sentido de um traço.", family: "Almendra", weight: 500, role: "Títulos, aberturas e passagens narrativas."},
      {
        name: "Manrope",
        sample: "Identidade, páginas e materiais para aquilo que você precisa comunicar.",
        family: "Manrope",
        weight: 400,
        role: "Texto de uso, navegação e informações do projeto."
      }
    ],
    language: [
      {title: "O nome", copy: "Um glifo é o desenho de um sinal. A mesma letra pode ter um desenho no livro e outro na sua caligrafia."},
      {title: "O grifo", copy: "Por coincidência, uma letra separa o nome do estúdio do nome da criatura. Foi assim que a Glifo ganhou um mascote."},
      {title: "O bestiário", copy: "O bico, a garra e as penas ganharam gravuras próprias. A asa também aparece nos cantos das capas."}
    ],
    materials: [
      {image: "/provas/gl-grifo.webp", title: "Glifo e o grifo", caption: "A capa da série sobre o mascote."},
      {image: "/provas/gl-letra.webp", title: "Uma letra", caption: "Os dois nomes lado a lado."},
      {image: "/provas/gl-olho.webp", title: "Estampa", caption: "O olho do grifo se repete no tecido."},
      {image: "/provas/gl-caderno.webp", title: "O estúdio", caption: "Capa da série de serviços."},
      {image: "/provas/gl-editorial.webp", title: "Livros e apresentações", caption: "A página aberta como ponto de partida."},
      {image: "/provas/gl-impressao.webp", title: "Impressão 3D", caption: "Uma aplicação do emblema em relevo."}
    ]
  },
  {
    slug: "christiano-tadeu",
    name: "Christiano Tadeu",
    subtitle: "O caminhão certo para sua operação.",
    theme: "ct",
    caseSlug: "christiano-tadeu",
    hero: "/identities/ct/logo-dark.webp",
    intro: "O nome de Christiano e o desenho do caminhão aparecem no site, nas publicações e nos materiais de atendimento.",
    marks: [
      {image: "/identities/ct/logo-light.webp", title: "Assinatura sobre claro", caption: "Nome, descritor e frase de assinatura na versão para fundo claro."},
      {
        image: "/identities/ct/logo-dark.webp",
        title: "Assinatura sobre escuro",
        caption: "A versão negativa mantém a leitura do nome e do caminhão sobre o azul profundo."
      },
      {image: "/identities/ct/symbol-light.webp", title: "Isotipo sobre claro", caption: "As iniciais e o caminhão formam uma assinatura compacta."},
      {image: "/identities/ct/symbol-dark.webp", title: "Isotipo sobre escuro", caption: "Variação para aplicações em fundo escuro."}
    ],
    colors: [
      {name: "Azul Estrada", hex: "#071A2F", role: "Base da marca e campos institucionais."},
      {name: "Azul Engenharia", hex: "#0A3D78", role: "Apoio, contraste e elementos gráficos."},
      {name: "Grafite", hex: "#171A1F", role: "Texto e superfícies neutras."},
      {name: "Prata", hex: "#B8C1CC", role: "Informações secundárias e detalhes."},
      {name: "Vermelho Ação", hex: "#E6332A", role: "Chamadas e destaque comercial."},
      {name: "Verde Resultado", hex: "#1B9D5A", role: "Contato e sinais de continuidade."}
    ],
    types: [
      {name: "Inter", sample: "O trabalho do caminhão vem antes do modelo.", family: "Inter", weight: 700, role: "Títulos e chamadas, com pesos fortes."},
      {
        name: "Inter",
        sample: "Carga, rota e implemento ajudam a definir a configuração.",
        family: "Inter",
        weight: 400,
        role: "Textos, legendas, documentos e interface."
      },
      {name: "PT Sans Narrow", sample: "DELIVERY · CONSTELLATION · METEOR", family: "PT Sans Narrow", weight: 700, role: "Modelos, números e destaques técnicos."}
    ],
    language: [
      {
        title: "A pessoa à frente da marca",
        copy: "O nome de Christiano organiza a comunicação. A apresentação o situa como consultor vinculado à Belcar Caminhões e preserva a diferença entre seu canal profissional e os canais institucionais."
      },
      {
        title: "Uma peça, uma leitura",
        copy: "A fotografia real aproxima o produto da operação. A tipografia forte localiza a informação principal; o detalhe técnico e as condições recebem espaço para serem lidos."
      },
      {
        title: "Do contato à organização",
        copy: "Um caminhão de entregas urbanas e um que passa dias na estrada têm exigências bem diferentes. No site, o cliente pode começar pelo tipo de operação e depois consultar as fichas das famílias Delivery, Constellation e Meteor."
      }
    ],
    materials: [
      {image: "/provas/ct-perfil.webp", title: "Perfil profissional", caption: "A assinatura no centro de um campo de círculos."},
      {image: "/provas/ct-formatos.webp", title: "Campanha", caption: "Uma sequência de publicações para redes sociais."},
      {image: "/provas/ct-guias.webp", title: "Guia de compra", caption: "Perguntas sobre a escolha e a manutenção do caminhão."},
      {image: "/provas/ct-cores.webp", title: "Cores da marca", caption: "As cores de base e os destaques do manual."},
      {image: "/provas/ct-perguntas.webp", title: "Antes da compra", caption: "Capa de uma série de perguntas para o comprador."},
      {image: "/provas/ct-rodoviario.webp", title: "Linha Meteor", caption: "A fotografia do caminhão abre a publicação."},
      {image: "/provas/ct-links.webp", title: "Canais de atendimento", caption: "Os contatos e as fichas técnicas na página de links."}
    ]
  },
  {
    slug: "tdv",
    name: "Tessitura do Vazio",
    subtitle: "Fio~Mestre · identidade editorial",
    theme: "tdv",
    caseSlug: "tdv-editorial",
    hero: "/acervo/fio.webp",
    intro: "Os fios vermelho, verde e amarelo se encontram no símbolo de Tessitura do Vazio. Dentro dos livros, cada um volta a indicar um tema.",
    marks: [
      {image: "/acervo/fio.webp", title: "O disco", caption: "Os três fios se enrolam em torno de um centro vazio."},
      {image: "/acervo/assinaturas.webp", title: "Nome e símbolo", caption: "Assinaturas sobre fundo claro e escuro."}
    ],
    colors: [
      {name: "Vazio", hex: "#080A0E", role: "Capas, núcleos e fundos."},
      {name: "Reflexo", hex: "#E9E3D5", role: "Texto sobre escuro e áreas claras."},
      {name: "Tinta", hex: "#22262D", role: "Texto, diagramas e contornos."},
      {name: "Véu", hex: "#716B7B", role: "Camadas e separadores."},
      {name: "Papel", hex: "#F5F0E7", role: "Páginas claras e documentos."},
      {name: "Medo", hex: "#74242D", role: "Acento mineral e fio de tensão."},
      {name: "Conhecimento", hex: "#D9D7A4", role: "Luz gélida, indicação e fio de leitura."},
      {name: "Tempo / Fluxo", hex: "#4F6E5D", role: "Pátina, sequência e continuidade."}
    ],
    types: [
      {
        name: "EB Garamond",
        sample: "A palavra permanece entre os fios.",
        family: "EB Garamond",
        weight: 600,
        role: "Base editorial. As assinaturas do Fio-Mestre têm desenho próprio e não são reproduzidas pela fonte isolada."
      },
      {name: "Inter", sample: "A organização acompanha a função de cada livro.", family: "Inter", weight: 400, role: "Informação técnica, regras, legendas e interface."},
      {name: "PT Mono", sample: "ARQ-VS / ÍNDICE / REGISTRO", family: "PT Mono", weight: 400, role: "Códigos, índices e informações de arquivo."}
    ],
    language: [
      {
        title: "Fios com origem e destino",
        copy: "Uma linha contínua sugere uma relação preservada. A inflexão e a convergência mudam o que o desenho permite ler. Os fios participam da estrutura da composição."
      },
      {
        title: "Livros que pertencem ao mesmo mundo",
        copy: "TdV, Arden e Orbis Ardex têm funções e temperaturas diferentes. O título, a grade e o sistema de sinais mantêm o parentesco enquanto papel, acento e imagem acompanham cada linha editorial."
      },
      {
        title: "A leitura continua na tela",
        copy: "O Tadeon Nexus leva parte desse universo à consulta e ao jogo. A direção Véu & Trama aproxima fios, tinta e planos de navegação, preservando leitura e edição."
      }
    ],
    materials: [
      {image: "/identities/tdv/collection-1.webp", title: "Os livros de Tessitura", caption: "As três capas originais do núcleo da coleção."},
      {image: "/projects/tdv-opening.webp", title: "Abertura", caption: "O título ocupa o centro da página."},
      {image: "/acervo/letras.webp", title: "Urdidura Display", caption: "O desenho das letras de título."},
      {image: "/acervo/instrumentos.webp", title: "Tramas em volume", caption: "A linha dá uma volta sobre si mesma."},
      {image: "/acervo/sinais.webp", title: "Sinais da Malha", caption: "Os sinais que acompanham a leitura e a consulta."},
      {image: "/acervo/gestos.webp", title: "Gestos", caption: "Curvas, desvios e cruzamentos do fio."}
    ]
  },
  {
    slug: "orbit",
    theme: "orbit",
    caseSlug: "orbit",
    name: "Orbit",
    subtitle: "Orbit Midnight",
    intro: "O anel inclinado identifica o Orbit. Nos outros seis ícones, a pista em comum é a pequena interrupção no traço.",
    marks: [
      {image: "/acervo/orbit.webp", title: "Orbit", caption: "O anel interrompe o círculo em diagonal."},
      {image: "/acervo/barra.webp", title: "Na barra de menus", caption: "O espaço entre as linhas identifica cada desenho."}
    ],
    hero: "/acervo/orbit.webp",
    colors: [
      {name: "Midnight", hex: "#0C101B", role: "Fundo principal."},
      {name: "Deep Orbit", hex: "#101826", role: "Painéis."},
      {name: "Azul metálico", hex: "#3D63A6", role: "Sombra dos ícones."},
      {name: "Azul claro", hex: "#A8D1FF", role: "Luz dos ícones."}
    ],
    types: [{name: "Sistema", family: "system-ui", weight: 600, sample: "Hoje, às 9h30", role: "A interface acompanha a fonte do aparelho."}],
    language: [
      {title: "Um corte na linha", copy: "A abertura se desloca de um símbolo para o outro. No Click, fica na lateral do mouse. No Link, separa os elos."},
      {title: "Duas escalas", copy: "Nos ícones grandes, a passagem entre os azuis sugere metal. Em miniatura, basta o traço."},
      {title: "Um conjunto", copy: "As curvas e as pontas arredondadas aproximam símbolos de proporções bem diferentes."}
    ],
    materials: [
      {image: "/provas/deck-atalhos.webp", title: "Atalhos do Deck", caption: "Os blocos coloridos dividem a área de comandos."},
      {image: "/provas/orbit-claro.webp", title: "Aparência clara", caption: "O azul continua indicando a seleção sobre o fundo claro."},
      {image: "/acervo/crivo.webp", title: "A família completa", caption: "Os sete ícones em azul, em uma cor e em miniatura."}
    ]
  },
  {
    slug: "atrio",
    theme: "atrio",
    caseSlug: "atrio",
    name: "ÁTRIO",
    subtitle: "Arquitetura Viva",
    intro: "A letra A é também um arco. Olhando para as duas curvas junto à base, dá para reconhecer um coração de cabeça para baixo.",
    marks: [
      {image: "/provas/at-atrio.svg", title: "Símbolo", caption: "No centro do A, uma estrela de quatro pontas."},
      {image: "/acervo/atrio-tinta.webp", title: "Em uma cor", caption: "Assinatura em berinjela sobre fundo osso."}
    ],
    hero: "/acervo/atrio.webp",
    colors: [
      {name: "Berinjela", hex: "#231425", role: "Fundo."},
      {name: "Osso", hex: "#E6DBCB", role: "Papel e letras."},
      {name: "Clorofila", hex: "#A0BF76", role: "Luz."},
      {name: "Lilás", hex: "#BAA0D1", role: "Filamentos."},
      {name: "Verde profundo", hex: "#183F38", role: "Sombra."},
      {name: "Oxidado", hex: "#80363E", role: "Acentos."}
    ],
    types: [
      {name: "Serifada", family: "Georgia", weight: 400, sample: "Arquitetura Viva", role: "Amostra de leitura para títulos. O nome ÁTRIO tem desenho próprio."},
      {name: "Sistema", family: "system-ui", weight: 400, sample: "Mesa de trabalho", role: "Textos de interface e navegação."}
    ],
    language: [
      {title: "Um coração invertido", copy: "A ponta de cima pertence ao A. As duas curvas junto à base completam o coração de cabeça para baixo."},
      {title: "Estrela", copy: "Quatro pontas marcam o centro do arco e as divisões de página."},
      {title: "Membranas", copy: "Linhas muito próximas desenham uma superfície que parece transparente."}
    ],
    materials: [
      {image: "/acervo/entrada.webp", title: "A entrada do arquivo", caption: "A área de consulta começa logo abaixo da abertura."},
      {image: "/acervo/membranas.webp", title: "Quatro membranas", caption: "A mesma célula nas cores do sistema."},
      {image: "/provas/at-filamento.svg", title: "Confluência", caption: "Linhas que se encontram no caminho."},
      {image: "/provas/at-orbita.svg", title: "Órbita inclinada", caption: "Um arco para envolver o assunto da página."}
    ]
  },
  {
    slug: "delfas-corpore",
    name: "Delfas Corpore",
    subtitle: "Beleza e bem-estar com cuidado e experiência.",
    theme: "delfas",
    caseSlug: "delfas-corpore",
    hero: "/identities/delfas/wordmark.webp",
    intro: "O perfil dourado acompanha o nome da clínica. As aplicações reunidas aqui são estudos para o catálogo, as embalagens e as redes da Delfas.",
    marks: [
      {image: "/identities/delfas/wordmark.webp", title: "O nome preservado", caption: "Desenho das letras no manual, extraído sem redesenho."},
      {
        image: "/identities/delfas/symbol.webp",
        title: "A figura em movimento",
        caption: "A figura preservada participa da direção consolidada. Estrelas e curvas ampliam o repertório sem substituir o símbolo."
      }
    ],
    colors: [
      {name: "Roxo Delfas", hex: "#570159", role: "Presença e reconhecimento."},
      {name: "Ameixa", hex: "#290A31", role: "Fundos profundos e capas."},
      {name: "Noite", hex: "#01001B", role: "Contraste intenso."},
      {name: "Ouro fosco", hex: "#A4752F", role: "Linhas e acabamento."},
      {name: "Champanhe", hex: "#E6C494", role: "Marca e detalhes sobre escuro."},
      {name: "Marfim", hex: "#F7F3ED", role: "Leitura e documentos."},
      {name: "Malva", hex: "#D8C6D8", role: "Apoio editorial."},
      {name: "Grafite", hex: "#332B35", role: "Texto e informação."}
    ],
    types: [
      {name: "Arapey", sample: "Beleza e bem-estar.", family: "Arapey", role: "Títulos e frases institucionais.", weight: 400},
      {name: "Manrope", sample: "O cuidado começa na conversa.", family: "Manrope", role: "Texto, informação e interface.", weight: 400}
    ],
    language: [
      {
        title: "Presença e cuidado",
        copy: "A apresentação põe Fátima e seu atendimento em evidência. A identidade acompanha a experiência com informação clara e uma expressão próxima."
      },
      {
        title: "Profundidade e luz",
        copy: "Roxo e ameixa dão presença. A estrela alongada e o glitter fino se concentram nas áreas de expressão; o marfim abre espaço para ler."
      },
      {
        title: "Nome, figura e letras",
        copy: "A figura e o desenho do nome foram preservados. Arapey e Manrope têm funções próprias nas novas peças, sem substituir a assinatura gráfica."
      }
    ],
    materials: [
      {image: "/provas/df-capa.webp", title: "Catálogo", caption: "O gesto das mãos em dourado sobre ameixa."},
      {image: "/provas/df-facial.webp", title: "Cuidados faciais", caption: "Os pequenos símbolos ajudam a consultar o catálogo."},
      {image: "/provas/df-massagem.webp", title: "Massagens", caption: "Um estudo de publicação para a clínica."},
      {image: "/provas/df-etiqueta.webp", title: "Etiqueta", caption: "A assinatura em formato circular."},
      {image: "/provas/df-faixa.webp", title: "Faixa digital", caption: "Um recorte das ondas em duas cores."},
      {image: "/provas/df-manifesto.webp", title: "Capa de apresentação", caption: "O filete dourado acompanha o nome."}
    ]
  },
  {
    caseSlug: "acolher-comissao",
    slug: "comissao",
    name: "Comissão Grão de Mostarda",
    subtitle: "Projeto social · Participação voluntária",
    theme: "comissao",
    hero: "/acervo/comissao.webp",
    intro: "A Comissão organiza ações da Pastoral. O broto de mostarda identifica os materiais que os alunos usam para preparar esses encontros.",
    marks: [{image: "/acervo/comissao.webp", title: "Comissão Grão de Mostarda", caption: "O broto no centro do selo da Comissão."}],
    colors: [
      {name: "Mostarda", hex: "#D4A23A", role: "Títulos e destaques."},
      {name: "Creme", hex: "#EFE9DB", role: "Documentos e apresentações."},
      {name: "Sálvia", hex: "#A3B18A", role: "Elementos botânicos e formação."},
      {name: "Marrom", hex: "#6B4C3B", role: "Leitura e contraste."}
    ],
    types: [{name: "Raleway", sample: "Formação, organização e continuidade.", family: "Raleway", role: "Textos, subtítulos e informações.", weight: 400}],
    language: [
      {
        title: "A semente e o crescimento",
        copy: "Sementinhas, Botões, Ramos e Frutos dão nomes às etapas da formação. Elementos botânicos acompanham esse percurso nos materiais."
      },
      {
        title: "Uma voz da Comissão",
        copy: "A Tan Nimbus marca títulos curtos nas aplicações. A Raleway organiza a informação e evita que a expressão decorativa ocupe toda a leitura."
      },
      {title: "A relação com o Acolher", copy: "No material de formação, o selo da Comissão vem primeiro. No convite para o encontro, o destaque é do Acolher."}
    ],
    materials: [
      {image: "/identities/acolher/comissao-slide-1.webp", title: "Apresentação institucional", caption: "Abertura de uma apresentação da Comissão."},
      {image: "/acervo/comissao.webp", title: "Comissão Grão de Mostarda", caption: "O broto no centro do selo da Comissão."}
    ]
  },
  {
    caseSlug: "acolher-comissao",
    slug: "acolher",
    name: "Projeto Acolher",
    subtitle: "Projeto social · Participação voluntária",
    theme: "acolher",
    hero: "/acervo/acolher.webp",
    intro: "Duas mãos envolvem o coração do Acolher. A ilustração aparece na apresentação que preparei como voluntário para a equipe do encontro.",
    marks: [{image: "/acervo/acolher.webp", title: "Projeto Acolher", caption: "As mãos acompanham a curva do coração."}],
    colors: [
      {name: "Azul claro", hex: "#89CBF0", role: "Fundos leves e detalhes."},
      {name: "Coral", hex: "#FD796D", role: "Faixas e chamadas."},
      {name: "Vermelho", hex: "#EF3220", role: "Coração e pontos de atenção."},
      {name: "Azul escuro", hex: "#2A3683", role: "Títulos e informação."}
    ],
    types: [
      {name: "Leckerli One", sample: "Acolher é estar junto.", family: "Leckerli One", role: "Chamadas breves e afetivas.", weight: 400},
      {name: "Raleway", sample: "Orientação clara para quem cuida.", family: "Raleway", role: "Regras, horários e informação.", weight: 400}
    ],
    language: [
      {
        title: "O desenho da capa",
        copy: "As mãos e o coração voltam como ilustrações nas páginas internas. Os horários e as instruções ficam em blocos de texto separados."
      },
      {title: "Uma voz própria", copy: "A Leckerli One fica nos títulos e a Marykate nas notas curtas. Para horários e instruções, usamos a Raleway."},
      {
        title: "Do convite à orientação",
        copy: "A apresentação acompanha a conversa da reunião. Para consultar as tarefas de cada equipe depois, os voluntários têm um guia."
      }
    ],
    materials: [
      {image: "/identities/acolher/acolher-slide-1.webp", title: "Reunião de voluntários", caption: "Capa da reunião de voluntários do Acolher."},
      {image: "/identities/acolher/acolher-slide-3.webp", title: "A apresentação do projeto", caption: "Página de introdução ao encontro."},
      {image: "/identities/acolher/acolher-slide-4.webp", title: "Orientações da reunião", caption: "Orientações para quem vai receber as crianças."}
    ]
  }
];

export const identityEssences: Record<string,{title:string;copy:string;traits:string[];word:string;note:string}> = {
  'glifo': {
    title: "Glifo, com L. Grifo, com R.",
    copy: "O encontro das duas palavras levou o grifo à assinatura. No bestiário, dá para observar as penas e as garras que o emblema resume em poucos traços.",
    traits: ["Asa", "Bico", "Cauda"],
    word: "Glifo",
    note: "A curva de uma pena reaparece nas letras."
  },
  'christiano-tadeu': {
    title: "A conversa começa pela operação.",
    copy: "A primeira pergunta é sobre a carga e o trajeto. A resposta orienta quais famílias de caminhões vale a pena comparar.",
    traits: ["Direta", "Técnica", "Próxima"],
    word: "Operação",
    note: "O caminhão certo para sua operação."
  },
  'tdv': {
    title: "Três fios no mesmo disco.",
    copy: "O vermelho indica Medo. O verde, Tempo. O amarelo, Conhecimento. Cada um faz uma curva diferente para que se possa seguir o percurso mesmo em uma impressão sem cor.",
    traits: ["Medo", "Tempo", "Conhecimento"],
    word: "Arden",
    note: "Um dos cenários de Tessitura do Vazio."
  },
  'delfas-corpore': {
    title: "Uma estrela entre as curvas.",
    copy: "O brilho da capa reaparece nas margens do catálogo. O centro da página fica livre para as informações de cada tratamento.",
    traits: ["Elegante", "Próxima", "Experiente"],
    word: "Presença",
    note: "Cuidado e experiência."
  },
  'comissao': {
    title: "O broto dentro do selo.",
    copy: "Do grão de mostarda saem duas folhas. Ao redor delas, a faixa circular reserva espaço para o nome inteiro da Comissão.",
    traits: ["Grão", "Broto", "Folha"],
    word: "Mostarda",
    note: "O nome da Comissão."
  },
  'acolher': {
    title: "Duas mãos e um coração.",
    copy: "O azul das mãos reaparece nos títulos. O coral do coração volta nas faixas que separam os assuntos da reunião.",
    traits: ["Mãos", "Coração", "Sorriso"],
    word: "Acolher",
    note: "Um encontro preparado por voluntários."
  },
  'orbit': {
    title: "Abertos por um detalhe.",
    copy: "Um pequeno intervalo interrompe o contorno dos sete ícones. No mouse do Click, ele aparece na lateral. No Link, entre os elos.",
    traits: ["Anel", "Abertura", "Curva"],
    word: "Hoje",
    note: "O calendário ao lado das tarefas."
  },
  'atrio': {
    title: "A letra, o arco e o coração.",
    copy: "Uma mesma linha desenha a entrada do arquivo e o contorno de um coração invertido. A estrela aparece no espaço entre as curvas.",
    traits: ["Abertura", "Coração", "Estrela"],
    word: "Átrio",
    note: "Uma passagem entre documentos."
  }
};
