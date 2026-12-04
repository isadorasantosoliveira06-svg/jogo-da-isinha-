// Lista com as 6 rodadas do jogo (dificuldade aumenta aos poucos)
const rodadas = [
  {
    pedido: "Cliente 1: Ela está usando uma blusa AZUL e quer destacar os olhos com uma sombra de cor oposta (complementar).",
    instrucao: "Escolha a sombra que fica oposta ao Azul:",
    parteRosto: "sombra",
    corBlusa: "#2979ff",
    corOlhos: "#3e2723",
    opcoes: [
      {
        nome: "Laranja Dourado",
        corHex: "#ff9100",
        correta: true,
        explicacao: "Acertou! Laranja e Azul são cores opostas (complementares) no círculo cromático e dão destaque imediato."
      },
      {
        nome: "Azul Marinho",
        corHex: "#1a237e",
        correta: false,
        explicacao: "Quase! Usar azul com azul deixa tudo da mesma cor (monocromático), sem o contraste pedido."
      },
      {
        nome: "Cinza Chumbo",
        corHex: "#616161",
        correta: false,
        explicacao: "Cinza é uma cor neutra. A cor oposta ao azul para criar contraste forte é o laranja."
      }
    ]
  },
  {
    pedido: "Cliente 2: Ela vestiu uma blusa VERMELHA e quer um batom de cor vizinha (análoga) para um visual suave e quente.",
    instrucao: "Escolha o batom vizinho do Vermelho:",
    parteRosto: "batom",
    corBlusa: "#e53935",
    corOlhos: "#4e342e",
    opcoes: [
      {
        nome: "Verde Esmeralda",
        corHex: "#00c853",
        correta: false,
        explicacao: "Verde é a cor oposta ao vermelho, criando contraste alto em vez de um visual suave."
      },
      {
        nome: "Coral Alaranjado",
        corHex: "#ff6e40",
        correta: true,
        explicacao: "Muito bem! O laranja/coral mora bem ao lado do vermelho no círculo cromático (cores análogas)."
      },
      {
        nome: "Azul Celeste",
        corHex: "#40c4ff",
        correta: false,
        explicacao: "Azul é uma cor fria distante do vermelho. Cores vizinhas ficam lado a lado no círculo."
      }
    ]
  },
  {
    pedido: "Cliente 3: Ela tem olhos VERDES e quer uma sombra de cor oposta para fazer o verde dos olhos brilhar!",
    instrucao: "Qual sombra é oposta ao Verde?",
    parteRosto: "sombra",
    corBlusa: "#66bb6a",
    corOlhos: "#2e7d32",
    opcoes: [
      {
        nome: "Amarelo Limão",
        corHex: "#eeff41",
        correta: false,
        explicacao: "Amarelo é vizinho do verde. Para fazer o verde brilhar por contraste, usamos o oposto: tons avermelhados."
      },
      {
        nome: "Rosa Avermelhado",
        corHex: "#e91e63",
        correta: true,
        explicacao: "Perfeito! Tons de vermelho e rosa são opostos ao verde e destacam a cor dos olhos."
      },
      {
        nome: "Verde Água",
        corHex: "#1de9b6",
        correta: false,
        explicacao: "Verde água é da mesma família. O oposto do verde no círculo cromático é o vermelho."
      }
    ]
  },
  {
    pedido: "Cliente 4: Festa no inverno! Ela pediu uma maquiagem usando apenas CORES FRIAS nas pálpebras.",
    instrucao: "Qual destas opções é uma cor fria?",
    parteRosto: "sombra",
    corBlusa: "#7e57c2",
    corOlhos: "#263238",
    opcoes: [
      {
        nome: "Roxo Violeta",
        corHex: "#8e24aa",
        correta: true,
        explicacao: "Isso aí! Roxo, azul e verde formam o grupo das cores frias, que passam sensação de calma e frescor."
      },
      {
        nome: "Amarelo Sol",
        corHex: "#fdd8