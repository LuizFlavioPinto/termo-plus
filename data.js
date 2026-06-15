// Banco de palavras do Termo+ Temático.
// Cada tema possui pelo menos 5 palavras para cada tamanho entre 4 e 8 letras.
// Para manter o projeto simples, todos os dados continuam neste arquivo JavaScript.

const WORD_BANK = {
  esportes: {
    name: "Esportes",
    description: "Modalidades, objetos e termos comuns do esporte.",
    wordsByLength: {
      4: ["BOLA", "NADO", "TACO", "LUTA", "RING"],
      5: ["TENIS", "CLUBE", "CAMPO", "PISTA", "SALTO"],
      6: ["QUADRA", "CORRER", "ATLETA", "BOXEAR", "FUTSAL"],
      7: ["ARBITRO", "CORRIDA", "TORCIDA", "ESGRIMA", "NATACAO"],
      8: ["BASQUETE", "HANDEBOL", "ESPORTES", "CORREDOR", "GINASTAS"],
    }
  },
  futebol: {
    name: "Futebol",
    description: "Termos relacionados ao futebol e às partidas.",
    wordsByLength: {
      4: ["ZAGA", "MEIA", "AREA", "LIGA", "COPA"],
      5: ["LANCE", "CHUTE", "PASSE", "FALTA", "TRAVE"],
      6: ["FUTSAL", "DRIBLE", "PLACAR", "CAMISA", "ESCUDO"],
      7: ["PENALTI", "GOLEIRO", "TECNICO", "GANDULA", "RESERVA"],
      8: ["LATERAIS", "ZAGUEIRO", "VOLANTES", "TORCEDOR", "COBRANCA"],
    }
  },
  times: {
    name: "Times brasileiros",
    description: "Clubes e nomes ligados ao futebol brasileiro.",
    wordsByLength: {
      4: ["REMO", "AVAI", "GAMA", "VILA", "MOTO"],
      5: ["BAHIA", "VASCO", "CEARA", "GOIAS", "ICASA"],
      6: ["SANTOS", "GREMIO", "PARANA", "ITUANO", "BRASIL"],
      7: ["VITORIA", "NAUTICO", "GUARANI", "AMERICA", "SAMPAIO"],
      8: ["FLAMENGO", "CRUZEIRO", "BOTAFOGO", "CORITIBA", "OPERARIO"],
    }
  },
  paysandu: {
    name: "Paysandu",
    description: "Palavras relacionadas ao Paysandu e ao futebol paraense.",
    wordsByLength: {
      4: ["LOBO", "PAPA", "AZUL", "YAGO", "BIEL"],
      5: ["PAPAO", "CLUBE", "CAMPO", "LANCE", "CHUTE"],
      6: ["CURUZU", "BICOLA", "CAMISA", "PLACAR", "TORCER"],
      7: ["BICOLOR", "TORCIDA", "ARBITRO", "JOGADOR", "GOLEIRO"],
      8: ["PAYSANDU", "PARAENSE", "NORTISTA", "RESERVAS", "VOLANTES"],
    }
  },
  tecnologia: {
    name: "Tecnologia",
    description: "Termos de informática, internet e computação.",
    wordsByLength: {
      4: ["REDE", "CHIP", "WIFI", "HTML", "BYTE"],
      5: ["LOGIN", "MOUSE", "DADOS", "CLOUD", "SENHA"],
      6: ["CODIGO", "SCRIPT", "ROTEAR", "PACOTE", "BITMAP"],
      7: ["SISTEMA", "BACKEND", "USUARIO", "TECLADO", "MEMORIA"],
      8: ["SERVIDOR", "HARDWARE", "SOFTWARE", "INTERNET", "FRONTEND"],
    }
  },
  programacao: {
    name: "Programação",
    description: "Conceitos e palavras comuns no desenvolvimento de software.",
    wordsByLength: {
      4: ["LOOP", "JAVA", "NODE", "BYTE", "TEST"],
      5: ["ARRAY", "VETOR", "PILHA", "ERROS", "DEBUG"],
      6: ["FUNCAO", "CODIGO", "OBJETO", "CLASSE", "METODO"],
      7: ["HERANCA", "RETORNO", "PUBLICO", "PRIVADO", "MODULAR"],
      8: ["VARIAVEL", "RECURSAO", "CONDICAO", "COMPILAR", "PROGRAMA"],
    }
  },
  internet: {
    name: "Internet e redes",
    description: "Palavras sobre navegação, conexão e redes.",
    wordsByLength: {
      4: ["WIFI", "LINK", "ROTA", "HOST", "SITE"],
      5: ["HTTPS", "EMAIL", "MODEM", "CABOS", "PORTA"],
      6: ["ROUTER", "SWITCH", "PACOTE", "SUBNET", "COOKIE"],
      7: ["DOMINIO", "CAMADAS", "CLIENTE", "SERVICO", "NAVEGAR"],
      8: ["FIREWALL", "INTERNET", "ENDERECO", "DOWNLOAD", "ETHERNET"],
    }
  },
  animais: {
    name: "Animais",
    description: "Animais domésticos, selvagens e conhecidos.",
    wordsByLength: {
      4: ["GATO", "PATO", "LOBO", "SAPO", "URSO"],
      5: ["TIGRE", "COBRA", "PORCO", "BURRO", "PEIXE"],
      6: ["CAVALO", "MACACO", "RAPOSA", "TUCANO", "BALEIA"],
      7: ["GAIVOTA", "LAGARTO", "PANTERA", "FORMIGA", "COELHOS"],
      8: ["ELEFANTE", "CACHORRO", "GOLFINHO", "PAPAGAIO", "CAPIVARA"],
    }
  },
  comidas: {
    name: "Comidas",
    description: "Alimentos, pratos e itens comuns da culinária.",
    wordsByLength: {
      4: ["BOLO", "SOPA", "CAFE", "TACO", "NORI"],
      5: ["PIZZA", "CARNE", "PEIXE", "FRUTA", "MASSA"],
      6: ["MINGAU", "QUEIJO", "FAROFA", "BATATA", "SALADA"],
      7: ["LASANHA", "SORVETE", "CHURROS", "TAPIOCA", "COXINHA"],
      8: ["MACARRAO", "BISCOITO", "FEIJOADA", "PAMONHAS", "OMELETES"],
    }
  },
  para: {
    name: "Cultura paraense",
    description: "Palavras ligadas ao Pará, comida e cultura regional.",
    wordsByLength: {
      4: ["ACAI", "PARA", "CUIA", "RIOS", "ILHA"],
      5: ["JAMBU", "BELEM", "CUIAS", "RITMO", "FOLHA"],
      6: ["TACACA", "MARAJO", "MIRITI", "CUIARA", "LENDAS"],
      7: ["CARIMBO", "CUPUACU", "FARINHA", "MERCADO", "PRAIANA"],
      8: ["MANICOBA", "PARAENSE", "BERLINDA", "VEROPESO", "SIRIMIRI"],
    }
  },
  paises: {
    name: "Países",
    description: "Nomes de países em português, sem acentos.",
    wordsByLength: {
      4: ["MALI", "TOGO", "FIJI", "LAOS", "PERU"],
      5: ["CHILE", "INDIA", "CHINA", "JAPAO", "EGITO"],
      6: ["BRASIL", "FRANCA", "CANADA", "MEXICO", "SUECIA"],
      7: ["URUGUAI", "BELGICA", "ESPANHA", "ARGELIA", "NAMIBIA"],
      8: ["PORTUGAL", "ISLANDIA", "PARAGUAI", "COLOMBIA", "ALEMANHA"],
    }
  },
  cidades: {
    name: "Cidades do Brasil",
    description: "Cidades brasileiras de diferentes regiões.",
    wordsByLength: {
      4: ["BAGE", "MAUA", "LINS", "GAMA", "CODO"],
      5: ["BELEM", "NATAL", "SINOP", "BETIM", "CRATO"],
      6: ["RECIFE", "MACAPA", "OSASCO", "OLINDA", "CUIABA"],
      7: ["VITORIA", "GOIANIA", "CAMPINA", "NITEROI", "ARACAJU"],
      8: ["CURITIBA", "CAMPINAS", "LONDRINA", "SANTAREM", "ANAPOLIS"],
    }
  },
  filmes: {
    name: "Filmes",
    description: "Títulos de filmes conhecidos, sem espaços.",
    wordsByLength: {
      4: ["DUNA", "ROMA", "NOPE", "HULK", "CARS"],
      5: ["ROCKY", "ALIEN", "LOGAN", "CORRA", "JOKER"],
      6: ["AVATAR", "MATRIX", "FROZEN", "BATMAN", "SCREAM"],
      7: ["TITANIC", "TUBARAO", "GRAVITY", "MEMENTO", "ROBOCOP"],
      8: ["VINGADOR", "CORALINE", "PARASITA", "TOYSTORY", "DEADPOOL"],
    }
  },
  series: {
    name: "Séries",
    description: "Séries de TV e streaming conhecidas.",
    wordsByLength: {
      4: ["LOST", "DARK", "POSE", "GLEE", "LOKI"],
      5: ["SUITS", "LUPIN", "HOUSE", "ELITE", "ARROW"],
      6: ["DEXTER", "GOTHAM", "NARCOS", "VIKING", "FRINGE"],
      7: ["FRIENDS", "VIKINGS", "THEBOYS", "SOPRANO", "ATLANTA"],
      8: ["SHERLOCK", "STRANGER", "EUPHORIA", "HANNIBAL", "COBRAKAI"],
    }
  },
  musica: {
    name: "Música",
    description: "Ritmos, instrumentos e termos musicais.",
    wordsByLength: {
      4: ["ROCK", "JAZZ", "FUNK", "BASS", "BEAT"],
      5: ["SAMBA", "BLUES", "PIANO", "CANTO", "DISCO"],
      6: ["VIOLAO", "TAMBOR", "REGGAE", "ACORDE", "BAIXOS"],
      7: ["MELODIA", "BATERIA", "CANTORA", "MUSICAL", "VIOLINO"],
      8: ["SINFONIA", "ORQUESTA", "GUITARRA", "CANTORES", "PERCUSAO"],
    }
  },
  jogos: {
    name: "Jogos",
    description: "Jogos digitais, jogos de mesa e termos de games.",
    wordsByLength: {
      4: ["DADO", "GAME", "XBOX", "LUDO", "FASE"],
      5: ["MARIO", "ZELDA", "SONIC", "CARTA", "STEAM"],
      6: ["PACMAN", "TETRIS", "PORTAL", "ROBLOX", "PUZZLE"],
      7: ["CONSOLE", "POKEMON", "JOYSTIC", "AVENTUR", "CORRIDA"],
      8: ["CONTROLE", "NINTENDO", "AVENTURA", "CARTUCHO", "GAMEPLAY"],
    }
  },
  escola: {
    name: "Escola",
    description: "Itens, atividades e termos do ambiente escolar.",
    wordsByLength: {
      4: ["AULA", "NOTA", "MESA", "LUPA", "MAPA"],
      5: ["LIVRO", "PROVA", "TURMA", "LAPIS", "ALUNO"],
      6: ["ESCOLA", "ENSINO", "CANETA", "ESTUDO", "RECREO"],
      7: ["CADERNO", "LEITURA", "BOLETIM", "DIRETOR", "CIENCIA"],
      8: ["TRABALHO", "QUESTOES", "ATIVIDAD", "HORARIOS", "SIMULADO"],
    }
  },
  matematica: {
    name: "Matemática",
    description: "Termos usados em cálculos, fórmulas e raciocínio lógico.",
    wordsByLength: {
      4: ["SOMA", "RAIZ", "GRAU", "EIXO", "CUBO"],
      5: ["VETOR", "CONTA", "MEDIA", "GRAFO", "SENOS"],
      6: ["LIMITE", "ANGULO", "MATRIZ", "ALGEBR", "GRAFOS"],
      7: ["CALCULO", "NUMEROS", "FORMULA", "TEOREMA", "SISTEMA"],
      8: ["DERIVADA", "INTEGRAL", "GEOMETRI", "ALGEBRAS", "RADICAIS"],
    }
  },
  historia: {
    name: "História",
    description: "Palavras relacionadas a períodos, povos e acontecimentos históricos.",
    wordsByLength: {
      4: ["REIS", "ROMA", "MITO", "DATA", "POVO"],
      5: ["EGITO", "FEUDO", "TRIBO", "LENDA", "PODER"],
      6: ["GRECIA", "COLONO", "GUERRA", "REVOLT", "DINAST"],
      7: ["IMPERIO", "REVOLTA", "DITADOR", "ARQUIVO", "COLONIA"],
      8: ["MEMORIAS", "HISTORIA", "MEDIEVAL", "CRUZADAS", "NAPOLEAO"],
    }
  },
  geografia: {
    name: "Geografia",
    description: "Elementos físicos, regiões e conceitos geográficos.",
    wordsByLength: {
      4: ["MAPA", "ILHA", "LAGO", "VALE", "ZONA"],
      5: ["NORTE", "SERRA", "OESTE", "COSTA", "CLIMA"],
      6: ["OCEANO", "PLANOS", "RELEVO", "REGIAO", "BIOMAS"],
      7: ["PLANETA", "DESERTO", "CAPITAL", "TROPICO", "CERRADO"],
      8: ["MONTANHA", "FLORESTA", "LATITUDE", "TERRITOR", "PACIFICO"],
    }
  },
  natureza: {
    name: "Natureza",
    description: "Elementos naturais, paisagens e meio ambiente.",
    wordsByLength: {
      4: ["MATO", "FLOR", "FOGO", "LAGO", "RAIZ"],
      5: ["TERRA", "FOLHA", "CHUVA", "VENTO", "PEDRA"],
      6: ["PLANTA", "ARVORE", "NUVENS", "FLORES", "ROCHAS"],
      7: ["ANIMAIS", "OCEANOS", "SAVANAS", "NASCENT", "TRONCOS"],
      8: ["FLORESTA", "MONTANHA", "NATUREZA", "PAISAGEM", "PANTANAL"],
    }
  },
  profissoes: {
    name: "Profissões",
    description: "Cargos e ocupações comuns.",
    wordsByLength: {
      4: ["JUIZ", "GARI", "ATOR", "CHEF", "GUIA"],
      5: ["GARCO", "CAIXA", "CHEFE", "GUIAS", "ATORA"],
      6: ["MEDICO", "PILOTO", "MUSICO", "PINTOR", "MODELO"],
      7: ["GERENTE", "DOCENTE", "CANTORA", "TAXISTA", "ZELADOR"],
      8: ["DENTISTA", "POLICIAL", "VENDEDOR", "BOMBEIRO", "ANALISTA"],
    }
  },
  nba: {
    name: "NBA e basquete",
    description: "Times, jogadores e termos ligados ao basquete.",
    wordsByLength: {
      4: ["BOLA", "DUNK", "LIGA", "TIME", "ANEL"],
      5: ["CESTA", "BULLS", "CELTS", "PASSE", "MAGIC"],
      6: ["LAKERS", "JORDAN", "ASSIST", "TABELA", "ROOKIE"],
      7: ["CELTICS", "RAPTORS", "DRIBLES", "JOGADOR", "TORCIDA"],
      8: ["WARRIORS", "BASQUETE", "CLIPPERS", "MAVERICK", "DEFENSOR"],
    }
  },
};

function createWordList(themeName, wordsByLength) {
  return Object.entries(wordsByLength).flatMap(([length, words]) =>
    words.map((word) => ({
      word,
      hint: `A palavra pertence ao tema "${themeName}" e tem ${length} letras.`
    }))
  );
}

const WORD_THEMES = Object.fromEntries(
  Object.entries(WORD_BANK).map(([key, theme]) => [
    key,
    {
      name: theme.name,
      description: theme.description,
      words: createWordList(theme.name, theme.wordsByLength)
    }
  ])
);

const WORD_BANK_INFO = {
  totalThemes: 23,
  totalWords: 575,
  supportedLengths: [4, 5, 6, 7, 8],
  minimumWordsPerLength: 5
};