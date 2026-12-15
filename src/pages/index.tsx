import { useState, type ReactNode } from "react";
import { Code2, Mail, MapPin, Download, Braces, Terminal, Cpu, Layers, GraduationCap, Briefcase, Award, Copy, Check, Phone, ExternalLink, BookOpen } from "lucide-react";
import { Github, Linkedin } from "@/components/SocialIcons";
import Container from "@/components/Container";
import HeroVisual from "@/components/HeroVisual";
import { assetPath, experience, profile, projects, skills, workshops } from "@/data/portfolio";
const skillIcons = [Code2, Terminal, Cpu, Layers];
function External({ href, children, className = "text-link" }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}
function SectionHeading({ label, title, description }: { label: string; title: ReactNode; description?: string }) {
  return <div className="section-heading"><span className="eyebrow">{label}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}
export default function Home() {
  const [copied, setCopied] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setCopyMessage("Email address copied."); window.setTimeout(() => { setCopied(false); setCopyMessage(""); }, 3000); }
    catch { setCopyMessage("You can select and copy the email address above."); }
  }
  return <Container>
    <section id="home" className="hero"><div className="hero-glow" aria-hidden="true" /><div className="shell hero-grid">
      <div className="hero-copy"><div className="hero-tags"><span>Python</span><span>JavaScript</span><span>React.js</span></div>
        <h1><span className="hero-greeting">Hello, I’m</span><span className="name-gradient">Arul C.</span></h1>
        <p className="hero-role">Full Stack Developer <span>& IT Student</span></p><p className="hero-description">Turning curiosity into code. I’m exploring full-stack development and artificial intelligence through hands-on projects.</p>
        <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my projects</a><a className="button button-outline" href={assetPath(profile.resume)} download><Download size={18} />Download résumé</a></div>
        <div className="hero-meta"><span><MapPin size={16} />{profile.location}</span><span className="meta-separator" aria-hidden="true" /><span>B.Tech IT · Class of 2029</span></div>
        <div className="social-row"><External href={profile.github} className="social-link"><Github size={18} />GitHub</External><External href={profile.linkedin} className="social-link"><Linkedin size={18} />LinkedIn</External><External href={profile.leetcode} className="social-link"><Code2 size={19} />LeetCode</External></div>
      </div>
      <HeroVisual />
    </div><div className="shell hero-bottom"><span>CODE WITH PURPOSE. LEARN BY BUILDING.</span><a href="#about">Discover my journey <span className="scroll-symbol" aria-hidden="true" /></a></div></section>

    <section id="about" className="section shell about-section"><div className="about-intro"><span className="eyebrow">A little about me</span><h2>Curious mind.<br /><span className="muted-heading">Practical approach.</span></h2></div><div className="about-copy"><p className="lead">I’m a developer in the making, learning to turn ideas into useful digital experiences.</p><p>I’m pursuing a B.Tech in Information Technology at <strong>{profile.college}</strong>, with expected graduation in 2029. My toolkit includes Python, JavaScript, HTML, CSS, React.js and FastAPI.</p><p>From responsive websites to AI tools, I enjoy learning by building. My internship at InAmigos Foundation gave me hands-on experience with web pages, Figma wireframes and collaborating on real assignments.</p><div className="about-facts"><div><span>Currently studying</span><strong>B.Tech · Information Technology</strong></div><div><span>Currently building</span><strong>AASTA Digital Labs & AASTA AI</strong></div></div></div></section>

    <section id="projects" className="section projects-section"><div className="shell"><div className="heading-with-link"><SectionHeading label="Selected work" title={<>Ideas taking <span className="text-gradient">shape.</span></>} description="A look at what I’m building, experimenting with and learning along the way." /><External href={profile.github} className="button button-outline"><Github size={18} />View GitHub</External></div>
      <div className="projects-grid">{projects.map((project, index) => <article className="project-card" key={project.name}><div className={`project-art ${index === 0 ? "labs-art" : "ai-art"}`} aria-hidden="true">
        {index === 0 ? <><div className="labs-grid" /><span className="art-topline">CREATE. AUTOMATE. GROW.</span><div className="labs-wordmark"><span>AASTA</span><small>DIGITAL LABS</small></div><div className="art-bottomline"><span>DESIGN</span><span>DEVELOPMENT</span><span>DIGITAL</span></div></> : <><div className="ai-orb"><div className="orb-core"><Braces size={48} strokeWidth={1.3} /></div></div><span className="ai-wordmark">AASTA <em>AI</em></span><span className="ai-art-caption">A PERSONAL ASSISTANT PROJECT</span></>}
      </div><div className="project-content"><div className="project-meta"><span>{project.category}</span><span className="project-status">{project.status}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.demo && <External href={project.demo}><ExternalLink size={16} />Live preview</External>}{project.source && <External href={project.source}><Github size={17} />Source code</External>}{!project.demo && <span className="project-in-progress"><BookOpen size={17} />Currently exploring and developing</span>}</div></div></article>)}</div>
    </div></section>

    <section id="skills" className="section shell"><SectionHeading label="My toolkit" title={<>The skills behind<br />the <span className="text-gradient">build.</span></>} description="A growing foundation in development, design and emerging technology." />
      <div className="skills-grid">{skills.map((group, index) => { const Icon = skillIcons[index] ?? Code2; return <article className="skill-group" key={group.title}><span className="skill-icon"><Icon size={23} strokeWidth={1.6} /></span><h3>{group.title}</h3><p>{group.description}</p><div className="tag-list">{group.items.map(skill => <span key={skill}>{skill}</span>)}</div></article>; })}</div><div className="soft-skills"><span>How I work</span><p>Problem-solving & analytical thinking <b>·</b> Team collaboration <b>·</b> Communication <b>·</b> Time management <b>·</b> Adaptability</p></div>
    </section>

    <section id="journey" className="section journey-section"><div className="shell"><SectionHeading label="Learning in motion" title={<>My journey <span className="text-gradient">so far.</span></>} description="Building a foundation through education, practical experience and continuous learning." />
      <div className="journey-grid"><div className="experience-column"><h3 className="column-label"><Briefcase size={20} />Experience</h3><article className="experience-card"><div className="entry-meta"><span>{experience.date}</span><span>{experience.duration}</span></div><h4>{experience.title}</h4><p className="organization">{experience.company}</p><ul>{experience.points.map(point => <li key={point}>{point}</li>)}</ul></article></div><div className="education-column"><h3 className="column-label"><GraduationCap size={22} />Education</h3><article className="education-card"><span className="education-years">{profile.studyYears}</span><h4>Bachelor of Technology</h4><p className="degree-subject">Information Technology</p><p className="college-name">{profile.college}</p><div className="education-footer"><GraduationCap size={18} />Expected graduation · 2029</div></article><div className="learning-quote"><Code2 size={22} /><p>Every project is a chance to learn something new.</p></div></div></div>
      <div className="workshops-header"><h3>Certifications & workshops</h3><span>Keeping the learning going.</span></div><div className="workshops-grid">{workshops.map(item => <article className="workshop" key={item.title}><Award size={22} /><div><span className="workshop-provider">{item.provider}</span><h4>{item.title}</h4><p>{item.detail}</p></div></article>)}</div>
    </div></section>

    <section id="contact" className="section shell contact-section"><div className="contact-panel"><div className="contact-glow" aria-hidden="true" /><span className="eyebrow">Have an idea? Let’s talk.</span><h2>Good things start<br />with a <span className="text-gradient">conversation.</span></h2><p>Interested in web development, AI or a collaborative project?<br className="desktop-break" /> I’d love to connect and exchange ideas.</p><div className="contact-email-row"><a href={`mailto:${profile.email}`} className="contact-email"><Mail size={25} />{profile.email}</a><button className="icon-button copy-email" onClick={() => void copyEmail()} aria-label={copied ? "Email copied" : "Copy email address"}>{copied ? <Check size={20} /> : <Copy size={20} />}</button></div><span className="copy-status" role="status" aria-live="polite">{copyMessage}</span><div className="contact-links"><External href={profile.github}><Github size={18} />GitHub</External><External href={profile.linkedin}><Linkedin size={18} />LinkedIn</External><External href={profile.leetcode}><Code2 size={18} />LeetCode</External><a href={profile.phoneHref} className="text-link"><Phone size={17} />{profile.phone}</a></div></div></section>
  </Container>;
}
