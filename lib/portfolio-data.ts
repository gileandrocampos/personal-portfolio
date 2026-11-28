export const profile = {
  name: "Campos",
  role: "Desenvolvedor de Software",
  location: "São Paulo, Brasil",
  email: "gileandro.dev@gmail.com",
  intro:
    "Ajudo empresas a tirar projetos digitais do papel e a evoluir sites, aplicações web e integrações, do front-end às APIs. Colaboro com clientes e equipes de produto para entregar soluções acessíveis, confiáveis e alinhadas às necessidades de cada negócio.",
  available: true,
}

export const socials = [
  { label: "GitHub", handle: "@gileandrocampos", href: "https://github.com/gileandrocampos" },
  { label: "LinkedIn", handle: "in/gileandrocampos", href: "https://linkedin.com/in/gileandrocampos" },
  { label: "Instagram", handle: "@gileandro.campos", href: "https://instagram.com/gileandro.campos" },
  { label: "Email", handle: "gileandro.dev@gmail.com", href: "mailto:gileandro.dev@gmail.com" },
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
    title: "DOM Barber Cub",
    description:
      "Site institucional para o DOM Barber Cub.",
    image: "/projects/dom-barber-club_project.png",
    tags: ["Next.js", "TypeScript", "Shadcn UI", "Tailwind CSS"],
    href: "https://dom-barber-club-beta.vercel.app",
  },
]

export const education = [
  {
    period: "2022 - 2024",
    title: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    place: "Universidade Paulista (UNIP)",
    description:
      "Curso superior de tecnologia em análise e desenvolvimento de sistemas",
  },
  {
    period: "2024",
    title: "Boostrap 5 do Básico ao Avançado (Com 4 projetos)",
    place: "Udemy - Matheus Battisti, Hora de Codar",
    description:
      "Aprofundamento em Bootstrap 5, incluindo componentes, utilitários e boas práticas de desenvolvimento front-end.",
  },
  {
    period: "2024 - 2025",
    title: "HTML e CSS para Iniciantes (46 horas)",
    place: "Origamid",
    description:
      "Curso focado em fundamentos de HTML e CSS, com teoria e prática para criação de sites responsivos do zero usando Flexbox e Grid Layout, aplicado em projeto real.",
  }
] 
