export const siteConfig = {
  name: "Bora Maricá",
  description:
    "Peça um carro em Maricá pelo celular e acompanhe o motorista até a sua porta. Apps de passageiro e de motorista para Android e iPhone.",
  url: "https://www.boramarica.com.br",
  locale: "pt_BR",
  company: "ItaDriver Transportes e Serviços Ltda",
  privacyUrl: "https://cloud.taximachine.com.br/extras/privacidade/boramarica",
};

export type AppKind = "passageiro" | "motorista";

export const sides: Record<
  AppKind,
  { label: string; path: string; links: { label: string; href: string }[] }
> = {
  passageiro: {
    label: "Passageiro",
    path: "/",
    links: [
      { label: "Vantagens", href: "#beneficios" },
      { label: "Como funciona", href: "#como-funciona" },
      { label: "Áreas", href: "#areas" },
      { label: "Dúvidas", href: "#duvidas" },
    ],
  },
  motorista: {
    label: "Motorista",
    path: "/motorista",
    links: [
      { label: "Ponto de apoio", href: "#ponto-de-apoio" },
      { label: "O app", href: "#app" },
      { label: "Missão", href: "#missao" },
      { label: "Contato", href: "#contato" },
    ],
  },
};

export const contact = {
  whatsappLabel: "(21) 96606-1673",
  whatsapp: "https://wa.me/5521966061673",
  whatsappDriver:
    "https://wa.me/5521966061673?text=" +
    encodeURIComponent("Olá! Quero ser motorista parceiro do Bora Maricá."),
  instagramLabel: "@boramaricaoficial",
  instagram: "https://www.instagram.com/boramaricaoficial/",
  street: "Rua Dr. Franco Montoro, 664",
  district: "Itaipuaçu, Maricá - RJ",
  hours: ["Segunda a sexta", "9h às 13h e 14h às 17h"],
  maps:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Bora Maricá - Ponto de Apoio, R. Dr. Franco Montoro, 664, Itaipuaçu, Maricá"),
};

// O passeio pelo ponto de apoio, na ordem em que a pessoa entra.
export const tour = [
  { image: "/images/ponto/entrada.webp", title: "Pode entrar.", text: "O ponto de apoio fica em Itaipuaçu, na Rua Dr. Franco Montoro, 664.", alt: "Interior do ponto de apoio visto da porta, com mesa, cadeiras e geladeira" },
  { image: "/images/ponto/sofa.webp", title: "Sente um pouco.", text: "Tem sofá para esperar a próxima corrida.", alt: "Sofá claro, estante de livros e a logo do Bora Maricá na parede" },
  { image: "/images/ponto/cafe.webp", title: "Passe um café.", text: "O balcão fica ao lado da geladeira.", alt: "Balcão com coador de café, xícaras e copos ao lado da geladeira" },
  { image: "/images/ponto/livros.webp", title: "Pegue um livro.", text: "A estante fica ao lado do sofá.", alt: "Estante com livros e canecas do Bora Maricá" },
  { image: "/images/ponto/mesa.webp", title: "Fale com a gente.", text: "Tire suas dúvidas pessoalmente, na mesa de atendimento.", alt: "Mesa de atendimento com computador e a logo do Bora Maricá na parede" },
];

// Texto do cartaz "Identidade e Propósito", na parede do ponto de apoio.
export const purpose = {
  quote:
    "Nós nascemos da necessidade de ter algo nosso. Sem taxas abusivas de fora, mas com o respeito que o motorista de Maricá merece.",
  items: [
    { title: "Missão", text: "Oferecer mobilidade digna, segura e justa para quem dirige e para quem mora em Maricá." },
    { title: "Visão", text: "Ser a primeira escolha de transporte na cidade, reconhecida pelo impacto social e local." },
    { title: "Valores", text: "Transparência total, valorização do motorista e segurança da comunidade." },
  ],
};

// Bairros do mapa que está na parede do ponto de apoio.
// Mude confirmed para true quando a lista de áreas atendidas for confirmada:
// enquanto for false, a seção e o link no menu ficam escondidos.
export const areas = {
  confirmed: false,
  districts: [
    { name: "Itaipuaçu", places: ["Vila de Itaipuaçu", "Itaocaia", "Jardim Atlântico", "Lagoa Brava", "Cajueiros"] },
    { name: "Inoã", places: ["Bambu", "N. Sra. da Conceição", "Cassorotiba", "Itaitindiba", "Vila de Inoã", "Pedra de Inoã"] },
    { name: "Maricá", places: ["Centro", "São Bento da Lagoa", "Zacarias", "Retiro", "Camburi", "Caxito", "Itapeba", "Ubatiba", "Araçatiba", "Barra", "Jacaroá", "Caju", "Condado", "Pilar", "Silvado", "São José do Imbassaí"] },
    { name: "Ponta Negra", places: ["Manoel Ribeiro", "Pindobal", "Jardim Interlagos", "Guaratiba", "Bambuí", "Cordeirinho", "Ponta Negra", "Vila do Bananal", "Engenho Velho", "Espraiado", "Jaconé"] },
  ],
};

export const apps: Record<AppKind, { name: string; google: string; apple: string }> = {
  passageiro: {
    name: "Bora Maricá",
    google:
      "https://play.google.com/store/apps/details?id=br.com.boramarica.passenger.drivermachine&hl=pt_BR",
    apple: "https://apps.apple.com/br/app/bora-maric%C3%A1/id6839372413",
  },
  motorista: {
    name: "Bora Maricá - Motorista",
    google:
      "https://play.google.com/store/apps/details?id=br.com.boramarica.taxi.drivermachine&hl=pt_BR",
    apple:
      "https://apps.apple.com/br/app/bora-maric%C3%A1-motorista/id6846867425",
  },
};

// Telas oficiais das lojas. Para usar prints feitos em Maricá, troque os
// arquivos em public/images/app mantendo os nomes.
export const steps = [
  {
    title: "Busque o destino",
    description: "O app já localiza você no mapa. É só dizer para onde vai.",
    image: "/images/app/passageiro-inicio.webp",
    alt: "Tela inicial com o mapa e o campo Buscar destino",
  },
  {
    title: "Confirme a partida",
    description: "Confira o endereço e deixe um ponto de referência, se ajudar.",
    image: "/images/app/passageiro-partida.webp",
    alt: "Confirmação do local de partida com ponto de referência",
  },
  {
    title: "Avalie e favorite",
    description: "No fim, dê sua nota e guarde o motorista de que gostou.",
    image: "/images/app/passageiro-avaliacao.webp",
    alt: "Avaliação com cinco estrelas e a opção Favoritar motorista",
  },
];

export const driverFacts = [
  {
    title: "Decida antes de aceitar",
    description: "Valor, distância até o passageiro e destino na mesma tela.",
  },
  {
    title: "Navegue no próprio app",
    description: "Caminho curva a curva, sem trocar de aplicativo.",
  },
  {
    title: "Acompanhe seus ganhos",
    description: "Corridas, tempo em rota e valores do dia ao mês.",
  },
  {
    title: "Passageiro cadastrado",
    description: "Quem pede também tem cadastro, e você pode ligar pelo app.",
  },
];

export const driverScreens = [
  { image: "/images/app/motorista-oferta.webp", alt: "Oferta de corrida com valor, distância e botão Aceitar" },
  { image: "/images/app/motorista-navegacao.webp", alt: "Navegação curva a curva no app do motorista" },
  { image: "/images/app/motorista-ganhos.webp", alt: "Resumo de ganhos do dia, da semana e do mês" },
];

export const faq = [
  { q: "Preciso pagar para baixar?", a: "Não. Os dois aplicativos são gratuitos na Google Play e na App Store." },
  { q: "Qual aplicativo eu baixo?", a: "Para pedir corridas, o “Bora Maricá”. Para dirigir, o “Bora Maricá - Motorista”." },
  { q: "Quando a cobrança começa?", a: "Quando você entra no carro, como em um táxi." },
  { q: "Funciona no meu iPhone?", a: "O app de passageiro pede iOS 16 ou mais recente. O de motorista, iOS 16.6 ou mais recente." },
];
