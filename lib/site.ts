import {
  Bell,
  Clock3,
  MapPinned,
  Navigation,
  Radar,
  Route,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Waypoints,
  Zap,
} from "lucide-react";

export const siteConfig = {
  name: "Bora Maricá",
  displayName: "BORA MARICÁ",
  description:
    "Bora Maricá é a plataforma de mobilidade urbana inteligente para rotas, horários e informações em tempo real em Maricá, RJ.",
  url: "https://boramarica.app",
  locale: "pt_BR",
  appStoreUrl: "#download",
  playStoreUrl: "https://play.google.com/store/apps/details?id=br.com.boramarica.passenger.drivermachine&hl=pt_BR",
  links: [
    { label: "Início", href: "#inicio" },
    { label: "Recursos", href: "#recursos" },
    { label: "Como Funciona", href: "#como-funciona" },
    { label: "Benefícios", href: "#beneficios" },
    { label: "Download", href: "#download" },
  ],
};

export const benefits = [
  {
    title: "Tempo Real",
    description: "Receba informações atualizadas instantaneamente.",
    icon: Clock3,
  },
  {
    title: "Rotas Inteligentes",
    description: "Planeje seus deslocamentos de forma eficiente.",
    icon: Route,
  },
  {
    title: "Mobilidade Conectada",
    description: "Tenha acesso rápido às informações que importam.",
    icon: Waypoints,
  },
  {
    title: "Experiência Confiável",
    description: "Mais previsibilidade para seu dia a dia.",
    icon: ShieldCheck,
  },
];

export const steps = [
  {
    title: "Baixe o Bora Maricá.",
    description: "Instale o aplicativo e tenha a cidade na palma da mão.",
    icon: Smartphone,
  },
  {
    title: "Escolha seu destino.",
    description: "Informe para onde deseja ir e visualize as melhores opções.",
    icon: MapPinned,
  },
  {
    title: "Acompanhe sua rota em tempo real.",
    description: "Veja atualizações de trajeto, localização e horários ao vivo.",
    icon: Navigation,
  },
];

export const features = [
  {
    title: "Acompanhe tudo em tempo real",
    description:
      "Visualize informações essenciais sobre rotas, horários, paradas e movimentação urbana com atualizações contínuas para tomar decisões melhores durante o deslocamento.",
    icon: Radar,
  },
  {
    title: "Rotas mais inteligentes",
    description:
      "Planeje caminhos com clareza, reduza incertezas e encontre alternativas eficientes para chegar ao destino com uma experiência digital desenhada para a rotina de Maricá.",
    icon: Zap,
  },
  {
    title: "Experiência simples e intuitiva",
    description:
      "Uma interface limpa, acessível e direta, criada para que moradores e visitantes encontrem rapidamente o que precisam sem fricção.",
    icon: Sparkles,
  },
];

export const impactStats = [
  { value: "+50.000", label: "usuários" },
  { value: "+1.000.000", label: "consultas" },
  { value: "99,9%", label: "disponibilidade" },
  { value: "24/7", label: "atualizações em tempo real" },
];

export const testimonials = [
  {
    quote: "O Bora Maricá tornou meus deslocamentos muito mais simples.",
    author: "Ana Ribeiro",
    role: "Moradora de Itaipuaçu",
  },
  {
    quote:
      "Agora consigo acompanhar informações importantes diretamente pelo celular.",
    author: "Carlos Menezes",
    role: "Usuario diario",
  },
  {
    quote: "Uma ferramenta indispensavel para quem vive na cidade.",
    author: "Julia Castro",
    role: "Empreendedora local",
  },
];

export const appHighlights = [
  { label: "Próxima rota", value: "Centro - Itaipuaçu", icon: Route },
  { label: "Chegada prevista", value: "4 min", icon: Bell },
  { label: "Status", value: "Ao vivo", icon: Radar },
];
