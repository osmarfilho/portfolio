import type { Localized } from '../composables/useLocale'

/**
 * Todo o conteúdo do site fica aqui. Edite este arquivo para atualizar o portfólio.
 * Campos de contato vazios ('') não aparecem no site.
 */

export const profile = {
  name: 'Osmar Souto',
  initials: 'os',
  role: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' } as Localized,
  location: { pt: '', en: '' } as Localized,
  available: true,
  headline: {
    pt: 'Construo plataformas web completas com Laravel e Vue, do banco de dados à interface.',
    en: 'I build complete web platforms with Laravel and Vue, from the database to the interface.',
  } as Localized,
  intro: {
    pt: 'Desenvolvo SaaS, backoffices e migrações de sistemas legados para clientes em Portugal, com código tipado, testes automatizados e agentes de IA integrados ao fluxo de entrega.',
    en: 'I ship SaaS products, back offices and legacy system migrations for clients in Portugal, with typed code, automated tests and AI agents built into the delivery workflow.',
  } as Localized,
  contact: {
    email: 'filhoosmar18@gmail.com',
    github: 'https://github.com/osmarfilho',
    linkedin: 'https://www.linkedin.com/in/osmarfiliho/',
    cv: '/cv-osmar-souto.pdf',
  },
}

export const stats: { value: string; label: Localized }[] = [
  { value: '7.4k+', label: { pt: 'commits em 2026', en: 'commits in 2026' } },
  { value: '9', label: { pt: 'produtos entregues', en: 'products shipped' } },
  { value: '6+', label: { pt: 'setores de negócio', en: 'business sectors' } },
]

export const about: Localized<string[]> = {
  pt: [
    'Sou desenvolvedor full stack na Inovcorp, onde trabalho de ponta a ponta: modelagem de dados, regras de negócio, APIs, interface e entrega. A maior parte do meu trabalho é em Laravel 13 com Vue 3, Inertia e TypeScript.',
    'Já construí plataformas para hotelaria, saúde, setor automóvel, turismo e compliance. Muitas delas nasceram de sistemas antigos que precisavam ser reescritos sem perder anos de regra de negócio e dados reais.',
    'Levo qualidade a sério: análise estática, testes com Pest e Playwright, CI em cada pull request e revisão de segurança. Uso agentes de IA como parte do processo (cards, implementação, QA), sempre com revisão humana no fim.',
  ],
  en: [
    'I am a full stack developer at Inovcorp, working end to end: data modelling, business rules, APIs, interface and delivery. Most of my work is Laravel 13 with Vue 3, Inertia and TypeScript.',
    'I have built platforms for hospitality, healthcare, automotive, tourism and compliance. Many of them started as old systems that had to be rewritten without losing years of business rules and real data.',
    'I take quality seriously: static analysis, Pest and Playwright tests, CI on every pull request and security review. I use AI agents as part of the process (cards, implementation, QA), always with human review at the end.',
  ],
}

export const services: { icon: string; title: Localized; text: Localized }[] = [
  {
    icon: 'layers',
    title: { pt: 'SaaS e backoffices', en: 'SaaS and back offices' },
    text: {
      pt: 'Multi-tenant, planos e assinaturas, permissões por perfil, 2FA e passkeys, auditoria de ações.',
      en: 'Multi-tenancy, plans and subscriptions, role permissions, 2FA and passkeys, audit trails.',
    },
  },
  {
    icon: 'refresh',
    title: { pt: 'Migração de legado', en: 'Legacy migration' },
    text: {
      pt: 'Reescrita de PHP sem framework para Laravel moderno, com mapeamento de dados e importação idempotente.',
      en: 'Rewriting framework-less PHP into modern Laravel, with data mapping and idempotent imports.',
    },
  },
  {
    icon: 'layout',
    title: { pt: 'Frontend tipado', en: 'Typed frontend' },
    text: {
      pt: 'Vue 3 + TypeScript estrito, design system com shadcn-vue e Tailwind 4, rotas tipadas com Wayfinder.',
      en: 'Vue 3 + strict TypeScript, design system with shadcn-vue and Tailwind 4, typed routes with Wayfinder.',
    },
  },
  {
    icon: 'shield',
    title: { pt: 'Qualidade e segurança', en: 'Quality and security' },
    text: {
      pt: 'Pest, Larastan, Playwright, CI no GitHub Actions, criptografia de dados pessoais e índices cegos.',
      en: 'Pest, Larastan, Playwright, GitHub Actions CI, personal data encryption and blind indexes.',
    },
  },
  {
    icon: 'plug',
    title: { pt: 'Integrações', en: 'Integrations' },
    text: {
      pt: 'Pagamentos, faturamento (Moloni), SMS, e-mail transacional, push, APIs de parceiros e filas.',
      en: 'Payments, invoicing (Moloni), SMS, transactional email, push, partner APIs and queues.',
    },
  },
  {
    icon: 'spark',
    title: { pt: 'Desenvolvimento com IA', en: 'AI assisted development' },
    text: {
      pt: 'Uso agentes de IA no dia a dia para planejar, implementar e testar mais rápido, sempre seguindo os padrões do projeto. Nada vai para produção sem passar pela minha revisão.',
      en: 'I use AI agents every day to plan, build and test faster, always following the project standards. Nothing ships without my own review.',
    },
  },
]

export const stack: { group: Localized; items: string[] }[] = [
  {
    group: { pt: 'Backend', en: 'Backend' },
    items: ['PHP 8.4', 'Laravel 13', 'Python', 'JWT', 'Fortify', 'Sanctum', 'Spatie Permission', 'Queues / Redis', 'MySQL', 'MariaDB', 'PostgreSQL', 'SQLite'],
  },
  {
    group: { pt: 'Frontend', en: 'Frontend' },
    items: ['Vue 3', 'TypeScript', 'Inertia 3', 'Next.js', 'Tailwind CSS 4', 'shadcn-vue / Reka UI', 'Wayfinder', 'Zod', 'Vite'],
  },
  {
    group: { pt: 'Qualidade', en: 'Quality' },
    items: ['Pest', 'Larastan', 'Pint', 'ESLint', 'Prettier', 'Vitest', 'Playwright'],
  },
  {
    group: { pt: 'Infra e ferramentas', en: 'Infra and tooling' },
    items: ['Docker', 'Laravel Sail', 'GitHub Actions', 'Git', 'Claude Code', 'Agentes de IA'],
  },
]

export type Project = {
  name: Localized
  sector: Localized
  summary: Localized
  highlights: Localized<string[]>
  stack: string[]
  role: Localized
  commits?: number
  url?: string
  personal?: boolean
}

export const projects: Project[] = [
  {
    name: { pt: 'Plataforma de homologação automóvel', en: 'Vehicle homologation platform' },
    sector: { pt: 'Automóvel', en: 'Automotive' },
    summary: {
      pt: 'Migração da plataforma de homologação automóvel de um PHP legado sem framework para Laravel 13 + Vue 3.',
      en: 'Migration of a vehicle homologation platform from framework-less legacy PHP to Laravel 13 + Vue 3.',
    },
    highlights: {
      pt: [
        'Arquitetura e scaffold do zero, roadmap em 10 fases convertido em backlog',
        'Pedidos de legalização, declarações e certificados com pagamentos e faturas',
        'API para parceiros com credenciais próprias e mapeamento de dados legados',
      ],
      en: [
        'Architecture and scaffold from scratch, 10 phase roadmap turned into a backlog',
        'Legalization requests, declarations and certificates with payments and invoices',
        'Partner API with its own credentials and legacy data mapping',
      ],
    },
    stack: ['Laravel 13', 'Vue 3', 'Inertia', 'shadcn-vue', 'Larastan 7', 'Pest'],
    role: { pt: 'Dev principal', en: 'Lead developer' },
    commits: 1501,
  },
  {
    name: { pt: 'Gestão de housekeeping hoteleiro', en: 'Hotel housekeeping management' },
    sector: { pt: 'Hotelaria', en: 'Hospitality' },
    summary: {
      pt: 'Plataforma de housekeeping: planejamento, execução e supervisão da limpeza e manutenção de quartos.',
      en: 'Housekeeping platform: planning, execution and supervision of room cleaning and maintenance.',
    },
    highlights: {
      pt: [
        'Escalas, turnos e plano diário com atribuição de quartos por zona',
        'Registro de evidências e discrepâncias pela equipe em campo',
        'Fechamento mensal com tabelas de valores, importações e auditoria',
      ],
      en: [
        'Rosters, shifts and daily plans with room assignment by zone',
        'Evidence and discrepancy reporting by the field team',
        'Monthly closing with fee tables, imports and audit log',
      ],
    },
    stack: ['Laravel 13', 'Vue 3', 'Inertia', 'TypeScript', 'Sail', 'Pest'],
    role: { pt: 'Dev principal', en: 'Lead developer' },
    commits: 1378,
  },
  {
    name: { pt: 'Rede de recomendações de profissionais', en: 'Professional recommendation network' },
    sector: { pt: 'Marketplace social', en: 'Social marketplace' },
    summary: {
      pt: 'Pedidos de recomendação de profissionais de confiança, partilhados no WhatsApp e respondidos de forma privada.',
      en: 'Requests for trusted professional recommendations, shared on WhatsApp and answered privately.',
    },
    highlights: {
      pt: [
        'Login sem senha com códigos de uso único',
        'Dados de contato criptografados e pesquisáveis com índices cegos',
        'Funil de eventos, notificações em lote e verificação de profissionais',
      ],
      en: [
        'Passwordless login with one time codes',
        'Encrypted, searchable contact data with blind indexes',
        'Event funnel, batched notifications and professional verification',
      ],
    },
    stack: ['Laravel 13', 'Vue 3', 'Inertia', 'Tailwind 4', 'Sail'],
    role: { pt: 'Dev principal', en: 'Lead developer' },
    commits: 1016,
  },
  {
    name: { pt: 'Guia urbano em tempo real', en: 'Real time city guide' },
    sector: { pt: 'Turismo', en: 'Tourism' },
    summary: {
      pt: 'Guia de cidade em tempo real: o pulso de cada spot, reports de 3 segundos, drops que expiram e decisões em grupo.',
      en: 'Real time city guide: each spot\'s pulse, 3 second reports, expiring drops and group decisions.',
    },
    highlights: {
      pt: [
        'Circles, listas colaborativas e sessões de decisão com votação',
        'Planos de dia, desafios do passaporte e retrospectiva anual',
        'Notificações push e snapshots do mapa ao vivo',
      ],
      en: [
        'Circles, collaborative lists and voting decision sessions',
        'Day plans, passport challenges and yearly recap',
        'Push notifications and live map snapshots',
      ],
    },
    stack: ['Laravel 13', 'Vue 3', 'Inertia 3', 'TypeScript', 'Playwright'],
    role: { pt: 'Dev principal', en: 'Lead developer' },
    commits: 897,
  },
  {
    name: { pt: 'Plataforma de clínica: formação e loja', en: 'Clinic platform: training and store' },
    sector: { pt: 'Saúde e formação', en: 'Healthcare and training' },
    summary: {
      pt: 'Nova versão do site de formação, loja, área pessoal e backoffice de uma clínica.',
      en: 'New version of a clinic\'s training site, store, customer area and back office.',
    },
    highlights: {
      pt: [
        'Inscrições em cursos, lista de espera e acesso a cursos online',
        'Loja com pagamento parcelado e faturamento sincronizado com Moloni',
        'Três áreas isoladas (público, cliente, admin) com 2FA no backoffice',
      ],
      en: [
        'Training enrollments, waitlists and online course access',
        'Store with instalment payments and invoicing synced to Moloni',
        'Three isolated areas (public, customer, admin) with back office 2FA',
      ],
    },
    stack: ['Laravel 13', 'Vue 3', 'shadcn-vue', 'MariaDB', 'Vitest', 'Playwright'],
    role: { pt: 'Dev principal', en: 'Lead developer' },
    commits: 635,
  },
  {
    name: { pt: 'SaaS de canal de denúncias', en: 'Whistleblowing SaaS' },
    sector: { pt: 'Compliance', en: 'Compliance' },
    summary: {
      pt: 'SaaS multi-tenant para gestão de denúncias corporativas, com criptografia, assinaturas e conformidade legal.',
      en: 'Multi-tenant SaaS for corporate whistleblowing, with encryption, subscriptions and legal compliance.',
    },
    highlights: {
      pt: [
        'Chaves de criptografia por tenant e anonimização de denúncias',
        'Planos e assinaturas, delegação de casos e relatórios de compliance',
        'Migração de dados do sistema antigo e padrão outbox para e-mails',
      ],
      en: [
        'Per tenant encryption keys and complaint anonymization',
        'Plans and subscriptions, case delegation and compliance reports',
        'Data migration from the old system and outbox pattern for email',
      ],
    },
    stack: ['Laravel 12', 'Vue 3', 'TypeScript', 'Tailwind 4', 'Pest'],
    role: { pt: 'Desenvolvedor', en: 'Developer' },
    commits: 539,
  },
  {
    name: { pt: 'CRM corporativo', en: 'Corporate CRM' },
    sector: { pt: 'CRM interno', en: 'Internal CRM' },
    summary: {
      pt: 'CRM da empresa, com autenticação forte e controle de acesso por perfil.',
      en: 'The company CRM, with strong authentication and role based access control.',
    },
    highlights: {
      pt: ['Login com passkeys e 2FA', 'Permissões com Spatie e validação com Zod', 'Rotas tipadas de ponta a ponta'],
      en: ['Passkey and 2FA login', 'Spatie permissions and Zod validation', 'End to end typed routes'],
    },
    stack: ['Laravel 13', 'Vue 3', 'Fortify', 'Zod', 'Wayfinder'],
    role: { pt: 'Desenvolvedor', en: 'Developer' },
    commits: 359,
  },
  {
    name: { pt: 'Plataforma base de gestão', en: 'Management platform base' },
    sector: { pt: 'Plataforma base', en: 'Base platform' },
    summary: {
      pt: 'Template Laravel + Vue reutilizável com arquitetura limpa, base para módulos de gestão da empresa.',
      en: 'Reusable Laravel + Vue template with clean architecture, the base for the company\'s management modules.',
    },
    highlights: {
      pt: [
        'Módulos de manutenção, qualidade, incidentes e RH',
        'Propostas, pedidos de cotação e chat interno',
        'Busca com Scout, permissões e monitoramento com Telescope',
      ],
      en: [
        'Maintenance, quality, incident and HR modules',
        'Proposals, requests for quotation and internal chat',
        'Scout search, permissions and Telescope monitoring',
      ],
    },
    stack: ['Laravel', 'Vue 3', 'Inertia', 'Scout', 'Spatie Permission'],
    role: { pt: 'Desenvolvedor', en: 'Developer' },
    commits: 1005,
  },
  {
    name: { pt: 'Clinic SaaS', en: 'Clinic SaaS' },
    sector: { pt: 'Projeto pessoal', en: 'Personal project' },
    summary: {
      pt: 'SaaS para clínicas com API Laravel separada e SPA Vue, rodando em Docker Compose.',
      en: 'SaaS for clinics with a standalone Laravel API and a Vue SPA, running on Docker Compose.',
    },
    highlights: {
      pt: ['Pacientes, agenda de consultas e financeiro', 'API REST + SPA com stores e services', 'PostgreSQL, Redis e Docker'],
      en: ['Patients, appointments and finance', 'REST API + SPA with stores and services', 'PostgreSQL, Redis and Docker'],
    },
    stack: ['Laravel', 'Vue 3', 'Vite', 'PostgreSQL', 'Redis', 'Docker'],
    role: { pt: 'Autor', en: 'Author' },
    personal: true,
  },
]

export const experience: { period: Localized; company: string; role: Localized; text: Localized }[] = [
  {
    period: { pt: '2026 até hoje', en: '2026 to present' },
    company: 'Inovcorp',
    role: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
    text: {
      pt: 'Desenvolvimento de plataformas Laravel + Vue para clientes em Portugal, da arquitetura ao deploy. Migrações de legado, SaaS multi-tenant e pipeline de entrega com agentes de IA.',
      en: 'Building Laravel + Vue platforms for clients in Portugal, from architecture to deploy. Legacy migrations, multi-tenant SaaS and an AI agent delivery pipeline.',
    },
  },
  {
    period: { pt: 'abr 2026 a jun 2026', en: 'Apr 2026 to Jun 2026' },
    company: 'UNIFIP Centro Universitário',
    role: { pt: 'Desenvolvedor de Software (estágio)', en: 'Software Developer (internship)' },
    text: {
      pt: 'Desenvolvimento do SIGECIPA, sistema de gestão das eleições da CIPA: interfaces em React, Next.js e TypeScript, integração com APIs REST e autenticação com JWT.',
      en: 'Built SIGECIPA, an election management system for the workplace safety committee: React, Next.js and TypeScript interfaces, REST API integration and JWT authentication.',
    },
  },
]

export const education: { course: Localized; school: string; status: Localized }[] = [
  {
    course: {
      pt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      en: 'Associate degree in Systems Analysis and Development',
    },
    school: 'UNIFIP Centro Universitário',
    status: { pt: 'ago 2023 a jun 2026 · Concluído', en: 'Aug 2023 to Jun 2026 · Completed' },
  },
]

export const ui = {
  nav: {
    about: { pt: 'Sobre', en: 'About' },
    services: { pt: 'O que faço', en: 'What I do' },
    projects: { pt: 'Projetos', en: 'Projects' },
    experience: { pt: 'Experiência', en: 'Experience' },
    contact: { pt: 'Contato', en: 'Contact' },
  },
  available: { pt: 'Disponível para novos projetos', en: 'Available for new projects' },
  ctaProjects: { pt: 'Ver projetos', en: 'See projects' },
  ctaContact: { pt: 'Falar comigo', en: 'Get in touch' },
  stackTitle: { pt: 'Stack', en: 'Stack' },
  education: { pt: 'Formação', en: 'Education' },
  projectsIntro: {
    pt: 'Produtos reais em que trabalhei. São projetos de clientes, por isso sem nomes, código ou telas internas: só o problema, o que foi feito e com o quê.',
    en: 'Real products I worked on. They are client projects, so no names, code or internal screens: just the problem, what was built and with what.',
  },
  commits: { pt: 'commits', en: 'commits' },
  personal: { pt: 'pessoal', en: 'personal' },
  contactTitle: { pt: 'Vamos construir algo?', en: 'Let\'s build something?' },
  contactText: {
    pt: 'Tem um produto para tirar do papel, um sistema antigo para modernizar ou quer trocar uma ideia sobre Laravel e Vue? Me manda uma mensagem.',
    en: 'Have a product to get off the ground, an old system to modernise, or just want to talk Laravel and Vue? Send me a message.',
  },
  copy: { pt: 'Copiar e-mail', en: 'Copy email' },
  copied: { pt: 'Copiado!', en: 'Copied!' },
  cv: { pt: 'Baixar CV', en: 'Download CV' },
  footer: { pt: 'Feito com Vue, TypeScript e Tailwind.', en: 'Built with Vue, TypeScript and Tailwind.' },
} satisfies Record<string, Localized | Record<string, Localized>>
