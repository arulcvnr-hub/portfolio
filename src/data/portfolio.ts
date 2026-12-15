export const profile = {
  name: "Arul C.", role: "Full Stack Developer", subtitle: "B.Tech Information Technology Student",
  location: "Tamil Nadu, India", email: "arulcvnr@gmail.com", phone: "+91 6380257336", phoneHref: "tel:+916380257336",
  github: "https://github.com/arulcvnr-hub", linkedin: "https://www.linkedin.com/in/arul-c-859b60381", leetcode: "https://leetcode.com/u/7sCcNQUIGj/",
  resume: "/resume/Arul_C_Resume.docx", college: "V.S.B. College of Engineering Technical Campus", studyYears: "2025–2029",
};
export const projects = [
  {
    name: "AASTA Digital Labs", category: "Business website", status: "In development · Live preview",
    description: "A business website built around responsive layouts, clear navigation and well-organized service sections. A hands-on exploration of turning a business idea into a useful web experience.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive design"],
    source: "https://github.com/arulcvnr-hub/AASTA-DIGITAL-LAB", demo: "https://arulcvnr-hub.github.io/AASTA-DIGITAL-LAB/",
  },
  {
    name: "AASTA AI", category: "Personal assistant project", status: "In development",
    description: "A personal assistant project I’m developing alongside my web development work. It brings together my interest in AI and building useful software.",
    tags: ["Personal project", "Artificial intelligence"], source: null, demo: null,
  },
] as const;
export const skills = [
  { title: "Frontend", description: "Interfaces that work across screens.", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Responsive web design"] },
  { title: "Backend & programming", description: "The logic behind the experience.", items: ["Python", "FastAPI", "Debugging", "Problem-solving"] },
  { title: "AI & security", description: "Exploring intelligent and safer tools.", items: ["AI tools", "AI integration", "Phishing detection", "URL security analysis", "Cybersecurity fundamentals"] },
  { title: "Design & developer tools", description: "From the first wireframe to a commit.", items: ["Figma", "Visual Studio Code", "Git", "GitHub", "UI development"] },
];
export const experience = {
  title: "Web Development Intern", company: "InAmigos Foundation", date: "2026", duration: "One-week internship",
  points: [
    "Developed responsive web pages using HTML, CSS and JavaScript for NGO-related projects.",
    "Created website layouts and user interface designs, including wireframes and feature sections in Figma.",
    "Worked on AI-assisted website generation and web development tasks.",
    "Collaborated with team members to complete assigned tasks within deadlines.",
  ],
};
export const workshops = [
  { title: "Full Stack Developer Internship Workshop", provider: "Nstructo", detail: "Certificate ID: IN987293926" },
  { title: "Python Basics", provider: "Unstop", detail: "Course certificate" },
  { title: "AI Tools Workshop", provider: "Be10x", detail: "August 23, 2026" },
  { title: "Debugging Workshop", provider: "Workshop", detail: "July 25, 2026" },
];
export function assetPath(path: string) { return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`; }
