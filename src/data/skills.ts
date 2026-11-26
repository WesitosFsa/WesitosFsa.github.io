import type { Lang } from '../i18n/translations'

export interface SkillItem {
  title: string
  description: Record<Lang, string>
  imageUrl: string
  imageAlt: string
  ringClass: string
  accentClass: string
}

export const skills: SkillItem[] = [
  {
    title: 'JS / TS / React',
    description: {
      en: 'Dynamic web applications with TypeScript, JavaScript, React, HTML5, and CSS3.',
      es: 'Aplicaciones web dinámicas con TypeScript, JavaScript, React, HTML5 y CSS3.',
    },
    imageUrl: '/programacion.png',
    imageAlt: 'JavaScript / TypeScript / React',
    ringClass: 'border-[#1E352C]',
    accentClass: 'text-[#EDF2EE]',
  },
  {
    title: 'Spring Boot / Node / NestJS / PHP',
    description: {
      en: 'Scalable REST APIs and backend services using Java (Spring Boot), Express, NestJS, and PHP.',
      es: 'APIs REST y servicios backend escalables con Java (Spring Boot), Express, NestJS y PHP.',
    },
    imageUrl: '/backend.png',
    imageAlt: 'Backend Frameworks',
    ringClass: 'border-[#1E352C]',
    accentClass: 'text-[#EDF2EE]',
  },
  {
    title: 'Flutter & Ionic (Mobile / AR)',
    description: {
      en: 'Cross-platform mobile apps with interactive maps, Augmented Reality, and offline sync.',
      es: 'Aplicaciones móviles multiplataforma con mapas interactivos, realidad aumentada y sincronización offline.',
    },
    imageUrl: '/marcado.png',
    imageAlt: 'Mobile Development',
    ringClass: 'border-[#1E352C]',
    accentClass: 'text-[#EDF2EE]',
  },
  {
    title: 'MySQL, MongoDB, SQLite & Supabase',
    description: {
      en: 'Relational and NoSQL database design, cloud storage, and offline-first synchronization.',
      es: 'Diseño de bases de datos relacionales y NoSQL, almacenamiento en la nube y sincronización offline-first.',
    },
    imageUrl: '/basesdedatos.png',
    imageAlt: 'Databases',
    ringClass: 'border-[#1E352C]',
    accentClass: 'text-[#EDF2EE]',
  },
  {
    title: 'AWS, Docker & CI/CD',
    description: {
      en: 'Containerized deployments with Docker, AWS (EC2, S3), Linode, and Git-based CI/CD workflows.',
      es: 'Despliegues en contenedores con Docker, AWS (EC2, S3), Linode y flujos CI/CD basados en Git.',
    },
    imageUrl: '/docker.png',
    imageAlt: 'Cloud and Docker',
    ringClass: 'border-[#1E352C]',
    accentClass: 'text-[#EDF2EE]',
  },
  {
    title: 'Linux, Windows Server & Monitoring',
    description: {
      en: 'TCP/IP networking, Rocky Linux, Windows Server, virtualization, Grafana, and Prometheus.',
      es: 'Redes TCP/IP, Rocky Linux, Windows Server, virtualización, Grafana y Prometheus.',
    },
    imageUrl: '/apirest.png',
    imageAlt: 'Infrastructure and Systems',
    ringClass: 'border-[#1E352C]',
    accentClass: 'text-[#EDF2EE]',
  },
  {
    title: 'Java, Python, Kotlin & C++',
    description: {
      en: 'Object-oriented and systems programming for robust, maintainable software solutions.',
      es: 'Programación orientada a objetos y de sistemas para soluciones robustas y mantenibles.',
    },
    imageUrl: '/programacion2.png',
    imageAlt: 'Core Languages',
    ringClass: 'border-[#1E352C]',
    accentClass: 'text-[#EDF2EE]',
  },
  {
    title: 'Git & Agile / TDD',
    description: {
      en: 'Version control with Git/GitHub, Scrum/Agile collaboration, TDD, and pair programming.',
      es: 'Control de versiones con Git/GitHub, colaboración Scrum/Agile, TDD y pair programming.',
    },
    imageUrl: '/github.png',
    imageAlt: 'Git and Methodologies',
    ringClass: 'border-[#1E352C]',
    accentClass: 'text-[#EDF2EE]',
  },
  {
    title: 'Godot Engine (GDScript)',
    description: {
      en: 'Interactive 2D/3D game prototypes, gameplay systems, and performance optimization.',
      es: 'Prototipos de videojuegos 2D/3D interactivos, mecánicas y optimización de rendimiento.',
    },
    imageUrl: '/godot.png',
    imageAlt: 'Godot Engine',
    ringClass: 'border-[#1E352C]',
    accentClass: 'text-[#EDF2EE]',
  },
]

export interface ExperienceItem {
  role: Record<Lang, string>
  period: Record<Lang, string>
  bullets: Record<Lang, string[]>
}

export const experiences: ExperienceItem[] = [
  {
    role: {
      en: 'Systems Support Analyst — Seit Ingenieros',
      es: 'Analista de Soporte de Sistemas — Seit Ingenieros',
    },
    period: {
      en: 'Apr 2026 – Present',
      es: 'Abr 2026 – Presente',
    },
    bullets: {
      en: [
        'Administer and monitor TCP/IP networks ensuring stable, secure infrastructure connectivity.',
        'Manage Windows Server environments, virtualization technologies, and cloud services.',
        'Implement backup solutions, disaster recovery plans, and remote end-user support.',
      ],
      es: [
        'Administración y monitoreo de redes TCP/IP garantizando conectividad segura y estable.',
        'Gestión de entornos Windows Server, virtualización y servicios de computación en la nube.',
        'Implementación de backups, planes de recuperación ante desastres y soporte remoto a usuarios.',
      ],
    },
  },
  {
    role: {
      en: 'Game Jam Plus (10th Edition) — Jammer & Incubation Stage',
      es: 'Game Jam Plus (10.ª Edición) — Jammer & Fase de Incubación',
    },
    period: {
      en: '2025 – 2026',
      es: '2025 – 2026',
    },
    bullets: {
      en: [
        'Developed a 3D game prototype in Godot (GDScript) within a collaborative, iterative team.',
        'Selected for the Incubation Stage, focused on debugging and optimizing prototype performance.',
      ],
      es: [
        'Desarrollo de un prototipo de videojuego en Godot (GDScript) bajo plazos ajustados.',
        'Seleccionados para la fase de incubación, enfocados en depuración y optimización de rendimiento.',
      ],
    },
  },
  {
    role: {
      en: 'Mobile Developer — Cochasquí Archaeological Park (Thesis)',
      es: 'Desarrollador Móvil — Parque Arqueológico Cochasquí (Tesis)',
    },
    period: {
      en: '2025',
      es: '2025',
    },
    bullets: {
      en: [
        'Built a Flutter mobile app featuring interactive maps and Augmented Reality (AR) experiences.',
        'Integrated local SQLite database with Supabase for seamless offline/online synchronization.',
      ],
      es: [
        'Desarrollé una aplicación móvil en Flutter con mapas interactivos y realidad aumentada (AR).',
        'Integración de base de datos local (SQLite) con Supabase para sincronización offline/online.',
      ],
    },
  },
  {
    role: {
      en: 'Intern – Web Developer — VirtualWolf',
      es: 'Pasante – Desarrollador Web — VirtualWolf',
    },
    period: {
      en: 'Aug 2024 – Oct 2024',
      es: 'Ago 2024 – Oct 2024',
    },
    bullets: {
      en: [
        'Developed web features primarily using PHP and JavaScript for continuous platform improvement.',
        'Debugged and resolved production issues through log analysis and Git-based workflows.',
      ],
      es: [
        'Desarrollo de funcionalidades web principalmente con PHP y JavaScript.',
        'Depuración de incidentes en producción mediante análisis de logs y flujos con Git.',
      ],
    },
  },
]

export interface CertificationItem {
  title: string
  issuer: string
  logo: string
  logoBoxClass: string
  cardBorderClass: string
  date: Record<Lang, string>
  credentialId?: string
}

export const certifications: CertificationItem[] = [
  {
    title: 'CGSA - CCTV Certified General Security Associate',
    issuer: 'Hikvision',
    logo: '/logo3.png',
    logoBoxClass: 'bg-white border-[#E11D48]/60',
    cardBorderClass: 'border-[#E11D48]/35 hover:border-[#E11D48]/85',
    date: {
      en: 'Issued Jul 2026 · Expires Jul 2031',
      es: 'Emitida Jul 2026 · Expira Jul 2031',
    },
    credentialId: 'CGSA-072026-0593-04-1839',
  },
  {
    title: 'Incubation Stage Certificate - GameJamPlus 10th Edition (2025-2026)',
    issuer: 'GameJamPlus São Paulo',
    logo: '/logo1.png',
    logoBoxClass: 'bg-white border-white/60',
    cardBorderClass: 'border-white/25 hover:border-white/75',
    date: {
      en: 'Issued Feb 2026',
      es: 'Emitida Feb 2026',
    },
  },
  {
    title: 'GameJamPlus 10th Edition 2025-26 – Jammer Certificate',
    issuer: 'GameJamPlus',
    logo: '/logo2.png',
    logoBoxClass: 'bg-gradient-to-br from-[#F97316] via-[#EC4899] to-[#7C3AED] border-[#EC4899]/70',
    cardBorderClass: 'border-[#EC4899]/40 hover:border-[#F97316]/85',
    date: {
      en: 'Issued Oct 2025',
      es: 'Emitida Oct 2025',
    },
  },
  {
    title: 'INTERMEDIATE TWO 11:00-13:00 CICLO 2 2024',
    issuer: 'CEC-EPN Centro de Educación Continua EPN',
    logo: '/logo4.png',
    logoBoxClass: 'bg-[#003B71] border-[#38BDF8]/60',
    cardBorderClass: 'border-[#0284C7]/45 hover:border-[#38BDF8]/85',
    date: {
      en: 'Issued Jun 2024',
      es: 'Emitida Jun 2024',
    },
    credentialId: '137381',
  },
  {
    title: 'Formación Desarrollo Personal G3 - ONE',
    issuer: 'Alura Latam',
    logo: '/logo5.png',
    logoBoxClass: 'bg-[#000000] border-[#94A3B8]/50',
    cardBorderClass: 'border-[#64748B]/45 hover:border-[#E2E8F0]/80',
    date: {
      en: 'Issued Sep 2022',
      es: 'Emitida Sep 2022',
    },
    credentialId: 'b0844a63-ea08-4653-aec9-6094e692d9b0',
  },
  {
    title: 'Formación Principiante en Programación G3 - ONE',
    issuer: 'Alura Latam',
    logo: '/logo5.png',
    logoBoxClass: 'bg-[#000000] border-[#94A3B8]/50',
    cardBorderClass: 'border-[#64748B]/45 hover:border-[#E2E8F0]/80',
    date: {
      en: 'Issued Sep 2022',
      es: 'Emitida Sep 2022',
    },
    credentialId: 'c9c40fcb-2edd-414a-a0eb-4b4988a18466',
  },
]
