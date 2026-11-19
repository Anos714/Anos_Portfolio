export const site = {
  name: "Rahul Sain",
  aka: "Full Stack Developer",
  title: "Full Stack Developer — React, Node.js, TypeScript, PostgreSQL",
  summary:
    "Full stack developer with 3+ years of experience shipping production web apps and AI products end to end. Strong in React, Next.js, TypeScript, Node.js, Express, PostgreSQL and MongoDB, with hands-on Redis, Docker, AWS and LLM integration. Ships a feature from schema design to deployment and debugs it in production.",
  location: "Alwar, Rajasthan, India",
  availability: "Open to remote or relocation · Immediate joiner",
  languages: "English, Hindi",
  email: "sainrahul374@gmail.com",
  phone: "+91-9602958067",
  /** Public Cal.com event — opens the booking widget. */
  cal: "https://cal.com/rahul-sain-bgnqtj/got-a-project-in-mind",
  calLink: "rahul-sain-bgnqtj/got-a-project-in-mind",
};

/** Latest resume PDF hosted with the site, embedded on /resume. */
export const resumeUrl = "/resume/rahul-sain-resume.pdf";

export type Social = {
  label: string;
  href: string;
  /**
   * Local screenshot used for the hover preview instead of a live one.
   * LinkedIn serves a login wall to screenshot bots, so its preview is static.
   */
  image?: string;
  preview: {
    title: string;
    domain: string;
    icon: string;
  };
};

export const socials: Social[] = [
  {
    label: "X / Twitter",
    href: "https://x.com/RahulSain714",
    preview: {
      title: "Rahul Sain (@RahulSain714)",
      domain: "x.com",
      icon: "𝕏",
    },
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rahulxcode/",
    image: "/previews/linkedin.png",
    preview: {
      title: "Rahul Sain — Full Stack Developer",
      domain: "linkedin.com",
      icon: "in",
    },
  },
  {
    label: "GitHub",
    href: "https://github.com/Anos714",
    preview: {
      title: "Anos714 · GitHub",
      domain: "github.com",
      icon: "⌥",
    },
  },
  {
    label: "Medium",
    href: "https://medium.com/@rahulxcode",
    preview: {
      title: "Rahul Sain – Medium",
      domain: "medium.com",
      icon: "M",
    },
  },
  {
    label: "Email",
    href: "mailto:sainrahul374@gmail.com",
    preview: {
      title: "sainrahul374@gmail.com",
      domain: "mailto",
      icon: "@",
    },
  },
];

export const education = {
  degree: "Bachelor of Technology in Computer Science Engineering",
  university: "Lords University",
  location: "Alwar, Rajasthan",
  duration: "Expected May 2027",
  coursework: [
    "Data Structures and Algorithms",
    "System Design",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
  ],
};

export const highlights = [
  "3+ years shipping production web apps and AI products end to end — from schema design to deployment and production debugging.",
  "Strong in React, Next.js, TypeScript, Node.js, Express, PostgreSQL and MongoDB, with hands-on Redis, Docker, AWS and LLM integration.",
  "Built AI features that turn prompts into structured JSON with retry and provider fallback, plus auth, RBAC and Playwright test coverage.",
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Tools", href: "/tools" },
  { label: "Work", href: "/work" },
  { label: "Blogs", href: "/blogs" },
  { label: "Guestbook", href: "/guestbook" },
  { label: "Inspiration", href: "/inspiration" },
  { label: "Resume", href: "/resume" },
];

export const footerLinks = {
  code: {
    label: "code",
    href: "https://github.com/Anos714/Anos_Portfolio",
    preview: {
      title: "Anos714 · GitHub",
      domain: "github.com",
      icon: "⌥",
    },
  },
  credit: {
    label: "Manu Arora",
    href: "https://www.manuarora.in/",
    preview: {
      title: "Manu Arora — Developer, writer, creator.",
      domain: "manuarora.in",
      icon: "M",
    },
  },
};
