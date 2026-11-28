// Conteúdo inicial do portal (usado pelo seed) e fallback de LEITURA quando a API falha.
// Nunca é usado para simular cadastro, edição ou exclusão.

const img = (texto, cor = "1D4E6B") =>
  `https://placehold.co/800x450/${cor}/FFFFFF?text=${encodeURIComponent(texto)}`;

const AVISO =
  "\n\n[Conteúdo demonstrativo produzido para o portal educacional; não se trata de notícia de um fato recente.]";
const AUTOR = "Equipe do Portal (demonstrativo)";

const n = (id, categoria, titulo, linhaFina, data, corpo, cor) => ({
  id,
  imagem: img(titulo.slice(0, 28), cor),
  categoria,
  titulo,
  linhaFina,
  autor: AUTOR,
  data,
  corpoTexto: corpo + AVISO,
});

export const noticias = [
  n(
    1,
    "Pré-História",
    "A Revolução Neolítica e o nascimento da agricultura",
    "Entenda como o cultivo de plantas mudou a forma de viver dos grupos humanos.",
    "2026-01-10",
    "Há cerca de 10 mil anos, grupos humanos no Oriente Médio começaram a cultivar plantas e domesticar animais. Esse processo, chamado de Revolução Neolítica, permitiu produzir alimento em maior quantidade.\n\nCom a agricultura, muitos grupos deixaram de ser nômades e formaram aldeias. Surgiram a propriedade da terra, a divisão do trabalho e, mais tarde, as primeiras cidades.",
  ),
  n(
    2,
    "Antiguidade",
    "Egito Antigo: o rio Nilo e a organização de uma civilização",
    "As cheias do Nilo moldaram a economia, a religião e o poder dos faraós.",
    "2026-01-17",
    "A civilização egípcia se desenvolveu às margens do rio Nilo, cujas cheias anuais deixavam o solo fértil. O calendário, a agricultura e a administração giravam em torno desse ciclo.\n\nO faraó era visto como figura religiosa e política. A escrita hieroglífica e a construção de templos e pirâmides mostram a força da organização estatal.",
  ),
  n(
    3,
    "Antiguidade",
    "Democracia ateniense: o que era e quem participava",
    "A experiência de Atenas inspirou debates sobre participação política até hoje.",
    "2026-01-24",
    "Na Atenas do século V a.C., os cidadãos votavam diretamente nas decisões da cidade em assembleias. Era uma democracia direta, diferente das democracias representativas atuais.\n\nPorém, a cidadania era restrita: mulheres, estrangeiros e escravizados não participavam. Estudar esse limite ajuda a compreender como o conceito de cidadania foi ampliado ao longo do tempo.",
  ),
  n(
    4,
    "Antiguidade",
    "Roma: da República ao Império",
    "Como uma cidade da península Itálica passou a dominar o Mediterrâneo.",
    "2026-01-31",
    "Roma foi governada por reis, depois tornou-se República e, a partir de Otávio Augusto, Império. A expansão militar trouxe riqueza, mas também conflitos sociais.\n\nO legado romano inclui o direito, o latim (base do português), estradas e aquedutos. A divisão do Império e a queda de Roma do Ocidente, em 476, costumam marcar o fim da Antiguidade.",
  ),
  n(
    5,
    "Idade Média",
    "Feudalismo: terra, trabalho e obrigações",
    "A sociedade medieval europeia era organizada em torno dos feudos.",
    "2026-02-07",
    "Na Europa medieval, a terra era a principal fonte de riqueza. Senhores feudais concediam proteção e o direito de uso da terra, e os servos trabalhavam e pagavam obrigações.\n\nA Igreja Católica tinha grande influência na vida social, cultural e política, sendo responsável por escolas e mosteiros que preservaram muitos textos antigos.",
  ),
  n(
    6,
    "Idade Moderna",
    "Renascimento: novas formas de olhar o mundo",
    "Arte, ciência e humanismo transformaram a cultura europeia a partir do século XIV.",
    "2026-02-14",
    "O Renascimento surgiu em cidades italianas como Florença e valorizou o ser humano, a razão e a observação da natureza. Artistas e cientistas estudaram a cultura greco-romana.\n\nA invenção da prensa de tipos móveis por Gutenberg, por volta de 1450, ajudou a difundir ideias e ampliou o acesso aos livros.",
  ),
  n(
    7,
    "Idade Moderna",
    "Grandes Navegações e o encontro entre continentes",
    "A expansão marítima europeia mudou o mapa do mundo e trouxe consequências duradouras.",
    "2026-02-21",
    "A partir do século XV, Portugal e Espanha lideraram viagens marítimas em busca de rotas comerciais e novos territórios. Em 1500, a frota de Pedro Álvares Cabral chegou ao território que hoje é o Brasil.\n\nO contato entre povos trouxe trocas culturais e comerciais, mas também violência, escravização e a destruição de sociedades indígenas e africanas.",
  ),
  n(
    8,
    "Idade Moderna",
    "Povos indígenas no Brasil antes e depois de 1500",
    "Milhões de pessoas já viviam no território brasileiro antes da chegada dos europeus.",
    "2026-02-28",
    "Antes de 1500, o território brasileiro era habitado por centenas de povos com línguas, culturas e formas de organização diferentes.\n\nCom a colonização, esses povos sofreram guerras, doenças e escravização. Hoje, os povos indígenas seguem presentes e têm direitos reconhecidos pela Constituição de 1988.",
  ),
  n(
    9,
    "Idade Contemporânea",
    "Revolução Industrial: máquinas, fábricas e cidades",
    "A produção mecanizada começou na Inglaterra no século XVIII e mudou o trabalho.",
    "2026-03-07",
    "A Revolução Industrial iniciou na Inglaterra com a máquina a vapor e a indústria têxtil. A produção passou das oficinas artesanais para as fábricas.\n\nAs cidades cresceram rapidamente e surgiram novas classes sociais, a burguesia industrial e o operariado. As condições de trabalho precárias deram origem a lutas por direitos trabalhistas.",
  ),
  n(
    10,
    "Idade Contemporânea",
    "Revolução Francesa e a ideia de direitos",
    "Liberdade, igualdade e fraternidade: o lema que marcou 1789.",
    "2026-03-14",
    "Em 1789, a França vivia crise econômica e forte desigualdade entre os estamentos. A Revolução derrubou o absolutismo e proclamou a Declaração dos Direitos do Homem e do Cidadão.\n\nO período também teve conflitos e violência, como o Terror. Mesmo assim, os princípios revolucionários influenciaram movimentos políticos em várias partes do mundo.",
  ),
  n(
    11,
    "Brasil",
    "Independência do Brasil: 1822 e seus significados",
    "O processo envolveu decisões políticas, conflitos regionais e disputas de interesses.",
    "2026-03-21",
    "Em 7 de setembro de 1822, Dom Pedro I declarou a independência do Brasil em relação a Portugal. Esse marco é o mais lembrado, mas o processo envolveu guerras em várias províncias, como na Bahia.\n\nA independência manteve a monarquia e a escravidão, o que mostra que mudanças políticas nem sempre significam mudanças sociais.",
  ),
  n(
    12,
    "Brasil",
    "A abolição da escravidão e seus desafios",
    "A Lei Áurea, de 1888, encerrou a escravidão, mas deixou desigualdades profundas.",
    "2026-03-28",
    "O Brasil foi o último país das Américas a abolir a escravidão. A Lei Áurea, assinada em 13 de maio de 1888, foi resultado de décadas de resistência da população negra, de quilombos, de movimentos abolicionistas e de pressões políticas.\n\nSem políticas de inclusão, a população recém-liberta enfrentou exclusão no trabalho, na educação e na moradia, e esses efeitos ainda são debatidos hoje.",
  ),
  n(
    13,
    "Brasil",
    "Era Vargas: trabalho, indústria e Estado",
    "O governo de Getúlio Vargas (1930–1945) transformou as relações de trabalho no país.",
    "2026-04-04",
    "Entre 1930 e 1945, Getúlio Vargas governou o Brasil com forte centralização do poder. Nesse período foram criadas a Consolidação das Leis do Trabalho (CLT), em 1943, e o salário mínimo, em 1940.\n\nO governo também incentivou a industrialização, com a criação da Companhia Siderúrgica Nacional. O Estado Novo (1937–1945), porém, foi marcado por censura e repressão.",
  ),
  n(
    14,
    "Brasil",
    "Ditadura militar e redemocratização",
    "De 1964 a 1985, o Brasil viveu um regime autoritário; a Constituição de 1988 reabriu o caminho democrático.",
    "2026-04-11",
    "Em 1964, um golpe militar levou ao regime que durou até 1985, com censura, perseguição política e restrição de direitos. O Ato Institucional nº 5, de 1968, aprofundou a repressão.\n\nA campanha pelas Diretas Já e a mobilização social levaram ao fim do regime. A Constituição de 1988 ampliou direitos e é a base da democracia atual.",
  ),
  n(
    15,
    "Século XX",
    "Primeira e Segunda Guerras Mundiais: causas e consequências",
    "Os dois conflitos mudaram fronteiras, economias e a ordem internacional.",
    "2026-04-18",
    "A Primeira Guerra (1914–1918) envolveu alianças, rivalidades imperialistas e nacionalismo. A Segunda (1939–1945) teve entre suas causas o crescimento de regimes totalitários e o descumprimento de acordos.\n\nA Segunda Guerra teve como um de seus capítulos mais graves o Holocausto. Após o conflito, foi criada a ONU, em 1945, com o objetivo de promover a paz.",
  ),
  n(
    16,
    "Século XX",
    "Guerra Fria: a disputa entre EUA e URSS",
    "Sem confronto direto, as duas potências disputaram influência no mundo todo.",
    "2026-04-25",
    "Entre 1947 e 1991, Estados Unidos (capitalismo) e União Soviética (socialismo) disputaram poder político, econômico e militar, sem entrar em guerra direta entre si.\n\nA disputa apareceu na corrida espacial, na corrida armamentista e em conflitos regionais. A queda do Muro de Berlim, em 1989, e o fim da URSS, em 1991, encerraram o período.",
    "2A6F4E",
  ),
];

export const carreiras = [
  {
    numero: 1,
    titulo: "Historiador(a)",
    descricao:
      "Pesquisa o passado a partir de documentos, relatos e outras fontes, produzindo conhecimento sobre as sociedades.",
    ondeAtua: "Universidades, institutos de pesquisa, arquivos e editoras.",
  },
  {
    numero: 2,
    titulo: "Professor(a) de História",
    descricao:
      "Ensina História na educação básica e no ensino superior, desenvolvendo o pensamento crítico dos estudantes.",
    ondeAtua: "Escolas, cursos, universidades e plataformas educacionais.",
  },
  {
    numero: 3,
    titulo: "Arquivista",
    descricao:
      "Organiza, conserva e disponibiliza documentos de valor histórico e administrativo.",
    ondeAtua:
      "Arquivos públicos, empresas, bibliotecas e instituições de pesquisa.",
  },
  {
    numero: 4,
    titulo: "Museólogo(a) e curador(a)",
    descricao:
      "Cuida de acervos e planeja exposições que comunicam o patrimônio cultural ao público.",
    ondeAtua: "Museus, centros culturais e instituições de memória.",
  },
  {
    numero: 5,
    titulo: "Pesquisador(a) de memória empresarial",
    descricao:
      "Registra e organiza a trajetória de empresas e indústrias, preservando a memória institucional.",
    ondeAtua: "Empresas, fundações e centros de documentação industriais.",
  },
  {
    numero: 6,
    titulo: "Consultor(a) de patrimônio histórico",
    descricao:
      "Analisa e orienta a preservação de edifícios, paisagens e bens culturais.",
    ondeAtua:
      "Órgãos públicos de patrimônio, escritórios de arquitetura e ONGs.",
  },
];

export const cursosTecnicos = [
  {
    numero: 1,
    nome: "Mecatrônica e Automação",
    descricao:
      "A História das revoluções industriais explica como máquinas e automação transformaram o trabalho, da máquina a vapor aos robôs de hoje.",
  },
  {
    numero: 2,
    nome: "Desenvolvimento de Sistemas",
    descricao:
      "A história da computação, dos primeiros cálculos à internet, mostra como a tecnologia se relaciona com guerras, economia e sociedade.",
  },
  {
    numero: 3,
    nome: "Eletrotécnica",
    descricao:
      "A eletrificação das cidades no século XIX e XX mudou a rotina das pessoas e impulsionou a Segunda Revolução Industrial.",
  },
  {
    numero: 4,
    nome: "Mecânica e Usinagem",
    descricao:
      "Do artesanato medieval à produção em série, a história da mecânica mostra a evolução das técnicas e das relações de trabalho.",
  },
  {
    numero: 5,
    nome: "Logística",
    descricao:
      "As rotas comerciais, das Grandes Navegações às ferrovias, ajudam a entender como mercadorias e povos se conectaram no mundo.",
  },
  {
    numero: 6,
    nome: "Segurança do Trabalho",
    descricao:
      "As lutas operárias por direitos e as leis trabalhistas, como a CLT, são a base histórica das normas de segurança atuais.",
  },
];

const d = (tipo, itens) =>
  itens.map(([nome, descricao], i) => ({
    tipo,
    numero: i + 1,
    nome,
    descricao,
  }));

export const dicas = [
  ...d("COMO_ESTUDAR", [
    [
      "Monte uma linha do tempo",
      "Organize os fatos em ordem cronológica e destaque causas e consequências.",
    ],
    [
      "Faça resumos com suas palavras",
      "Explicar um tema com suas próprias palavras ajuda a fixar o conteúdo.",
    ],
    [
      "Relacione passado e presente",
      "Pergunte como aquele acontecimento ainda influencia o mundo atual.",
    ],
    [
      "Revise em intervalos",
      "Revisar o conteúdo após 1 dia, 1 semana e 1 mês melhora a memorização.",
    ],
  ]),
  ...d("APRENDIZAGEM", [
    [
      "Estude com mapas e imagens",
      "Mapas, gráficos e fotografias históricas ajudam a visualizar contextos.",
    ],
    [
      "Compare fontes diferentes",
      "Leia textos de autores distintos e perceba pontos de vista diferentes.",
    ],
    [
      "Estude em grupo",
      "Debater com colegas ajuda a esclarecer dúvidas e a ver novos ângulos.",
    ],
    [
      "Use vídeos e documentários",
      "Recursos audiovisuais complementam a leitura e ajudam na compreensão.",
    ],
  ]),
  ...d("VESTIBULARES", [
    [
      "Resolva provas anteriores",
      "Treinar com questões do Enem e de vestibulares mostra o estilo cobrado.",
    ],
    [
      "Leia o enunciado com atenção",
      "Muitas questões trazem um texto-base: identifique a fonte, o contexto e o tema.",
    ],
    [
      "Foque em temas recorrentes",
      "Brasil República, Era Vargas, ditadura militar e Guerras Mundiais aparecem com frequência.",
    ],
    [
      "Treine a redação",
      "Argumentos históricos bem aplicados fortalecem a redação e a interpretação.",
    ],
  ]),
];

export const estagio = [
  {
    numero: 1,
    titulo: "O que é o estágio",
    descricao:
      "Atividade supervisionada que integra a formação do estudante, regida por contrato e pela Lei do Estágio (Lei nº 11.788/2008).",
  },
  {
    numero: 2,
    titulo: "Quem pode estagiar",
    descricao:
      "Estudantes matriculados e com frequência regular. Verifique com a coordenação do curso os requisitos de cada área.",
  },
  {
    numero: 3,
    titulo: "Como se preparar",
    descricao:
      "Monte um currículo simples, organize seus projetos escolares e treine a apresentação das suas habilidades.",
  },
  {
    numero: 4,
    titulo: "Onde buscar oportunidades",
    descricao:
      "Procure a coordenação do SENAI Valinhos, empresas parceiras da região e plataformas de vagas. Confirme as oportunidades vigentes com a unidade.",
  },
  {
    numero: 5,
    titulo: "Direitos e deveres",
    descricao:
      "O estágio tem jornada limitada, seguro contra acidentes e supervisão. Leia o termo de compromisso antes de assinar.",
  },
];

export const videos = [
  {
    url: "https://www.youtube.com/embed/videoseries?list=PL3901AD7080B14AD6&index=0",
    categoria: "Pré-História",
    titulo: "A Revolução Agrícola",
    descricao:
      "Introdução à origem da agricultura e às primeiras sociedades (em inglês, com legendas disponíveis).",
    fonte: "Canal CrashCourse (YouTube) — licença Creative Commons",
  },
  {
    url: "https://www.youtube.com/embed/videoseries?list=PL3901AD7080B14AD6&index=1",
    categoria: "Antiguidade",
    titulo: "Civilização do Vale do Indo",
    descricao: "Panorama de uma das primeiras civilizações urbanas do mundo.",
    fonte: "Canal CrashCourse (YouTube) — licença Creative Commons",
  },
  {
    url: "https://www.youtube.com/embed/videoseries?list=PL3901AD7080B14AD6&index=2",
    categoria: "Antiguidade",
    titulo: "Mesopotâmia",
    descricao: "A história das cidades-Estado entre os rios Tigre e Eufrates.",
    fonte: "Canal CrashCourse (YouTube) — licença Creative Commons",
  },
];

// Substitua nomes, cargos e fotos pelos dados reais da equipe (com autorização).
export const integrantes = [
  {
    urlFoto: "https://placehold.co/300x300/1D4E6B/FFFFFF?text=1",
    nome: "Integrante 1",
    cargo: "Desenvolvimento",
    descricaoCargo: "Responsável pela programação do portal e da API.",
  },
  {
    urlFoto: "https://placehold.co/300x300/E0A030/1F2430?text=2",
    nome: "Integrante 2",
    cargo: "Design",
    descricaoCargo: "Responsável pela identidade visual e pelas telas.",
  },
  {
    urlFoto: "https://placehold.co/300x300/2A6F4E/FFFFFF?text=3",
    nome: "Integrante 3",
    cargo: "Conteúdo",
    descricaoCargo:
      "Responsável pela pesquisa e redação dos conteúdos de História.",
  },
];
