export const profile = {
  name: "Ahmad Fajar Asrori",
  role: "Full Stack Developer",
  email: "hello@ahmadfajar.dev",
  location: "Indonesia",
};

export const navLinks = [
  { id: "about", label: "Tentang" },
  { id: "skills", label: "Skill" },
  { id: "projects", label: "Proyek" },
  { id: "contact", label: "Kontak" },
];

export const socials = {
  github: "https://github.com/username",
  linkedin: "https://www.linkedin.com/in/username",
};

export const skillGroups = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend",
    description: "Antarmuka interaktif, cepat, dan nyaman dipakai.",
    icon: "frontend",
    items: ["React", "TypeScript", "JavaScript", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend",
    description: "API yang rapi, autentikasi yang benar, data yang aman.",
    icon: "backend",
    items: ["Node.js", "Express", "REST API", "PostgreSQL", "Prisma", "MySQL"],
  },
  {
    id: "tools",
    index: "03",
    title: "Tools & Quality",
    description: "Kolaborasi rapi dan kode yang tetap sehat.",
    icon: "tools",
    items: ["Git", "GitHub", "Docker", "Vite", "Vitest", "Figma"],
  },
];

export const projects = [
  {
    id: 1,
    title: "NusaKart",
    category: "Aplikasi web",
    description:
      "Aplikasi untuk mengelola kartu digital dalam satu tempat: login aman, ringkasan aktivitas, dan pengelolaan data yang mudah dipakai.",
    tech: ["React", "TypeScript", "PostgreSQL"],
    repo: "#",
  },
  {
    id: 2,
    title: "Command Desk",
    category: "Dashboard",
    description:
      "Dashboard operasional tim dengan data terpusat, filter cepat, dan tampilan yang membantu memantau pekerjaan sehari-hari.",
    tech: ["React", "Node.js", "REST API"],
    repo: "#",
  },
  {
    id: 3,
    title: "Portofolio Ini",
    category: "Situs web",
    description:
      "Situs portofolio yang saya buat sendiri dengan React dan Vite: ringan, responsif, dan tanpa beban berlebih.",
    tech: ["React", "Vite", "CSS"],
    repo: "#",
  },
  {
    id: 4,
    title: "API Starter",
    category: "Template",
    description:
      "Template backend REST dengan struktur folder jelas, validasi, dan konfigurasi environment agar memulai proyek baru lebih cepat.",
    tech: ["Node.js", "Express", "Prisma"],
    repo: "#",
  },
];
