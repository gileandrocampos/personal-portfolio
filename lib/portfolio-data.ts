export const profile = {
  name: "Campos",
  role: "Desenvolvedor de Software",
  location: "São Paulo, Brasil",
  email: "ola@campos.dev",
  intro:
    "Ajudo empresas a tirar projetos digitais do papel e a evoluir sites, aplicações web e integrações, do front-end às APIs. Colaboro com clientes e equipes de produto para entregar soluções acessíveis, confiáveis e alinhadas às necessidades de cada negócio.",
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
    "Sou Desenvolvedor de Software com experiência na construção e evolução de aplicações web, de interfaces a APIs e integrações. Atuei em soluções para grandes marcas dos setores automotivo e varejista, contribuindo para experiências digitais e processos de captação de leads.",
    "Atualmente, na Cognizant, integro um projeto global do Google, colaborando com equipes internacionais para sustentar ferramentas internas, investigar incidentes em produção e manter documentação técnica. Tenho interesse em engenharia de software, arquitetura de sistemas e desenvolvimento backend, especialmente em sistemas distribuídos e no ecossistema Java e Kotlin.",
  ],
  skills: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Tailwind CSS",
    "Docker",
    "Java",
    "Kotlin",
    "AdonisJS",
    "MySQL",
    "PHP",
    "Zend Framework",
    "jQuery",
    "HTML",
    "CSS",
  ],
}

export const experiences = [
  {
    period: "Jun. 2025 — Presente",
    role: "Desenvolvedor de Software Júnior",
    company: "Cognizant",
    description: [
      "Selecionado para atuar em um projeto global do Google, colaborando com equipes internacionais em um ambiente de engenharia distribuído.",
      "Sustento e evoluo ferramentas internas, corrigindo bugs em produção para manter a estabilidade das aplicações e criando playbooks técnicos para apoiar a operação e padronizar processos.",
      "Colaboro com equipes da Cognizant e do Google em refinamentos, discussões técnicas e cerimônias ágeis, contribuindo para aplicações de grande escala com testes automatizados e integração contínua.",
    ],
    stack: ["Testes automatizados", "Integração contínua"],
  },
  {
    period: "Set. 2023 — Jun. 2025",
    role: "Desenvolvedor de Software",
    company: "AtivGreen",
    description: [
      "Efetivado após o estágio, desenvolvi aplicações e interfaces responsivas para landing pages, formulários e sites institucionais de grandes marcas, incluindo Mercado Livre, GWM, BYD e BMW; também contribuí para a evolução do portal da GWM no Mercado Livre.",
      "Criei APIs e integrações para processar leads e solicitações de financiamento e conectá-los a sistemas de CRM. Também modernizei um sistema legado em PHP e Zend Framework, substituindo funcionalidades em PHP e jQuery por JavaScript.",
      "Colaborei em revisões de código e discussões técnicas, usando Docker no ambiente de desenvolvimento e apoiando publicações em servidores Linux.",
    ],
    stack: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "SASS", "Bootstrap", "Node.js", "AdonisJS", "PostgreSQL", "MySQL", "PHP", "Zend Framework", "Docker"],
  },
  {
    period: "Jan. 2023 — Set. 2023",
    role: "Estagiário de TI",
    company: "AtivGreen",
    description:[
      "Desenvolvi e mantive landing pages e o site institucional, transformando protótipos do Figma em interfaces responsivas e aprimorando funcionalidades e componentes.",
      "Criei templates de e-mail marketing em HTML, buscando compatibilidade com diferentes clientes de e-mail em campanhas de empresas como Mercado Livre e iFood.",
      "Prestei suporte técnico interno, configurando softwares, equipamentos e VPN e ajudando a resolver incidentes de usuários e infraestrutura.",
    ],
    stack: ["JavaScript", "React", "SCSS", "HTML", "Bootstrap", "Figma", "CSS", "PHP", "Zend Framework", "VPN Access"],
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
