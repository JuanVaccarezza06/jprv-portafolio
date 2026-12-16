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
  // Versión liviana y sin sonido (360x640) para el celular de la tarjeta.
  card: string;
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
  meta: { role: 'Desarrollador de software', roleShort: 'Desarrollador de software', location: 'Mar del Plata, Argentina' },
  nav: [
    { id: 'perfil', label: 'A qué me dedico' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'formacion', label: 'Formación' },
    { id: 'laboratorios', label: 'Laboratorios' },
    { id: 'contacto', label: 'Contacto' },
  ],
  hero: {
    tagline: 'Páginas web · Sistemas a medida · Seguridad informática',
    intro:
      'Desarrollo páginas web y sistemas a medida para empresas y emprendedores, con la seguridad como prioridad: que solo acceda quien corresponde, que la información esté protegida y que cada peso invertido en tecnología tenga sentido.',
    ctaPrimary: 'Ver experiencia',
    ctaSecondary: 'Contactar',
    terminal: {
      role: 'desarrollador-de-software',
      studies: ['diplomatura-ciberseguridad (UP, 2026)', 'tecnico-programacion (UTN, 2025)'],
      status: 'construyendo sistemas seguros',
    },
  },
  pillars: {
    eyebrow: 'A qué me dedico',
    title: 'Servicios y especialización',
    note: 'Para empresas y emprendedores: análisis inicial sin costo y presupuesto claro.',
    items: [
      { title: 'Desarrollo web', text: 'Landing pages y sitios rápidos, en varios idiomas, pensados para que el visitante consulte, agende o compre.' },
      { title: 'Sistemas a medida', text: 'Gestión, stock y e-commerce: aplicaciones web que reemplazan planillas, papeles y tareas manuales.' },
      { title: 'Seguridad informática', text: 'Protejo tu web o tu sistema: cada persona ve y hace solo lo que le corresponde, y nada queda expuesto sin necesidad.' },
      { title: 'Asesoramiento antes de invertir', text: 'Te ayudo a decidir: cuánto sale cada alternativa, qué conviene y qué riesgos te evita.' },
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
        summary: 'Desarrollo de un sistema de visión por computadora con arquitectura de microservicios, dentro de un equipo de tecnología.',
        blocks: [
          {
            title: 'Ciberseguridad',
            period: 'Desde octubre 2026',
            points: [
              'Diseñé e implementé cómo ingresan los usuarios al sistema: inicio de sesión seguro, con cuentas externas y permisos según el rol de cada persona.',
              'Dejé ocultas las partes internas del sistema para que solo se vea lo necesario, y guardé las contraseñas y claves en un lugar seguro.',
              'Limité los permisos de la base de datos para que cada parte del sistema acceda solo a lo que necesita.',
              'Sumé cierre de sesión por dispositivo, recuperación de contraseña y alta de usuarios solo por invitación.',
              'Busqué fallas de seguridad conocidas y ordené cuáles corregir primero según el daño que podían causar.',
              'Comparé costos de servidores con mediciones propias para que el equipo decidiera con datos.',
              'Presenté la estrategia de seguridad a la dirección técnica y a clientes.',
            ],
          },
          {
            title: 'Desarrollo e infraestructura',
            period: 'Mayo – octubre 2026',
            points: [
              'Empaqueté el sistema completo para que se instale igual en cualquier servidor, de forma automática.',
              'Desarrollé funcionalidades de punta a punta en una arquitectura de microservicios que se comunican por eventos.',
              'Optimicé el procesamiento de imágenes para aprovechar la placa de video (GPU).',
              'Armé pantallas para ver en todo momento cómo funciona el sistema, y una herramienta para probarlo.',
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
              'Página comercial para KiwiToken, plataforma de inversión agrícola, pensada para que el visitante conozca el proyecto y agende una reunión desde el celular.',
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
        repo: 'https://github.com/JuanVaccarezza06/sullivanmor-websystem',
        reel: { mp4: 'reels/inmobiliario.mp4', card: 'reels/inmobiliario-card.mp4', poster: 'reels/inmobiliario.jpg' },
      },
      {
        id: 'kiwitoken',
        kind: 'Freelance',
        title: 'Página comercial — KiwiToken',
        period: 'Agosto 2026',
        summary:
          'Página para una plataforma de inversión agrícola: presenta el proyecto, permite descargar el material comercial y agendar una videollamada con el equipo.',
        points: [
          'Me encargué de todo: entender lo que necesitaban, presupuestar, diseñar, programar y publicar.',
          'Sitio en español e inglés, con agenda conectada a Google Calendar y Google Meet.',
          'Material comercial descargable en 6 idiomas.',
        ],
        stack: ['React', 'Next.js', 'Vercel'],
        link: { label: 'Ver sitio', url: 'https://kiwitoken.online/es' },
        reel: { mp4: 'reels/kiwitoken.mp4', card: 'reels/kiwitoken-card.mp4', poster: 'reels/kiwitoken.jpg' },
      },
    ] as Project[],
  },
  labs: {
    eyebrow: 'Laboratorios',
    title: 'Laboratorios de ciberseguridad',
    note: 'Prácticas de la Diplomatura en Ciberseguridad en entornos controlados. Cada una está documentada en un informe técnico propio con la metodología, los hallazgos y cómo detectar o prevenir el ataque.',
    items: [
      { area: 'Forense', title: 'Análisis forense de memoria: troyano bancario', summary: 'Análisis de un volcado de memoria de un equipo comprometido: identificación de los procesos maliciosos, del vector de infección (PDF malicioso, CVE-2007-5659), de las técnicas de ocultamiento y de las conexiones usadas para exfiltrar datos.', tools: ['Volatility', 'VirusTotal', 'CVE-2007-5659'], featured: true },
      { area: 'Redes', title: 'Man-in-the-Middle por ARP spoofing', summary: 'Envenenamiento de las tablas ARP de dos equipos para interceptar su tráfico de forma transparente, análisis de la captura e indicadores para detectar el ataque en la red.', tools: ['MITM', 'Ettercap', 'Wireshark'] },
      { area: 'Disponibilidad', title: 'Denegación de servicio sobre un servidor web', summary: 'Saturación de un servidor HTTP por agotamiento de conexiones hasta dejarlo fuera de servicio, y análisis de los patrones de tráfico que permiten detectarlo y mitigarlo.', tools: ['DoS', 'GoldenEye'] },
      { area: 'Contraseñas', title: 'Cracking de hashes MD5', summary: 'Recuperación de contraseñas almacenadas con MD5 usando Hashcat, y conclusiones sobre algoritmos de hash obsoletos y políticas de contraseñas.', tools: ['Hashcat', 'MD5'] },
      { area: 'Reconocimiento', title: 'Reconocimiento y relevamiento de red', summary: 'Descubrimiento de hosts, escaneo de puertos y enumeración de servicios, complementado con captura de tráfico. Resultados consolidados en un informe.', tools: ['Nmap', 'Wireshark'] },
      { area: 'Gobierno y riesgo', title: 'Riesgo, nube e IA', summary: 'Cuantificación del impacto económico de un incidente, modelo de responsabilidad compartida en la nube, arquitectura Zero Trust según NIST SP 800-207 y requisitos regulatorios del BCRA (Com. A 7724).', tools: ['Zero Trust', 'NIST', 'BCRA A 7724'] },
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
  cv: { label: 'Descargar CV', url: 'cv/CV-Juan-Pablo-Vaccarezza-ES.pdf' },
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
  meta: { role: 'Software Developer', roleShort: 'Software Developer', location: 'Mar del Plata, Argentina' },
  nav: [
    { id: 'perfil', label: 'What I do for a living' },
    { id: 'experiencia', label: 'Experience' },
    { id: 'proyectos', label: 'Projects' },
    { id: 'formacion', label: 'Education' },
    { id: 'laboratorios', label: 'Labs' },
    { id: 'contacto', label: 'Contact' },
  ],
  hero: {
    tagline: 'Websites · Custom systems · Cybersecurity',
    intro:
      'I build websites and custom systems for companies and entrepreneurs, with security as a priority: only the right people have access, information stays protected and every dollar spent on technology makes sense.',
    ctaPrimary: 'View experience',
    ctaSecondary: 'Get in touch',
    terminal: {
      role: 'software-developer',
      studies: ['cybersecurity-diploma (UP, 2026)', 'programming-associate-degree (UTN, 2025)'],
      status: 'building secure systems',
    },
  },
  pillars: {
    eyebrow: 'What I do for a living',
    title: 'Services and expertise',
    note: 'For companies and entrepreneurs: free initial assessment and a clear quote.',
    items: [
      { title: 'Web development', text: 'Fast landing pages and websites, multilingual, built so visitors ask, book or buy.' },
      { title: 'Custom systems', text: 'Management, inventory and e-commerce: web apps that replace spreadsheets, paperwork and manual tasks.' },
      { title: 'Cybersecurity', text: 'I protect your website or system: each person sees and does only what they should, and nothing is exposed without need.' },
      { title: 'Advice before you invest', text: 'I help you decide: what each option costs, what makes sense and which risks it prevents.' },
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
        summary: 'Building a computer vision system with a microservices architecture, within a technology team.',
        blocks: [
          {
            title: 'Cybersecurity',
            period: 'Since October 2026',
            points: [
              'Designed and implemented how users sign in: secure login, external accounts and permissions based on each person’s role.',
              'Kept the internal parts of the system hidden so only what is needed is visible, and stored passwords and keys somewhere safe.',
              'Restricted database permissions so each part of the system accesses only what it needs.',
              'Added per-device sign-out, password recovery and invitation-only user onboarding.',
              'Looked for known security flaws and ranked which to fix first by the damage they could cause.',
              'Compared server costs using my own measurements so the team could decide based on data.',
              'Presented the security strategy to technical leadership and to clients.',
            ],
          },
          {
            title: 'Development and infrastructure',
            period: 'May – October 2026',
            points: [
              'Packaged the whole system so it installs the same way on any server, automatically.',
              'Built end-to-end features in an event-driven microservices architecture.',
              'Optimized image processing to take advantage of the graphics card (GPU).',
              'Built screens to see at any time how the system is running, plus a tool to test it.',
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
              'Sales website for KiwiToken, an agricultural investment platform, built so visitors can learn about the project and book a meeting from their phone.',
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
        repo: 'https://github.com/JuanVaccarezza06/sullivanmor-websystem',
        reel: { mp4: 'reels/inmobiliario.mp4', card: 'reels/inmobiliario-card.mp4', poster: 'reels/inmobiliario.jpg' },
      },
      {
        id: 'kiwitoken',
        kind: 'Freelance',
        title: 'Sales website — KiwiToken',
        period: 'August 2026',
        summary:
          'Website for an agricultural investment platform: it presents the project and lets visitors download the sales material and book a video call with the team.',
        points: [
          'I handled everything: understanding their needs, quoting, designing, building and publishing.',
          'Spanish and English site, with booking connected to Google Calendar and Google Meet.',
          'Downloadable sales material in 6 languages.',
        ],
        stack: ['React', 'Next.js', 'Vercel'],
        link: { label: 'Visit site', url: 'https://kiwitoken.online/es' },
        reel: { mp4: 'reels/kiwitoken.mp4', card: 'reels/kiwitoken-card.mp4', poster: 'reels/kiwitoken.jpg' },
      },
    ],
  },
  labs: {
    eyebrow: 'Labs',
    title: 'Cybersecurity labs',
    note: 'Hands-on exercises from the Cybersecurity Diploma, run in controlled environments. Each one is documented in my own technical report covering methodology, findings and how to detect or prevent the attack.',
    items: [
      { area: 'Forensics', title: 'Memory forensics: banking trojan', summary: 'Analysis of a memory dump from a compromised host: identifying the malicious processes, the infection vector (malicious PDF, CVE-2007-5659), the hiding techniques and the connections used to exfiltrate data.', tools: ['Volatility', 'VirusTotal', 'CVE-2007-5659'], featured: true },
      { area: 'Network', title: 'Man-in-the-Middle via ARP spoofing', summary: 'Poisoned the ARP tables of two hosts to transparently intercept their traffic, analyzed the capture and defined indicators to detect the attack on the network.', tools: ['MITM', 'Ettercap', 'Wireshark'] },
      { area: 'Availability', title: 'Denial of service against a web server', summary: 'Overloaded an HTTP server by exhausting its connections until it went down, and analyzed the traffic patterns that allow detecting and mitigating it.', tools: ['DoS', 'GoldenEye'] },
      { area: 'Passwords', title: 'Cracking MD5 hashes', summary: 'Recovered passwords stored as MD5 hashes with Hashcat, with conclusions on obsolete hashing algorithms and password policies.', tools: ['Hashcat', 'MD5'] },
      { area: 'Recon', title: 'Network reconnaissance and survey', summary: 'Host discovery, port scanning and service enumeration, complemented by traffic capture. Results consolidated in a report.', tools: ['Nmap', 'Wireshark'] },
      { area: 'Governance & risk', title: 'Risk, cloud and AI', summary: 'Quantifying the financial impact of an incident, the cloud shared responsibility model, Zero Trust architecture per NIST SP 800-207 and Argentine central bank (BCRA) requirements (Com. A 7724).', tools: ['Zero Trust', 'NIST', 'BCRA A 7724'] },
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
  cv: { label: 'Download resume', url: 'cv/CV-Juan-Pablo-Vaccarezza-EN.pdf' },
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
