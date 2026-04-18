export const profile = {
  name: "David Elias Varela",
  shortName: "David Varela",
  initials: "DV",
  role: "Analista en Ciberseguridad",
  roleQualifier: "(en formación)",
  location: "Argentina",
  timezone: "GMT-3",
  status: "disponible para entrevistas",
  email: "vareladavid893@gmail.com",
  github: "https://github.com/Davidvare",
  githubUser: "Davidvare",
  linkedin: "https://www.linkedin.com/in/david-varela-8956b93b6",
  // reemplazar por "/profile.jpg" cuando David aporte la foto real
  photo: "/profile.svg",
};

export const nav = [
  { label: "sobre", href: "#sobre" },
  { label: "stack", href: "#stack" },
  { label: "trabajo", href: "#trabajo" },
  { label: "servicios", href: "#servicios" },
  { label: "formación", href: "#formacion" },
  { label: "contacto", href: "#contacto" },
];

export const techStack = [
  {
    category: "lenguajes",
    index: "L.01",
    items: [
      { name: "Python", meta: "inicial", status: "learning" },
      { name: "SQL", meta: "queries · schema", status: "ok" },
      { name: "Bash / Linux", meta: "CLI · scripts", status: "ok" },
    ],
  },
  {
    category: "formación activa",
    index: "F.02",
    items: [
      { name: "Fundamentos de redes", meta: "TCP/IP · OSI", status: "learning" },
      { name: "Linux CLI", meta: "filesystem · permisos", status: "learning" },
      { name: "SIEM & triage", meta: "logs · alertas", status: "learning" },
    ],
  },
  {
    category: "herramientas",
    index: "H.03",
    items: [
      { name: "Google Workspace", meta: "colaboración", status: "ok" },
      { name: "VirtualBox", meta: "laboratorios aislados", status: "ok" },
      { name: "Git", meta: "control de versiones", status: "ok" },
    ],
  },
  {
    category: "liderazgo",
    index: "S.04",
    items: [
      { name: "Gestión de equipos", meta: "+4 años", status: "ok" },
      { name: "Optimización de procesos", meta: "playbooks · SOPs", status: "ok" },
      { name: "Comunicación", meta: "es · es-ar", status: "ok" },
    ],
  },
] as const;

export const featured = {
  code: "P.01",
  name: "Peluquería Veintitrés",
  tagline: "plataforma de gestión de citas y ecommerce para un salón de belleza",
  description:
    "Aplicación web full-stack para administrar reservas, asignar empleados según servicio, controlar tiempos por cita y gestionar un módulo de comercio electrónico propio para productos del salón.",
  bullets: [
    "Reservas con duración variable según servicio",
    "Asignación automática de empleados disponibles",
    "Módulo e-commerce con carrito y checkout",
    "Autenticación JWT y roles diferenciados",
  ],
  stack: ["NestJS", "PostgreSQL", "TypeORM", "Docker"],
  repo: "https://github.com/Davidvare",
  demo: "https://salonveintitres.com.ar",
  status: "en producción",
};

export const services = [
  { n: "01", title: "APIs REST y GraphQL", meta: "diseño · versionado · docs" },
  { n: "02", title: "Autenticación y autorización", meta: "JWT · roles · sesiones" },
  { n: "03", title: "Diseño y optimización de bases de datos", meta: "migraciones · índices" },
  { n: "04", title: "Pipelines DevOps CI/CD", meta: "GitHub Actions" },
  { n: "05", title: "Entornos dockerizados", meta: "compose · multi-stage" },
  { n: "06", title: "Web scraping y automatización", meta: "Python · cron" },
  { n: "07", title: "Monitoreo y alertas", meta: "uptime · logs · triage" },
];

export const education = [
  {
    code: "E.01",
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Google · Coursera",
    period: "2026 — en curso",
    status: "cursando",
    bullets: [
      "Fundamentos de ciberseguridad",
      "Redes, Linux y SQL",
      "Detección y respuesta a incidentes",
      "Automatización con Python",
    ],
  },
];

export const experience = [
  {
    code: "W.01",
    title: "Líder de equipo & Gestión administrativa",
    issuer: "Veintitrés Salón",
    period: "2022 — presente",
    status: "en curso",
    bullets: [
      "Liderazgo operativo de equipo y turnos",
      "Gestión administrativa y de proveedores",
      "Estrategia de proyectos y optimización de procesos",
    ],
  },
  {
    code: "W.02",
    title: "Reparación y mantenimiento de equipos",
    issuer: "Freelance",
    period: "2020 — presente",
    status: "activo",
    bullets: [
      "Diagnóstico y reparación de hardware",
      "Resolución de incidencias de software",
      "Soporte a usuarios finales",
    ],
  },
];

export const pythonSnippet = `# vigilia.py — detecta autenticaciones fallidas por IP
from collections import defaultdict
from pathlib import Path

intentos = defaultdict(int)
for linea in Path("/var/log/auth.log").read_text().splitlines():
    if "Failed password" in linea:
        ip = linea.split("from ")[1].split()[0]
        intentos[ip] += 1

# top 5 IPs con más intentos
for ip, n in sorted(intentos.items(), key=lambda x: -x[1])[:5]:
    print(f"{n:>4}  {ip}")
`;
