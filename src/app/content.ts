// Todo el texto del sitio en ES/EN.
// Público: clientes freelance y reclutadores, no necesariamente técnicos → lenguaje llano.
// Los nombres de tecnologías van solo en las etiquetas (chips) y en Habilidades.
// Reglas (perfil profesional): el trabajo en relación de dependencia es confidencial —
// sin nombre de empresa, de proyecto ni tecnologías ligadas a él. Formación ≠ experiencia.

export const LINKS = {
  email: 'juanpirvaccarezza@gmail.com',
  linkedin: 'https://www.linkedin.com/in/juanpablovaccarezza/',
  // Poner la URL cuando haya repositorios públicos.
  github: null as string | null,
};

export interface Project {
  id: string;
  kind: string;
  title: string;
  period: string;
  summary: string;
  points: string[];
  stack: string[];
  link?: { label: string; url: string };
  // URL del repositorio cuando sea público; mientras tanto se muestra `repoNote`.
  repo?: string;
  repoNote?: string;
  // Reel vertical (9:16) que se muestra dentro de un celular al lado del proyecto.
  reel?: Reel;
}

export interface Reel {
  mp4: string;
  poster: string;
}

export interface Education {
  icon: 'shield' | 'code';
  highlight?: boolean;
  badge: string;
  title: string;
  place: string;
  period: string;
  stats: { value: string; label: string }[];
  modules: string[];
  detail: string;
  certificate?: { url: string; alt: string };
}

export interface Lab {
  area: string;
  title: string;
  summary: string;
  tools: string[];
  featured?: boolean;
}

const es = {
  meta: { role: 'Security Engineer', location: 'Mar del Plata, Argentina' },
  nav: [
    { id: 'perfil', label: 'Qué hago' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'formacion', label: 'Formación' },
    { id: 'laboratorios', label: 'Laboratorios' },
    { id: 'contacto', label: 'Contacto' },
  ],
  hero: {
    tagline: 'Desarrollo seguro · Arquitectura de seguridad · Análisis de riesgos y costos de infraestructura',
    intro:
      'Desarrollo sistemas web y me ocupo de que sean seguros: que solo entre quien tiene que entrar, que tus datos estén protegidos y que cada peso invertido en tecnología tenga sentido.',
    ctaPrimary: 'Ver experiencia',
    ctaSecondary: 'Contactar',
    terminal: {
      role: 'Security Engineer',
      studies: ['diplomatura-ciberseguridad (UP, 2026)', 'tecnico-programacion (UTN, 2025)'],
      status: 'construyendo sistemas seguros',
    },
  },
  pillars: {
    eyebrow: 'Qué hago',
    title: 'Servicios y especialización',
    note: 'Para empresas y emprendedores: análisis inicial sin costo y presupuesto claro.',
    items: [
      { title: 'Desarrollo web', text: 'Landing pages y sitios rápidos, en varios idiomas, pensados para que el visitante consulte, agende o compre.' },
      { title: 'Sistemas a medida', text: 'Gestión, stock y e-commerce: aplicaciones web que reemplazan planillas, papeles y tareas manuales.' },
      { title: 'Seguridad de aplicaciones', text: 'Cada persona ve y hace solo lo que le corresponde, y nada queda expuesto sin necesidad. La seguridad se piensa desde el primer día.' },
      { title: 'Análisis de riesgos y costos', text: 'Antes de invertir, comparo opciones: cuánto sale cada alternativa y qué riesgo te evita.' },
    ],
  },
  experience: {
    eyebrow: 'Experiencia',
    title: 'Experiencia profesional',
    jobs: [
      {
        role: 'Desarrollador de Software',
        company: 'Confidencial',
        period: 'Mayo 2026 – Actualidad',
        meta: 'Jornada parcial · Híbrido · Mar del Plata',
        summary: 'Desarrollo de un producto de software dentro de un equipo de tecnología.',
        blocks: [
          {
            title: 'Ciberseguridad',
            period: 'Desde octubre 2026',
            points: [
              'Diseñé e implementé cómo ingresan los usuarios al sistema: inicio de sesión seguro, con cuentas externas y permisos según el rol de cada persona.',
              'Separé los servicios internos para que solo quede expuesto lo necesario, y saqué las contraseñas y claves del código.',
              'Limité los permisos de la base de datos para que cada parte del sistema acceda solo a lo que necesita.',
              'Sumé cierre de sesión por dispositivo, recuperación de contraseña y alta de usuarios solo por invitación.',
              'Revisé el sistema en busca de vulnerabilidades conocidas y ordené qué corregir primero según su impacto.',
              'Comparé costos de servidores con mediciones propias para que el equipo decidiera con datos.',
              'Presenté la estrategia de seguridad a la dirección técnica y a clientes.',
            ],
          },
          {
            title: 'Desarrollo y plataforma',
            period: 'Mayo – octubre 2026',
            points: [
              'Empaqueté el sistema completo para que se instale igual en cualquier servidor, de forma automática.',
              'Desarrollé de punta a punta funcionalidades que conectan distintos servicios del sistema.',
              'Optimicé el rendimiento de los procesos más exigentes del sistema.',
              'Armé paneles de monitoreo del sistema y una herramienta de pruebas.',
              'Configuré accesos seguros para el equipo de trabajo.',
            ],
          },
        ],
      },
      {
        role: 'Desarrollador Freelance',
        company: 'Independiente',
        period: 'Agosto – octubre 2026',
        meta: 'Remoto',
        summary: 'Proyectos de principio a fin: entender qué necesita el cliente, presupuestar, diseñar, desarrollar y entregar.',
        blocks: [
          {
            title: '',
            period: '',
            points: [
              'Página comercial para KiwiToken, plataforma de inversión agrícola, pensada para que un visitante agende una reunión desde el celular en menos de un minuto.',
              'Sistema de control de ingresos y egresos para una empresa de construcción, que reemplazó el registro en papel y suma copias de respaldo.',
            ],
          },
        ],
      },
    ],
  },
  projects: {
    eyebrow: 'Proyectos',
    title: 'Proyectos destacados',
    items: [
      {
        id: 'inmobiliario',
        kind: 'Proyecto final · UTN',
        title: 'Sistema de gestión inmobiliaria',
        period: 'Mayo 2025 – agosto 2026',
        summary:
          'Sistema para que una inmobiliaria publique y administre sus propiedades, atienda consultas y siga las métricas de su negocio. Lo hice solo, de principio a fin, para una inmobiliaria real.',
        points: [
          'Cada usuario tiene un rol con permisos propios, que el administrador asigna desde el sistema.',
          'Contraseñas guardadas de forma segura y un inicio de sesión que no le da pistas a un atacante.',
          'Cada usuario solo puede modificar lo que le pertenece.',
          'Búsqueda con filtros, propiedades ubicadas en el mapa y panel de métricas.',
          'Documentación completa: requisitos, diseño, estimación de costos y riesgos.',
        ],
        stack: ['Java 21', 'Spring Boot 3', 'Spring Security', 'JWT', 'Angular 20', 'Tailwind', 'MySQL', 'Docker Compose'],
        repoNote: 'Repositorio público próximamente',
        reel: { mp4: 'reels/inmobiliario.mp4', poster: 'reels/inmobiliario.jpg' },
      },
      {
        id: 'kiwitoken',
        kind: 'Freelance',
        title: 'Página comercial — KiwiToken',
        period: 'Agosto 2026',
        summary:
          'Página para una plataforma de inversión agrícola, pensada para una feria internacional: el visitante escanea un código QR y agenda una reunión desde el celular.',
        points: [
          'Me encargué de todo: entender lo que necesitaban, presupuestar, diseñar, programar y publicar.',
          'Sitio en español e inglés, con agenda conectada a Google Calendar y Google Meet.',
          'Material comercial descargable en 6 idiomas.',
        ],
        stack: ['React', 'Next.js', 'Vercel'],
        link: { label: 'Ver sitio', url: 'https://kiwitoken.online/es' },
        reel: { mp4: 'reels/kiwitoken.mp4', poster: 'reels/kiwitoken.jpg' },
      },
    ] as Project[],
  },
  labs: {
    eyebrow: 'Laboratorios',
    title: 'Laboratorios de ciberseguridad',
    note: 'Prácticas de la diplomatura en entornos de prueba, con informe propio. Es formación, no experiencia laboral.',
    items: [
      { area: 'Forense', title: 'Investigación de una computadora infectada', summary: 'Reconstruí desde la memoria un ataque de troyano bancario: cómo entró, cómo se escondió y adónde enviaba los datos.', tools: ['Volatility', 'VirusTotal', 'CVE-2007-5659'], featured: true },
      { area: 'Redes', title: 'Espionaje dentro de una red', summary: 'Intercepté el tráfico entre dos equipos sin que lo notaran y documenté cómo detectarlo.', tools: ['MITM', 'Ettercap', 'Wireshark'] },
      { area: 'Ataque', title: 'Caída de un sitio por saturación', summary: 'Dejé fuera de servicio un servidor web agotando sus recursos y estudié cómo detectarlo a tiempo.', tools: ['DoS', 'GoldenEye'] },
      { area: 'Contraseñas', title: 'Fortaleza de contraseñas', summary: 'Rompí contraseñas guardadas con un método antiguo: lo que más protege es una contraseña robusta.', tools: ['Hashcat', 'MD5'] },
      { area: 'Reconocimiento', title: 'Relevamiento de una red', summary: 'Mapeé equipos, servicios y tráfico de una red y lo documenté en un informe.', tools: ['Nmap', 'Wireshark'] },
      { area: 'Riesgo', title: 'Riesgo, nube e IA', summary: 'Cuánto puede costar un incidente, quién responde por qué en la nube y qué pide el BCRA.', tools: ['Zero Trust', 'NIST', 'BCRA A 7724'] },
    ] as Lab[],
  },
  education: {
    eyebrow: 'Formación',
    title: 'Formación académica',
    lead: 'Programador recibido en la UTN y egresado de la Diplomatura en Ciberseguridad de la Universidad de Palermo.',
    items: [
      {
        icon: 'code',
        highlight: true,
        badge: 'Recibido en término · título en trámite',
        title: 'Técnico Universitario en Programación',
        place: 'Universidad Tecnológica Nacional (UTN)',
        period: '2025',
        stats: [
          { value: '1', label: 'proyecto final para un cliente real' },
        ],
        modules: [],
        detail: 'Proyecto final: sistema de gestión inmobiliaria, hecho solo y de punta a punta.',
      },
      {
        icon: 'shield',
        badge: 'Egresado · 2026',
        title: 'Diplomatura en Ciberseguridad',
        place: 'Universidad de Palermo · Facultad de Ingeniería',
        period: '2026',
        stats: [
          { value: '4', label: 'módulos' },
          { value: '6', label: 'prácticas con informe' },
        ],
        modules: ['Redes y perímetro', 'Ethical hacking', 'Forense', 'Nube, IA y gobierno'],
        certificate: { url: 'certificados/diplomatura-ciberseguridad-up.webp', alt: 'Certificado de la Diplomatura en Ciberseguridad, Universidad de Palermo' },
        detail: '',
      },
    ] as Education[],
    languagesLabel: 'Idiomas',
    languages: ['Español · nativo', 'Inglés · B1-B2, lectura técnica fluida'],
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Trabajemos juntos',
    text: 'Para oportunidades laborales, consultas o nuevos proyectos, escribime.',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    copy: 'Copiar',
    copied: 'Copiado',
  },
  ui: { menu: 'Abrir menú', lang: 'Idioma', present: 'Actualidad', back: 'Volver arriba', certificate: 'Ver certificado', close: 'Cerrar', watchReel: 'Ver reel', mute: 'Silenciar', unmute: 'Activar sonido' },
};

type Content = typeof es;

const en: Content = {
  meta: { role: 'Security Engineer', location: 'Mar del Plata, Argentina' },
  nav: [
    { id: 'perfil', label: 'What I do' },
    { id: 'experiencia', label: 'Experience' },
    { id: 'proyectos', label: 'Projects' },
    { id: 'formacion', label: 'Education' },
    { id: 'laboratorios', label: 'Labs' },
    { id: 'contacto', label: 'Contact' },
  ],
  hero: {
    tagline: 'Secure development · Security architecture · Risk and infrastructure cost analysis',
    intro:
      'I build web systems and make sure they are secure: only the right people get in, your data stays protected and every dollar spent on technology makes sense.',
    ctaPrimary: 'View experience',
    ctaSecondary: 'Get in touch',
    terminal: {
      role: 'Security Engineer',
      studies: ['cybersecurity-diploma (UP, 2026)', 'programming-associate-degree (UTN, 2025)'],
      status: 'building secure systems',
    },
  },
  pillars: {
    eyebrow: 'What I do',
    title: 'Services and expertise',
    note: 'For companies and entrepreneurs: free initial assessment and a clear quote.',
    items: [
      { title: 'Web development', text: 'Fast landing pages and websites, multilingual, built so visitors ask, book or buy.' },
      { title: 'Custom systems', text: 'Management, inventory and e-commerce: web apps that replace spreadsheets, paperwork and manual tasks.' },
      { title: 'Application security', text: 'Each person sees and does only what they should, and nothing is exposed without need. Security is planned from day one.' },
      { title: 'Risk and cost analysis', text: 'Before investing, I compare options: what each alternative costs and which risk it prevents.' },
    ],
  },
  experience: {
    eyebrow: 'Experience',
    title: 'Professional experience',
    jobs: [
      {
        role: 'Software Developer',
        company: 'Confidential',
        period: 'May 2026 – Present',
        meta: 'Part-time · Hybrid · Mar del Plata',
        summary: 'Building a software product within a technology team.',
        blocks: [
          {
            title: 'Cybersecurity',
            period: 'Since October 2026',
            points: [
              'Designed and implemented how users sign in: secure login, external accounts and permissions based on each person’s role.',
              'Separated internal services so only what is needed is exposed, and removed passwords and keys from the code.',
              'Restricted database permissions so each part of the system accesses only what it needs.',
              'Added per-device sign-out, password recovery and invitation-only user onboarding.',
              'Checked the system for known vulnerabilities and ranked what to fix first by impact.',
              'Compared server costs using my own measurements so the team could decide based on data.',
              'Presented the security strategy to technical leadership and to clients.',
            ],
          },
          {
            title: 'Development and platform',
            period: 'May – October 2026',
            points: [
              'Packaged the whole system so it installs the same way on any server, automatically.',
              'Built end-to-end features that connect different services of the system.',
              'Improved the performance of the most demanding processes in the system.',
              'Set up system monitoring dashboards, plus a testing tool.',
              'Set up secure access for the team.',
            ],
          },
        ],
      },
      {
        role: 'Freelance Developer',
        company: 'Self-employed',
        period: 'August – October 2026',
        meta: 'Remote',
        summary: 'End-to-end projects: understanding what the client needs, quoting, designing, building and delivering.',
        blocks: [
          {
            title: '',
            period: '',
            points: [
              'Sales website for KiwiToken, an agricultural investment platform, built so a visitor can book a meeting from their phone in under a minute.',
              'Income and expense tracking system for a construction company, replacing the paper ledger and adding backups.',
            ],
          },
        ],
      },
    ],
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Selected projects',
    items: [
      {
        id: 'inmobiliario',
        kind: 'Final project · UTN',
        title: 'Real estate management system',
        period: 'May 2025 – August 2026',
        summary:
          'A system for a real estate agency to publish and manage its properties, handle inquiries and track business metrics. I built it on my own, end to end, for a real agency.',
        points: [
          'Each user has a role with its own permissions, assigned by the administrator from within the system.',
          'Passwords stored securely and a login that gives attackers no clues.',
          'Users can only change what belongs to them.',
          'Search with filters, properties shown on a map and a metrics dashboard.',
          'Full documentation: requirements, design, cost estimate and risks.',
        ],
        stack: ['Java 21', 'Spring Boot 3', 'Spring Security', 'JWT', 'Angular 20', 'Tailwind', 'MySQL', 'Docker Compose'],
        repoNote: 'Public repository coming soon',
        reel: { mp4: 'reels/inmobiliario.mp4', poster: 'reels/inmobiliario.jpg' },
      },
      {
        id: 'kiwitoken',
        kind: 'Freelance',
        title: 'Sales website — KiwiToken',
        period: 'August 2026',
        summary:
          'Website for an agricultural investment platform, built for an international trade fair: visitors scan a QR code and book a meeting from their phone.',
        points: [
          'I handled everything: understanding their needs, quoting, designing, building and publishing.',
          'Spanish and English site, with booking connected to Google Calendar and Google Meet.',
          'Downloadable sales material in 6 languages.',
        ],
        stack: ['React', 'Next.js', 'Vercel'],
        link: { label: 'Visit site', url: 'https://kiwitoken.online/es' },
        reel: { mp4: 'reels/kiwitoken.mp4', poster: 'reels/kiwitoken.jpg' },
      },
    ],
  },
  labs: {
    eyebrow: 'Labs',
    title: 'Cybersecurity labs',
    note: 'Diploma exercises in test environments, each with my own report. This is training, not work experience.',
    items: [
      { area: 'Forensics', title: 'Investigating an infected computer', summary: 'Rebuilt a banking-trojan attack from memory: how it got in, how it hid and where it sent the data.', tools: ['Volatility', 'VirusTotal', 'CVE-2007-5659'], featured: true },
      { area: 'Network', title: 'Eavesdropping inside a network', summary: 'Intercepted traffic between two computers unnoticed and documented how to detect it.', tools: ['MITM', 'Ettercap', 'Wireshark'] },
      { area: 'Attack', title: 'Taking a site down by overload', summary: 'Knocked a web server offline by exhausting its resources and studied how to detect it early.', tools: ['DoS', 'GoldenEye'] },
      { area: 'Passwords', title: 'Password strength', summary: 'Cracked passwords stored with an outdated method: a strong password is what protects you most.', tools: ['Hashcat', 'MD5'] },
      { area: 'Recon', title: 'Network reconnaissance', summary: 'Mapped devices, services and traffic on a network and documented it in a report.', tools: ['Nmap', 'Wireshark'] },
      { area: 'Risk', title: 'Risk, cloud and AI', summary: 'What an incident can cost, who is responsible for what in the cloud and what Argentine banking rules require.', tools: ['Zero Trust', 'NIST', 'BCRA A 7724'] },
    ],
  },
  education: {
    eyebrow: 'Education',
    title: 'Academic background',
    lead: 'Programming graduate from UTN and Cybersecurity Diploma graduate from Universidad de Palermo.',
    items: [
      {
        icon: 'code',
        highlight: true,
        badge: 'Completed on schedule · diploma in process',
        title: 'Associate Degree in Programming',
        place: 'Universidad Tecnológica Nacional (UTN) · Técnico Universitario en Programación',
        period: '2025',
        stats: [
          { value: '1', label: 'final project for a real client' },
        ],
        modules: [],
        detail: 'Final project: real estate management system, built solo, end to end.',
      },
      {
        icon: 'shield',
        badge: 'Graduated · 2026',
        title: 'Cybersecurity Diploma',
        place: 'Universidad de Palermo · School of Engineering',
        period: '2026',
        stats: [
          { value: '4', label: 'modules' },
          { value: '6', label: 'hands-on labs with reports' },
        ],
        modules: ['Network & perimeter', 'Ethical hacking', 'Forensics', 'Cloud, AI & governance'],
        certificate: { url: 'certificados/diplomatura-ciberseguridad-up.webp', alt: 'Cybersecurity Diploma certificate, Universidad de Palermo' },
        detail: '',
      },
    ],
    languagesLabel: 'Languages',
    languages: ['Spanish · native', 'English · B1-B2, fluent technical reading'],
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's work together",
    text: 'For job opportunities, inquiries or new projects, get in touch.',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    copy: 'Copy',
    copied: 'Copied',
  },
  ui: { menu: 'Open menu', lang: 'Language', present: 'Present', back: 'Back to top', certificate: 'View certificate', close: 'Close', watchReel: 'Watch reel', mute: 'Mute', unmute: 'Unmute' },
};

export const CONTENT = { es, en };
