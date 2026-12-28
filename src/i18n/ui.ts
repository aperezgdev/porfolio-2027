export const languages = { es: "Español", en: "English" } as const;
export type Lang = keyof typeof languages;
export const languageCodes = Object.keys(languages) as Lang[];

export const ui = {
  es: {
    seo: {
      title: "Alex Pérez García · Backend Developer",
      description:
        "Portfolio de Alex Pérez García, desarrollador backend con Java y Spring que explora Go y TypeScript. Proyectos, experiencia y blog sobre desarrollo de software.",
    },
    nav: { label: "Principal", blog: "Blog" },
    theme: { toggle: "Cambiar tema" },
    hero: {
      hi: "Hola, soy",
      role: "Backend Developer",
      bio: "Más de 4 años creando aplicaciones web con Java y Spring. Ahora exploro Golang y TypeScript.",
      cv: "CV",
      email: "Email",
    },
    experience: {
      title: "Experiencia",
      items: [
        {
          company: "BBVA Technology",
          period: "nov 2023 – presente",
          role: "Backend Developer",
          text: "Microservicios con Java y Spring centrados en rendimiento y escalabilidad. Diseño y construyo APIs REST.",
        },
        {
          company: "AXPE Consulting",
          period: "jun 2022 – nov 2023",
          role: "Backend Developer",
          text: "Mantenimiento y desarrollo en Java con Spring Boot, sobre todo monolitos, y algo de ayuda en el front.",
        },
      ],
    },
    projects: {
      title: "Proyectos",
      code: "Código",
      posts: "Artículos",
      soon: "Próximamente",
      items: [
        {
          id: "porfolio",
          name: "Porfolio y blog",
          text: "Mi sitio personal, donde comparto experiencia, proyectos y lo que voy aprendiendo.",
          tech: "Astro",
          href: "https://github.com/aperezgdev/porfolio-2027",
          demo: "https://aperezg.dev/",
          image: "/projects/porfolio-blog",
          imageAlt: "Captura de la página de inicio del portfolio",
          soon: false,
        },
        {
          id: "comanda",
          name: "Comanda",
          text: "Sistema de pedidos para restaurante: una mesa compartida entre varios comensales, con servicios de pedidos, cocina y analítica comunicados por eventos, y un frontal mínimo para probarlo.",
          tech: "Go",
          href: "",
          demo: "",
          image: "",
          imageAlt: "",
          soon: true,
        },
      ],
    },
    blog: {
      title: "Blog",
      description:
        "Artículos de Alex Pérez García sobre desarrollo backend, arquitectura de software, diseño de sistemas e IA aplicada al desarrollo.",
      empty: "Todavía no hay entradas. Pronto.",
      filterLabel: "Filtrar por proyecto",
      filterAll: "Todos",
      sort: {
        label: "Ordenar por",
        date: "Fecha",
        length: "Lectura",
        newest: "más recientes primero",
        oldest: "más antiguos primero",
        shortest: "más cortos primero",
        longest: "más largos primero",
      },
      all: "Ir al blog",
      back: "Volver",
      readTime: "min de lectura",
      updated: "Última actualización:",
      latest: "Últimos artículos",
      viewAll: "Ver todos",
      viewAllCount: "Ver los {n} artículos",
    },
    notFound: {
      title: "Página no encontrada",
      text: "La página que buscas no existe o se ha movido.",
      home: "Volver al inicio",
      blog: "Ir al blog",
    },
    slotMachine: {
      label: "Tragaperras secreta",
      intro: "¡Te sabes el código! Ahí va una tirada.",
      spinning: "Rrrrrrrr…",
      suspense: "Espera, espera…",
      win: "¡Premio! Hoy invita la casa.",
      lose: ["¡Uy, casi! Otra.", "Gana la casa. De momento.", "En mi máquina funcionaba…"],
      soundOn: "Sonido: sí",
      soundOff: "Sonido: no",
      spin: "Tirar otra vez",
      close: "Cerrar",
    },
  },
  en: {
    seo: {
      title: "Alex Pérez García · Backend Developer",
      description:
        "Portfolio of Alex Pérez García, a backend developer working with Java and Spring and exploring Go and TypeScript. Projects, experience and a software development blog.",
    },
    nav: { label: "Main", blog: "Blog" },
    theme: { toggle: "Toggle theme" },
    hero: {
      hi: "Hi, I'm",
      role: "Backend Developer",
      bio: "4+ years building web applications with Java and Spring. Now exploring Golang and TypeScript.",
      cv: "CV",
      email: "Email",
    },
    experience: {
      title: "Experience",
      items: [
        {
          company: "BBVA Technology",
          period: "Nov 2023 – present",
          role: "Backend Developer",
          text: "Microservices with Java and Spring focused on performance and scalability. I design and build REST APIs.",
        },
        {
          company: "AXPE Consulting",
          period: "Jun 2022 – Nov 2023",
          role: "Backend Developer",
          text: "Maintenance and development in Java with Spring Boot, mostly monoliths, with occasional front-end help.",
        },
      ],
    },
    projects: {
      title: "Projects",
      code: "Code",
      posts: "Posts",
      soon: "Coming soon",
      items: [
        {
          id: "porfolio",
          name: "Portfolio & blog",
          text: "My personal site, where I share experience, projects and what I'm learning.",
          tech: "Astro",
          href: "https://github.com/aperezgdev/porfolio-2027",
          demo: "https://aperezg.dev/",
          image: "/projects/porfolio-blog",
          imageAlt: "Screenshot of the portfolio home page",
          soon: false,
        },
        {
          id: "comanda",
          name: "Comanda",
          text: "Restaurant ordering system: a shared table with several diners, ordering, kitchen and analytics services communicating through events, and a minimal front end to try it out.",
          tech: "Go",
          href: "",
          demo: "",
          image: "",
          imageAlt: "",
          soon: true,
        },
      ],
    },
    blog: {
      title: "Blog",
      description:
        "Posts by Alex Pérez García about backend development, software architecture, system design and AI in software development.",
      empty: "No posts yet. Soon.",
      filterLabel: "Filter by project",
      filterAll: "All",
      sort: {
        label: "Sort by",
        date: "Date",
        length: "Length",
        newest: "newest first",
        oldest: "oldest first",
        shortest: "shortest first",
        longest: "longest first",
      },
      all: "Go to the blog",
      back: "Back",
      readTime: "min read",
      updated: "Last updated:",
      latest: "Latest posts",
      viewAll: "View all",
      viewAllCount: "See all {n} posts",
    },
    notFound: {
      title: "Page not found",
      text: "The page you're looking for doesn't exist or has moved.",
      home: "Back to home",
      blog: "Go to the blog",
    },
    slotMachine: {
      label: "Secret slot machine",
      intro: "You know the code! Here goes a spin.",
      spinning: "Rrrrrrrr…",
      suspense: "Wait for it…",
      win: "Jackpot! This one's on the house.",
      lose: ["Ooh, so close! Again.", "The house wins. For now.", "It worked on my machine…"],
      soundOn: "Sound: on",
      soundOff: "Sound: off",
      spin: "Spin again",
      close: "Close",
    },
  },
} as const;

export type Project = (typeof ui)[Lang]["projects"]["items"][number];
export const projectIds = ui.es.projects.items.map(({ id }) => id);
export type ExperienceEntry = (typeof ui)[Lang]["experience"]["items"][number];
