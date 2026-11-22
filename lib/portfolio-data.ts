export const profile = {
  name: "Campos",
  role: "Desenvolvedor de Software",
  location: "São Paulo, Brasil",
  email: "ola@campos.dev",
  intro:
    "Sou desenvolvedor de software com foco em construir produtos web acessíveis, rápidos e bem pensados. Gosto do ponto de encontro entre engenharia sólida e design cuidadoso.",
  available: true,
}

export const socials = [
  { label: "GitHub", handle: "@campos", href: "https://github.com" },
  { label: "LinkedIn", handle: "in/campos", href: "https://linkedin.com" },
  { label: "X / Twitter", handle: "@campos", href: "https://x.com" },
  { label: "Email", handle: "ola@campos.dev", href: "mailto:ola@campos.dev" },
]

export const about = {
  paragraphs: [
    "Trabalho como desenvolvedor há mais de seis anos, atuando em todo o ciclo do produto — da arquitetura de back-end à camada de interface. Meu foco principal está em aplicações web modernas com React, Next.js e TypeScript.",
    "Acredito que bons produtos nascem da combinação entre detalhes de design e fundamentos técnicos sólidos. Por isso, valorizo performance, acessibilidade e código que outras pessoas conseguem manter com facilidade.",
    "Fora do trabalho, gosto de estudar arquitetura de sistemas, contribuir com projetos open source e mentorar pessoas no início da carreira em tecnologia.",
  ],
  skills: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Tailwind CSS",
    "AWS",
    "Docker",
  ],
}

export const experiences = [
  {
    period: "2023 — Presente",
    role: "Engenheiro de Software Sênior",
    company: "Vertex Labs",
    description:
      "Lidero o desenvolvimento da plataforma de analytics, definindo a arquitetura de front-end e padrões de componentes usados por todo o time de produto.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "AWS"],
  },
  {
    period: "2021 — 2023",
    role: "Desenvolvedor Full Stack",
    company: "Nimbus Tecnologia",
    description:
      "Construí APIs e interfaces para um SaaS B2B, melhorando o tempo de carregamento das telas principais em 40% e implementando o design system interno.",
    stack: ["React", "Node.js", "GraphQL", "Docker"],
  },
  {
    period: "2019 — 2021",
    role: "Desenvolvedor Front-end",
    company: "Estúdio Marés",
    description:
      "Desenvolvi sites e aplicações para clientes de diversos setores, com forte ênfase em performance, responsividade e acessibilidade.",
    stack: ["JavaScript", "React", "SCSS"],
  },
]

export const projects = [
  {
    title: "Atlas Analytics",
    description:
      "Plataforma de analytics em tempo real com dashboards configuráveis e relatórios automatizados.",
    image: "/projects/project-dashboard.png",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    href: "#",
  },
  {
    title: "Loja Maré",
    description:
      "Aplicativo de e-commerce mobile-first com checkout otimizado e busca instantânea.",
    image: "/projects/project-mobile.png",
    tags: ["React", "Node.js", "Stripe"],
    href: "#",
  },
  {
    title: "Campanha Aurora",
    description:
      "Landing page editorial de alta conversão para o lançamento de um produto de tecnologia.",
    image: "/projects/project-landing.png",
    tags: ["Next.js", "Tailwind CSS"],
    href: "#",
  },
  {
    title: "Sistema Núcleo",
    description:
      "Design system e biblioteca de componentes acessíveis usados por múltiplos times.",
    image: "/projects/project-design-system.png",
    tags: ["React", "Storybook", "TypeScript"],
    href: "#",
  },
]

export const education = [
  {
    period: "2015 — 2019",
    title: "Bacharelado em Ciência da Computação",
    place: "Universidade Federal de São Paulo",
    description:
      "Formação com ênfase em engenharia de software, estruturas de dados e sistemas distribuídos.",
  },
  {
    period: "2022",
    title: "Especialização em Arquitetura de Software",
    place: "Rocketseat",
    description:
      "Aprofundamento em padrões de arquitetura, microsserviços e boas práticas de escalabilidade.",
  },
  {
    period: "2021",
    title: "Certificação AWS Solutions Architect",
    place: "Amazon Web Services",
    description:
      "Projeto e implementação de sistemas distribuídos e resilientes na nuvem AWS.",
  },
  {
    period: "2020",
    title: "Advanced React & GraphQL",
    place: "Frontend Masters",
    description:
      "Curso avançado sobre padrões de React, performance e integração com GraphQL.",
  },
]
