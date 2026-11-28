import "dotenv/config";
import pkg from "@prisma/client";
import {
  carreiras,
  cursosTecnicos,
  dicas,
  estagio,
  integrantes,
  noticias,
  videos,
} from "../src/data/dadosExemplo.js";

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

// O gabarito fica somente aqui e no banco; a primeira alternativa listada com "*" é a correta.
const questoes = [
  [
    "Qual revolução permitiu que grupos humanos passassem a produzir alimentos e a formar aldeias?",
    "A Revolução Neolítica introduziu a agricultura e a domesticação de animais, levando ao sedentarismo.",
    [
      "*Revolução Neolítica",
      "Revolução Industrial",
      "Revolução Francesa",
      "Revolução Russa",
    ],
  ],
  [
    "Qual rio foi fundamental para a organização da civilização egípcia?",
    "As cheias do Nilo fertilizavam o solo e estruturaram a economia e o calendário egípcios.",
    ["*Nilo", "Tigre", "Amazonas", "Danúbio"],
  ],
  [
    "Na democracia ateniense, quem podia votar nas assembleias?",
    "A cidadania ateniense era restrita a homens adultos livres nascidos em Atenas.",
    [
      "*Homens adultos livres nascidos em Atenas",
      "Todos os habitantes da cidade",
      "Apenas os sacerdotes",
      "Mulheres e estrangeiros",
    ],
  ],
  [
    "Em que ano ocorreu a queda do Império Romano do Ocidente, marco do fim da Antiguidade?",
    "Em 476 d.C., o último imperador romano do Ocidente foi deposto.",
    ["*476", "1453", "1492", "1789"],
  ],
  [
    "Qual característica marcou a organização social do feudalismo?",
    "No feudalismo, a terra era a base da riqueza e os servos prestavam obrigações aos senhores.",
    [
      "*Relações de servidão e posse da terra",
      "Trabalho assalariado em fábricas",
      "Comércio marítimo global",
      "Democracia direta",
    ],
  ],
  [
    "Qual invenção ajudou a difundir ideias renascentistas a partir de 1450?",
    "A prensa de tipos móveis de Gutenberg facilitou a impressão de livros.",
    [
      "*Prensa de tipos móveis",
      "Máquina a vapor",
      "Telégrafo",
      "Lâmpada elétrica",
    ],
  ],
  [
    "Em que ano a frota de Cabral chegou ao território que hoje é o Brasil?",
    "A chegada dos portugueses ao litoral da atual Bahia ocorreu em 1500.",
    ["*1500", "1492", "1822", "1888"],
  ],
  [
    "Em que país começou a Revolução Industrial?",
    "A Inglaterra reunia capital, carvão, mão de obra e mercado, e foi pioneira na industrialização.",
    ["*Inglaterra", "Brasil", "Japão", "Rússia"],
  ],
  [
    "Qual foi o lema da Revolução Francesa de 1789?",
    "Liberdade, igualdade e fraternidade resumem os ideais revolucionários.",
    [
      "*Liberdade, igualdade e fraternidade",
      "Ordem e progresso",
      "Paz e terra",
      "Deus, pátria e família",
    ],
  ],
  [
    "Em que data foi assinada a Lei Áurea?",
    "A Lei Áurea foi assinada em 13 de maio de 1888 e abolia a escravidão no Brasil.",
    [
      "*13 de maio de 1888",
      "7 de setembro de 1822",
      "15 de novembro de 1889",
      "5 de outubro de 1988",
    ],
  ],
  [
    "Qual lei, criada em 1943, reuniu as normas trabalhistas durante a Era Vargas?",
    "A CLT consolidou direitos como jornada de trabalho, férias e carteira de trabalho.",
    [
      "*Consolidação das Leis do Trabalho (CLT)",
      "Lei do Ventre Livre",
      "Ato Institucional nº 5",
      "Lei de Terras",
    ],
  ],
  [
    "Qual campanha popular defendeu eleições presidenciais diretas no Brasil na década de 1980?",
    "As Diretas Já mobilizaram milhões de pessoas e contribuíram para o fim da ditadura militar.",
    [
      "*Diretas Já",
      "Cara-pintadas",
      "Revolta da Vacina",
      "Inconfidência Mineira",
    ],
  ],
  [
    "Qual evento de 1989 simbolizou o fim da Guerra Fria na Europa?",
    "A queda do Muro de Berlim marcou o início do fim da divisão entre Ocidente e bloco soviético.",
    [
      "*Queda do Muro de Berlim",
      "Crise de 1929",
      "Revolução Cubana",
      "Guerra do Vietnã",
    ],
  ],
];

async function main() {
  await prisma.alternativa.deleteMany();
  await prisma.questao.deleteMany();
  await prisma.noticia.deleteMany();
  await prisma.carreira.deleteMany();
  await prisma.cursoTecnico.deleteMany();
  await prisma.dica.deleteMany();
  await prisma.estagio.deleteMany();
  await prisma.video.deleteMany();
  await prisma.integrante.deleteMany();

  await prisma.noticia.createMany({
    data: noticias.map(({ id: _id, data, ...resto }) => ({
      ...resto,
      data: new Date(data),
    })),
  });
  await prisma.carreira.createMany({ data: carreiras });
  await prisma.cursoTecnico.createMany({ data: cursosTecnicos });
  await prisma.dica.createMany({ data: dicas });
  await prisma.estagio.createMany({ data: estagio });
  await prisma.video.createMany({ data: videos });
  await prisma.integrante.createMany({ data: integrantes });

  for (const [i, [enunciado, explicacao, original]] of questoes.entries()) {
    // Rotaciona as alternativas para que a correta não fique sempre na mesma posição.
    const k = i % original.length;
    const alts = [...original.slice(k), ...original.slice(0, k)];
    await prisma.questao.create({
      data: {
        enunciado,
        explicacao,
        alternativas: {
          create: alts.map((t) => ({
            texto: t.replace(/^\*/, ""),
            correta: t.startsWith("*"),
          })),
        },
      },
    });
  }
  console.log("Seed concluído.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
