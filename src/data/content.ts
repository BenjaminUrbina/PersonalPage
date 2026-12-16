// Las imágenes van en /public/photos y se referencian como "/photos/archivo.jpg".

export type Project = {
  title: string;
  description: string;
  tech: string[];
  image?: string;
  demo?: string;
  repo?: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  highlights: string[];
  photos?: { src: string; caption: string }[];
};

export type Link = {
  label: string;
  url: string;
};

export type Technologies = {
  icon: string;
  alt: string;
  name: string;
};

export const profile = {
  name: "Benjamín Urbina",
  role: "Ingeniero en Computación · Desarrollador de Software",
  location: "La Serena, Chile",
  tagline:
    "Desarrollo backend, bases de datos y pipelines de datos confiables con Python, Django y PostgreSQL.",
  bio: [
    "Soy Ingeniero en Computación de la Universidad de La Serena, con experiencia en desarrollo backend, modelado de bases de datos relacionales y monitoreo de información. Trabajo con Python, Django, PostgreSQL y Docker en entornos Linux para construir soluciones confiables y automatizadas.",
  ],
  avatar: "",
  cv: "",
  email: "benjaurbinn@gmail.com",
};

export const socials = [
  {
    name: "GitHub",
    url: "https://github.com/BenjaminUrbina",
    icon: "/photos/icons/github-svgrepo-com.svg",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/benjaminurbina00098",
    icon: "/photos/icons/linkedin-svgrepo-com.svg",
  },
];

// Opcional: deja el arreglo vacío y la lista de links no se mostrará.
export const links: Link[] = [
  /*   { label: "Pronto Setup...", url: "#" },
  { label: "Pronto.... Cartitas Magic...", url: "#" }, */
];

export const technologies: Technologies[] = [
  {
    icon: "/photos/icons/rust_icon.svg",
    alt: "Rust programming icon",
    name: "Rust",
  },
  {
    icon: "/photos/icons/python-svgrepo-com.svg",
    alt: "Python programing icon",
    name: "Python",
  },
  { icon: "/photos/icons/docker.svg", alt: "Docker Icon", name: "Docker" },
  { icon: "/photos/icons/grafana.svg", alt: "Grafana Icon", name: "Grafana" },
  { icon: "/photos/icons/reactjs.svg", alt: "React Icon", name: "React" },
  {
    icon: "/photos/icons/tauri-dark.svg",
    alt: "Tauri Icon",
    name: "Tauri",
  },
];

export const projects: Project[] = [
  {
    title: "Departamento Matemática ULS",
    description:
      "Renovación de la página web del Departamento de Matemáticas de la Universidad de La Serena: interfaz responsiva con componentes reutilizables y navegación modernizada.",
    tech: ["React", "Supabase"],
    image: "/photos/projects/depaMate.webp",
    //demo: "#",
    repo: "https://github.com/BenjaminUrbina/DepartamentoDeMatematica-React",
  },
  {
    title: "Pipeline de datos operacionales",
    description:
      "Scripts modulares tipo ETL para extraer, limpiar y transformar datos tabulares y series temporales, con visualizaciones reproducibles para análisis y reportes técnicos.",
    tech: ["Python", "Pandas", "NumPy"],
    //repo: "#",
  },
  {
    title: "Monitoreo IoT de invernadero",
    description:
      "Sistema con ESP32 y sensores que registra variables ambientales y las muestra en gráficos para seguir las condiciones del invernadero.",
    tech: ["ESP32", "Python", "IoT"],
  },
];

export const experience: Experience[] = [
  {
    company: "NSF NOIRLab",
    role: "Ingeniero de Software Junior",
    period: "sep. 2026 — nov. 2026",
    highlights: [
      "Desarrollé y mantuve pipelines en Python y SQL para la ingesta y validación de series temporales astronómicas (estaciones SQM y TESS).",
      "Diseñé dashboards, mapas y visualizaciones con Grafana para analizar la calidad del cielo nocturno.",
      "Automaticé el procesamiento de datos en Linux para el monitoreo de contaminación lumínica.",
    ],
  },
  {
    company: "NSF NOIRLab",
    role: "Ingeniero de Desarrollo de Software",
    period: "ene. 2026 — jun. 2026",
    highlights: [
      "Diseñé y modelé bases de datos relacionales en PostgreSQL para sistemas internos.",
      "Desarrollé servicios backend y endpoints REST con Python y Django para integrar datos entre plataformas.",
      "Implementé dashboards en Grafana para el monitoreo continuo de métricas y datos operacionales.",
      "Configuré y desplegué servicios con Docker en servidores Linux.",
    ],
    photos: [
      // { src: "/photos/equipo.jpg", caption: "Offsite con el equipo" },
    ],
  },
  {
    company: "Trabajo independiente",
    role: "Desarrollador de Software / IoT",
    period: "2024",
    highlights: [
      "Sistema de monitoreo de invernadero con Raspberry Pi y sensores, desde la captura de datos hasta su visualización.",
    ],
  },
];
