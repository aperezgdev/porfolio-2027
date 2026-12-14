import type { Lang } from "./ui";

interface SkillGroup {
  group: string;
  items: string[];
}

interface Education {
  title: string;
  center: string;
  period: string;
  detail?: string;
}

interface Certification {
  title: string;
  issuer: string;
  date: string;
}

interface Language {
  name: string;
  level: string;
}

interface CvContent {
  labels: {
    title: string;
    description: string;
    profile: string;
    experience: string;
    projects: string;
    skills: string;
    learning: string;
    education: string;
    certifications: string;
    languages: string;
    download: string;
    showEmail: string;
  };
  headline: string;
  location: string;
  profile: string;
  experienceHighlights: Record<string, string[]>;
  projectStack: Record<string, string>;
  skills: SkillGroup[];
  keepTogether: string[];
  learning: string[];
  education: Education[];
  certifications: Certification[];
  languages: Language[];
}

export const CV_PDF_PATHS: Record<Lang, string> = {
  es: "/cv/alex-perez-garcia-cv-es.pdf",
  en: "/cv/alex-perez-garcia-cv-en.pdf",
};

export const cv: Record<Lang, CvContent> = {
  es: {
    labels: {
      title: "Currículum",
      description:
        "Currículum de Alex Pérez García, desarrollador backend con Java y Spring Boot: experiencia, proyectos, habilidades y formación.",
      profile: "Perfil",
      experience: "Experiencia",
      projects: "Proyectos",
      skills: "Habilidades",
      learning: "Aprendiendo ahora",
      education: "Formación",
      certifications: "Cursos certificados",
      languages: "Idiomas",
      download: "Descargar PDF",
      showEmail: "Mostrar email",
    },
    headline: "Java & Spring Boot · Microservicios · APIs REST · DDD & Clean Architecture",
    location: "Bilbao, España · remoto o híbrido",
    profile:
      "Desarrollador backend con más de 4 años de experiencia en Java y Spring Boot, construyendo microservicios y aplicaciones en producción para banca y consultoría. Trabajo en equipos ágiles junto a producto y negocio, con foco en la estabilidad y la mantenibilidad.",
    experienceHighlights: {
      "BBVA Technology": [
        "Centralización del flujo de riesgo de crédito, unificando lógica dispersa: entre un 20 y un 25 % menos de errores en producción y un sistema más mantenible.",
        "Diseño y desarrollo de microservicios en Java y Spring Boot con APIs REST para sistemas bancarios de alta concurrencia en producción.",
        "Soluciones con DDD, Clean Architecture y arquitectura hexagonal; integración con Oracle y servicios internos mediante APIs REST.",
        "Code reviews, testing unitario y pipelines CI/CD (Maven, Jenkins, GitHub Actions, SonarQube) en un equipo ágil con negocio y producto.",
      ],
      "AXPE Consulting": [
        "Evolución y estabilización de aplicaciones monolíticas en Java con Spring MVC y Spring Boot en producción.",
        "Tiempos de respuesta de ~4 s a menos de 1 s en tareas críticas, optimizando consultas SQL (MySQL) y refactorizando código Java.",
        "Testing unitario con Mockito y pruebas de aceptación con Cucumber.",
      ],
    },
    projectStack: { "Porfolio y blog": "Astro · JavaScript" },
    skills: [
      { group: "Lenguajes", items: ["Java", "JavaScript"] },
      { group: "Backend", items: ["Spring Boot", "Spring MVC", "APIs REST", "Microservicios"] },
      { group: "Frontend", items: ["Astro"] },
      { group: "Arquitectura", items: ["DDD", "Clean Architecture", "Arquitectura hexagonal"] },
      { group: "Bases de datos", items: ["Oracle", "MySQL"] },
      { group: "Testing", items: ["Testing unitario", "Mockito", "Cucumber"] },
      {
        group: "CI/CD y calidad",
        items: ["Git", "Code reviews", "CI/CD", "Maven", "Jenkins", "GitHub Actions", "SonarQube"],
      },
    ],
    keepTogether: [
      "arquitectura de software",
      "diseño de sistemas",
      "riesgo de crédito",
      "testing unitario",
      "pruebas de aceptación",
      "code reviews",
    ],
    learning: [
      "Go",
      "TypeScript",
      "Arquitectura de software y diseño de sistemas",
      "IA aplicada al desarrollo",
    ],
    education: [
      {
        title: "CFGS Desarrollo de Aplicaciones Web",
        center: "IES Ataúlfo Argenta",
        period: "2020 – 2022",
        detail:
          "Proyecto final: cálculo de rutas óptimas de drones sobre parcelas agrícolas (Java, JavaScript, Leaflet).",
      },
    ],
    certifications: [
      { title: "Transacciones", issuer: "Codely", date: "oct 2025" },
      { title: "Caché", issuer: "Codely", date: "oct 2025" },
      { title: "Buenas prácticas de POO", issuer: "Codely", date: "ago 2025" },
      { title: "Testing: introducción y buenas prácticas", issuer: "Codely", date: "oct 2024" },
      { title: "API HTTP en Go con arquitectura hexagonal", issuer: "Codely", date: "oct 2024" },
      { title: "Arquitectura hexagonal", issuer: "Codely", date: "sep 2024" },
    ],
    languages: [
      { name: "Español", level: "nativo" },
      { name: "Inglés", level: "básico" },
    ],
  },
  en: {
    labels: {
      title: "Résumé",
      description:
        "Résumé of Alex Pérez García, backend developer with Java and Spring Boot: experience, projects, skills and education.",
      profile: "Profile",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      learning: "Currently learning",
      education: "Education",
      certifications: "Certified courses",
      languages: "Languages",
      download: "Download PDF",
      showEmail: "Show email",
    },
    headline: "Java & Spring Boot · Microservices · REST APIs · DDD & Clean Architecture",
    location: "Bilbao, Spain · remote or hybrid",
    profile:
      "Backend developer with 4+ years of experience in Java and Spring Boot, building microservices and production applications for banking and consulting. I work in agile teams alongside product and business, focused on stability and maintainability.",
    experienceHighlights: {
      "BBVA Technology": [
        "Centralised the credit risk flow, unifying scattered logic: 20–25% fewer production errors and a more maintainable system.",
        "Design and development of Java and Spring Boot microservices with REST APIs for high-concurrency banking systems in production.",
        "Solutions built with DDD, Clean Architecture and hexagonal architecture; integration with Oracle and internal services through REST APIs.",
        "Code reviews, unit testing and CI/CD pipelines (Maven, Jenkins, GitHub Actions, SonarQube) in an agile team with business and product.",
      ],
      "AXPE Consulting": [
        "Evolved and stabilised monolithic Java applications with Spring MVC and Spring Boot in production.",
        "Cut response times on critical tasks from ~4 s to under 1 s by optimising SQL queries (MySQL) and refactoring Java code.",
        "Unit testing with Mockito and acceptance testing with Cucumber.",
      ],
    },
    projectStack: { "Portfolio & blog": "Astro · JavaScript" },
    skills: [
      { group: "Programming", items: ["Java", "JavaScript"] },
      { group: "Backend", items: ["Spring Boot", "Spring MVC", "REST APIs", "Microservices"] },
      { group: "Frontend", items: ["Astro"] },
      { group: "Architecture", items: ["DDD", "Clean Architecture", "Hexagonal architecture"] },
      { group: "Databases", items: ["Oracle", "MySQL"] },
      { group: "Testing", items: ["Unit testing", "Mockito", "Cucumber"] },
      {
        group: "CI/CD & quality",
        items: ["Git", "Code reviews", "CI/CD", "Maven", "Jenkins", "GitHub Actions", "SonarQube"],
      },
    ],
    keepTogether: [
      "software architecture",
      "system design",
      "credit risk",
      "unit testing",
      "acceptance testing",
      "code reviews",
    ],
    learning: [
      "Go",
      "TypeScript",
      "Software architecture and system design",
      "AI-assisted development",
    ],
    education: [
      {
        title: "Higher National Diploma in Web Application Development",
        center: "IES Ataúlfo Argenta",
        period: "2020 – 2022",
        detail:
          "Final project: optimal drone route planning over agricultural plots (Java, JavaScript, Leaflet).",
      },
    ],
    certifications: [
      { title: "Transactions", issuer: "Codely", date: "Oct 2025" },
      { title: "Caching", issuer: "Codely", date: "Oct 2025" },
      { title: "OOP best practices", issuer: "Codely", date: "Aug 2025" },
      { title: "Testing: introduction and best practices", issuer: "Codely", date: "Oct 2024" },
      { title: "HTTP API in Go with hexagonal architecture", issuer: "Codely", date: "Oct 2024" },
      { title: "Hexagonal architecture", issuer: "Codely", date: "Sep 2024" },
    ],
    languages: [
      { name: "Spanish", level: "native" },
      { name: "English", level: "basic" },
    ],
  },
};
