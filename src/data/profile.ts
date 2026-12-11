export const ABOUT = {
  name: "Alfatta Rezqa",
  fullName: "Alfatta Rezqa Winnersyah",
  jobTitle: "Frontend & Software Developer",
  description:
    "Alfatta Rezqa is a frontend and software developer with 8+ years of experience building high-quality web software, currently working on Ajaib Terminal.",
};

export const techStacks = [
  "Vue.js",
  "Nuxt",
  "React",
  "Next.js",
  "Tauri",
  "Rust",
  "Flutter",
  "Nest",
  "Express",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Redis",
  "SQLite",
  "Docker",
  "Git",
];

export interface Project {
  id: string;
  name: string;
  windowTitle: string;
  eyebrow: string;
  description: string;
  technologies: string[];
  links: { label: string; href: string }[];
  image?: { src: string; alt: string; width: number; height: number };
}

export const featuredProject: Project = {
  id: "ajaib-terminal",
  name: "Ajaib Terminal",
  windowTitle: "ajaib-terminal.app",
  eyebrow: "Built with the Ajaib team",
  description:
    "Contributing to Ajaib’s cross-platform desktop stock trading app, with customizable multi-panel layouts and real-time market monitoring.",
  technologies: ["React", "Tauri", "Rust", "WebSocket"],
  links: [
    { label: "Explore Ajaib Terminal", href: "https://ajaib.co.id/terminal" },
  ],
  // Generated retro illustration; prompt and source PNG live in src/assets.
  image: {
    src: "/img/ajaib-terminal-pixel.webp",
    alt: "Pixel-art illustration of a retro trading workstation with a chart, order book, and keyboard",
    width: 1536,
    height: 1024,
  },
};

export const sideProjects: Project[] = [
  {
    id: "pixrelay",
    name: "PixRelay",
    windowTitle: "pixrelay.project",
    eyebrow: "A small tool. A useful job.",
    description:
      "A fast and efficient image processing service that resizes images from any URL without manually downloading and uploading them.",
    technologies: ["Image processing", "Docker", "API"],
    links: [
      {
        label: "Docker Hub",
        href: "https://hub.docker.com/r/alfatta/pixrelay",
      },
      { label: "GitHub", href: "https://github.com/alfatta/pixrelay" },
    ],
  },
];

interface SocialContact {
  id: string;
  label: string;
  handle: string;
  description: string;
  href: `https://${string}`;
}

interface EmailContact {
  href: `mailto:${string}`;
  handle: string;
}

export const emailContact: EmailContact = {
  href: "mailto:hello@alfatta.dev",
  handle: "hello@alfatta.dev",
};

export const socialLinks: SocialContact[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/alfattarezqa",
    handle: "alfattarezqa",
    description: "Work, experience, and professional connections.",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/alfatta",
    handle: "alfatta",
    description: "Code, side projects, and things I'm building.",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/alfattarezqa",
    handle: "alfattarezqa",
    description: "A little life beyond the keyboard.",
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com/alfattarezqa",
    handle: "alfattarezqa",
    description: "Thoughts, updates, and conversations.",
  },
];
