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
}

export interface Lab {
  title: string;
  summary: string;
  tools: string[];
  featured?: boolean;
}

const es = {
  meta: { role: 'Security Engineer', location: 'Mar del Plata, Argentina' },
  nav: [
    { id: 'perfil', label: 'Perfil' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'proyectos', label: 'Proyectos' },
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
    eyebrow: 'Perfil',
    title: 'Áreas de especialización',
    items: [
      {
        title: 'Desarrollo seguro',
        text: 'Construyo aplicaciones en las que cada persona ve y hace solo lo que le corresponde. La seguridad se piensa desde el primer día, no como un parche al final.',
      },
      {
        title: 'Arquitectura de seguridad',
        text: 'Ordeno servidores y servicios para que nada quede expuesto sin necesidad, y reviso que no haya puntos débiles conocidos.',
      },
      {
        title: 'Análisis de riesgos y costos',
        text: 'Antes de invertir, comparo opciones y costos: cuánto sale cada alternativa y qué riesgo te evita.',
      },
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
        summary: 'Proyecto de software con inteligencia artificial (computer vision).',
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
              'Optimicé el procesamiento para aprovechar la placa de video (GPU) y ganar velocidad.',
              'Armé paneles de monitoreo del sistema y una herramienta de pruebas.',
              'Configuré acceso remoto seguro a través de una conexión privada (VPN).',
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
      },
    ] as Project[],
  },
  labs: {
    eyebrow: 'Laboratorios',
    title: 'Laboratorios de ciberseguridad',
    note: 'Prácticas de la Diplomatura en Ciberseguridad (Universidad de Palermo, 2026), hechas en entornos de prueba y con informe propio. Es formación, no experiencia laboral.',
    items: [
      {
        title: 'Investigación de una computadora infectada',
        summary:
          'Analicé la memoria de una computadora infectada con un troyano bancario y reconstruí el ataque paso a paso: el PDF malicioso, la falla que aprovechó, cómo se escondió en el sistema y a qué servidor enviaba los datos. Cerré con recomendaciones para evitarlo.',
        tools: ['Volatility', 'VirusTotal', 'CVE-2007-5659'],
        featured: true,
      },
      {
        title: 'Espionaje dentro de una red',
        summary:
          'Me interpuse entre dos equipos de la misma red y leí su tráfico sin que lo notaran. Identifiqué los rastros que deja el ataque para poder detectarlo.',
        tools: ['Man-in-the-Middle', 'Ettercap', 'Wireshark'],
      },
      {
        title: 'Caída de un sitio web por saturación',
        summary:
          'Dejé fuera de servicio un servidor web agotando sus recursos, sin necesidad de saturar la conexión, y estudié cómo detectarlo a tiempo.',
        tools: ['DoS', 'GoldenEye', 'Wireshark'],
      },
      {
        title: 'Fortaleza de contraseñas',
        summary:
          'Puse a prueba contraseñas guardadas con un método antiguo. Conclusión: ese método es débil y lo que más protege es una contraseña robusta.',
        tools: ['Hashcat', 'MD5'],
      },
      {
        title: 'Reconocimiento de una red',
        summary: 'Relevé qué equipos y servicios había en una red y qué tráfico circulaba, y lo documenté en un informe.',
        tools: ['Nmap', 'Wireshark'],
      },
      {
        title: 'Riesgo, nube e inteligencia artificial',
        summary:
          'Cómo calcular cuánto puede costar un incidente para justificar la inversión en seguridad, quién es responsable de qué en la nube y qué exige la normativa del Banco Central.',
        tools: ['Zero Trust', 'NIST', 'BCRA A 7724'],
      },
    ] as Lab[],
  },
  skills: {
    eyebrow: 'Habilidades',
    title: 'Competencias técnicas',
    groups: [
      { title: 'Seguridad aplicada', items: ['OAuth2 / OpenID Connect', 'Keycloak', 'RBAC', 'Gestión de sesiones', 'Mínimo privilegio', 'Segmentación de redes', 'Escaneo de vulnerabilidades', 'VPN'] },
      { title: 'Seguridad ofensiva y forense (laboratorio)', items: ['Kali Linux', 'Nmap', 'Wireshark', 'Nessus', 'Metasploit', 'Burp Suite', 'pfSense', 'FTK Imager', 'Volatility'] },
      { title: 'Marcos y normas', items: ['OWASP Top 10', 'NIST SP 800-207', 'CISA Secure by Design', 'CSA Top Threats', 'BCRA A 7724'] },
      { title: 'Backend y datos', items: ['Java', 'Spring Boot', 'Python', 'APIs REST', 'PostgreSQL', 'MySQL', 'Kafka'] },
      { title: 'Infraestructura', items: ['Docker', 'Docker Compose', 'nginx', 'Linux', 'Grafana', 'Prometheus', 'Git'] },
      { title: 'Frontend', items: ['Angular', 'React', 'Next.js', 'TypeScript', 'Tailwind'] },
    ],
  },
  education: {
    eyebrow: 'Formación',
    title: 'Formación académica',
    items: [
      { title: 'Diplomatura en Ciberseguridad', place: 'Universidad de Palermo · Facultad de Ingeniería', period: '2026 · 96 horas', detail: 'Protección de redes, pruebas de intrusión, investigación de incidentes, seguridad en la nube e inteligencia artificial.' },
      { title: 'Técnico Universitario en Programación', place: 'Universidad Tecnológica Nacional (UTN)', period: '2024 – 2025', detail: 'Recibido en término.' },
    ],
    languages: 'Idiomas: español nativo · inglés intermedio (B1-B2), lectura técnica fluida.',
  },
  services: {
    eyebrow: 'Servicios',
    title: 'Servicios profesionales',
    text: 'Desarrollo proyectos a medida para empresas y emprendedores, con un análisis inicial sin costo y un presupuesto claro.',
    items: [
      { title: 'Desarrollo web', text: 'Rápidos, en varios idiomas y pensados para que el visitante haga lo que tiene que hacer: consultar, agendar o comprar.' },
      { title: 'Software a medida', text: 'Aplicaciones web y herramientas de gestión que reemplazan planillas, papeles y tareas manuales.' },
      { title: 'Seguridad de aplicaciones', text: 'Reviso quién puede entrar, qué puede ver cada uno y dónde están tus datos, y lo ordeno para que estén protegidos.' },
    ],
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
  ui: { menu: 'Abrir menú', lang: 'Idioma', present: 'Actualidad', back: 'Volver arriba' },
};

type Content = typeof es;

const en: Content = {
  meta: { role: 'Security Engineer', location: 'Mar del Plata, Argentina' },
  nav: [
    { id: 'perfil', label: 'Profile' },
    { id: 'experiencia', label: 'Experience' },
    { id: 'proyectos', label: 'Projects' },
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
    eyebrow: 'Profile',
    title: 'Areas of expertise',
    items: [
      {
        title: 'Secure development',
        text: 'I build applications where each person sees and does only what they should. Security is planned from the start, not patched on at the end.',
      },
      {
        title: 'Security architecture',
        text: 'I organize servers and services so nothing is exposed without need, and I check for known weak spots.',
      },
      {
        title: 'Risk and cost analysis',
        text: 'Before investing, I compare options and costs: what each alternative costs and which risk it prevents.',
      },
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
        summary: 'AI software project (computer vision).',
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
              'Optimized processing to use the graphics card (GPU) and run faster.',
              'Set up system monitoring dashboards, plus a testing tool.',
              'Configured secure remote access over a private connection (VPN).',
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
      },
    ],
  },
  labs: {
    eyebrow: 'Labs',
    title: 'Cybersecurity labs',
    note: 'Exercises from the Cybersecurity Diploma (Universidad de Palermo, 2026), done in test environments with my own reports. This is training, not work experience.',
    items: [
      {
        title: 'Investigating an infected computer',
        summary:
          'I analyzed the memory of a computer infected with a banking trojan and rebuilt the attack step by step: the malicious PDF, the flaw it exploited, how it hid in the system and which server it sent data to. Closed with recommendations to prevent it.',
        tools: ['Volatility', 'VirusTotal', 'CVE-2007-5659'],
        featured: true,
      },
      {
        title: 'Eavesdropping inside a network',
        summary:
          'I placed myself between two computers on the same network and read their traffic without them noticing. Identified the traces the attack leaves so it can be detected.',
        tools: ['Man-in-the-Middle', 'Ettercap', 'Wireshark'],
      },
      {
        title: 'Taking a website down by overload',
        summary:
          'I knocked a web server offline by exhausting its resources, without flooding the connection, and studied how to detect it in time.',
        tools: ['DoS', 'GoldenEye', 'Wireshark'],
      },
      {
        title: 'Password strength',
        summary:
          'I tested passwords stored with an outdated method. Takeaway: that method is weak and a strong password is what protects you most.',
        tools: ['Hashcat', 'MD5'],
      },
      {
        title: 'Network reconnaissance',
        summary: 'I mapped which devices and services were on a network and what traffic flowed through it, and documented it in a report.',
        tools: ['Nmap', 'Wireshark'],
      },
      {
        title: 'Risk, cloud and artificial intelligence',
        summary:
          'How to estimate what an incident could cost to justify security spending, who is responsible for what in the cloud, and what Argentine central bank regulation requires.',
        tools: ['Zero Trust', 'NIST', 'BCRA A 7724'],
      },
    ],
  },
  skills: {
    eyebrow: 'Skills',
    title: 'Technical skills',
    groups: [
      { title: 'Applied security', items: ['OAuth2 / OpenID Connect', 'Keycloak', 'RBAC', 'Session management', 'Least privilege', 'Network segmentation', 'Vulnerability scanning', 'VPN'] },
      { title: 'Offensive security and forensics (lab)', items: ['Kali Linux', 'Nmap', 'Wireshark', 'Nessus', 'Metasploit', 'Burp Suite', 'pfSense', 'FTK Imager', 'Volatility'] },
      { title: 'Frameworks and standards', items: ['OWASP Top 10', 'NIST SP 800-207', 'CISA Secure by Design', 'CSA Top Threats', 'BCRA A 7724'] },
      { title: 'Backend and data', items: ['Java', 'Spring Boot', 'Python', 'REST APIs', 'PostgreSQL', 'MySQL', 'Kafka'] },
      { title: 'Infrastructure', items: ['Docker', 'Docker Compose', 'nginx', 'Linux', 'Grafana', 'Prometheus', 'Git'] },
      { title: 'Frontend', items: ['Angular', 'React', 'Next.js', 'TypeScript', 'Tailwind'] },
    ],
  },
  education: {
    eyebrow: 'Education',
    title: 'Academic background',
    items: [
      { title: 'Cybersecurity Diploma', place: 'Universidad de Palermo · School of Engineering', period: '2026 · 96 hours', detail: 'Network protection, penetration testing, incident investigation, cloud security and artificial intelligence.' },
      { title: 'Associate Degree in Programming (Técnico Universitario en Programación)', place: 'Universidad Tecnológica Nacional (UTN)', period: '2024 – 2025', detail: 'Completed on schedule.' },
    ],
    languages: 'Languages: Spanish (native) · English intermediate (B1-B2), fluent technical reading.',
  },
  services: {
    eyebrow: 'Servicios',
    title: 'Professional services',
    text: 'I build custom projects for companies and entrepreneurs, with a free initial assessment and a clear quote.',
    items: [
      { title: 'Web development', text: 'Fast, multilingual and built so visitors do what they came for: ask, book or buy.' },
      { title: 'Custom software', text: 'Web applications and management tools that replace spreadsheets, paperwork and manual tasks.' },
      { title: 'Application security', text: 'I review who can get in, what each person can see and where your data lives, and set it up so it stays protected.' },
    ],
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
  ui: { menu: 'Open menu', lang: 'Language', present: 'Present', back: 'Back to top' },
};

export const CONTENT = { es, en };
