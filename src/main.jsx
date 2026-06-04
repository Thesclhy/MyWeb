import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  Download,
  GraduationCap,
  Mail,
  ServerCog,
  Sparkles,
} from 'lucide-react';
import './styles.css';

const skills = [
  { group: 'Languages', icon: Code2, items: ['Python', 'Java', 'JavaScript', 'C++', 'C', 'R'] },
  { group: 'Frameworks', icon: ServerCog, items: ['React', 'Node.js', 'Spring Boot', 'Express.js', 'Android Jetpack', 'LangChain'] },
  { group: 'Data & Cloud', icon: Database, items: ['MySQL', 'PostgreSQL', 'AWS', 'Google Cloud', 'Docker', 'Elasticsearch'] },
];

const experiences = [
  {
    role: 'Software Engineer Intern',
    company: 'PLCT Lab',
    meta: 'Beijing, China | Jun - Aug 2025',
    points: [
      'Ported and validated a full-stack online ordering system across AWS App Runner and RISC-V virtual clusters.',
      'Built multi-architecture Docker images for x86_64 and riscv64 with Docker Buildx and AWS ECR.',
      'Optimized Spring Boot and PostgreSQL services, reducing API latency by 30% and improving throughput by 40%.',
    ],
  },
  {
    role: 'Machine Learning Engineer Intern',
    company: 'Xiaomi',
    meta: 'Beijing, China | Jun - Aug 2024',
    points: [
      'Contributed to Xiaomi Auto in-vehicle voice assistant work across wake word, ASR, NLU, and TTS modules.',
      'Designed FastAPI and gRPC microservices for independent voice-module deployment and real-time communication.',
      'Implemented offline-first caching for common in-car queries, reducing average latency by 35% in weak connectivity.',
    ],
  },
];

const projects = [
  {
    name: 'SocialAI',
    label: 'AI-enhanced social network',
    description:
      'Go and React social platform with post creation, feed generation, JWT authentication, Elasticsearch search, and OpenAI DALL-E image generation.',
    metrics: ['10,000+ simulated posts', '50,000+ searchable entries', 'Sub-second search'],
  },
  {
    name: 'MiniSpotify',
    label: 'Android music application',
    description:
      'Native Kotlin app using Jetpack Compose, MVVM, Hilt, Retrofit, Room, and ExoPlayer for a smooth streaming and offline favorites experience.',
    metrics: ['100+ song mock API', '30% better test coverage', '40% fewer repeated calls'],
  },
  {
    name: 'Agent AI',
    label: 'Document Q&A with voice interface',
    description:
      'RAG system using GPT-4, LangChain, Elasticsearch hybrid search, React speech recognition, and a Node.js Express backend on Google App Engine.',
    metrics: ['500+ PDF corpus', '92% factual QA accuracy', 'Under 2s average response'],
  },
];

const highlights = [
  'Full-stack systems across React, Go, Node.js, Spring Boot, and cloud platforms.',
  'Machine learning product work with voice assistants, RAG, OpenAI APIs, and LangChain.',
  'Mobile engineering with Kotlin, Jetpack Compose, offline caching, and media playback.',
];

function App() {
  return (
    <main>
      <header className="site-header" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Hanqi Liu home">
          HL
        </a>
        <nav>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Software engineer | CS and mathematics at NYU</p>
          <h1>Hanqi Liu builds reliable software across web, AI, cloud, and mobile.</h1>
          <p className="hero-text">
            Computer Science and Mathematics student at NYU Tandon with hands-on engineering experience in full-stack products,
            machine learning systems, Android applications, and cloud deployments.
          </p>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="button primary" href="/MyWeb/Hanqi_Liu_Resume.pdf" download>
              <Download size={18} aria-hidden="true" /> Resume
            </a>
            <a className="button secondary" href="mailto:hanqiliu579@gmail.com">
              <Mail size={18} aria-hidden="true" /> Email
            </a>
            <a className="icon-button" href="https://linkedin.com/in/hanqi--liu/" aria-label="LinkedIn profile">
              <BriefcaseBusiness size={20} aria-hidden="true" />
            </a>
            <a className="icon-button" href="https://github.com/Thesclhy" aria-label="GitHub profile">
              <Code2 size={20} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Abstract technical workspace illustration">
          <img src="/MyWeb/hero-technology.png" alt="Abstract software architecture panels with cloud, AI, and mobile interface elements" />
        </div>
      </section>

      <section className="summary-section" aria-label="Professional summary">
        {highlights.map((item) => (
          <article className="summary-item" key={item}>
            <Sparkles size={18} aria-hidden="true" />
            <p>{item}</p>
          </article>
        ))}
      </section>

      <section className="section two-column" id="experience">
        <div className="section-heading">
          <p className="eyebrow">Experience</p>
          <h2>Internship work across production systems and applied AI.</h2>
        </div>
        <div className="timeline">
          {experiences.map((job) => (
            <article className="timeline-card" key={`${job.company}-${job.role}`}>
              <div className="timeline-title">
                <BriefcaseBusiness size={20} aria-hidden="true" />
                <div>
                  <h3>{job.role}</h3>
                  <p>{job.company}</p>
                </div>
              </div>
              <p className="meta">{job.meta}</p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading compact">
          <p className="eyebrow">Selected projects</p>
          <h2>Systems that connect product experience with practical engineering depth.</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-topline">
                <span>{project.label}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="metric-list">
                {project.metrics.map((metric) => (
                  <span key={metric}>{metric}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section skills-education" id="skills">
        <div className="skills-panel">
          <div className="section-heading compact">
            <p className="eyebrow">Technical skill</p>
            <h2>Comfortable from interface polish to backend deployment.</h2>
          </div>
          <div className="skill-groups">
            {skills.map(({ group, icon: Icon, items }) => (
              <article className="skill-group" key={group}>
                <div className="skill-heading">
                  <Icon size={20} aria-hidden="true" />
                  <h3>{group}</h3>
                </div>
                <div className="chips">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
        <aside className="education-panel">
          <GraduationCap size={28} aria-hidden="true" />
          <p className="eyebrow">Education</p>
          <h2>New York University Tandon School of Engineering</h2>
          <p>B.S. Mathematics and Computer Science</p>
          <p className="meta">Brooklyn, NY | Sep 2023 - May 2027 | GPA 3.5/4.0</p>
          <p className="coursework">Algorithms and Data Structures, Database Design, Object-Oriented Programming, Operating Systems, Discrete Mathematics</p>
        </aside>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Open to software engineering internship opportunities starting June 2026.</h2>
        </div>
        <div className="contact-actions">
          <a className="button primary" href="mailto:hanqiliu579@gmail.com">
            <Mail size={18} aria-hidden="true" /> hanqiliu579@gmail.com
          </a>
          <a className="button secondary" href="https://linkedin.com/in/hanqi--liu/">
            <BriefcaseBusiness size={18} aria-hidden="true" /> LinkedIn
          </a>
          <a className="button secondary" href="https://github.com/Thesclhy">
            <Code2 size={18} aria-hidden="true" /> GitHub
          </a>
        </div>
      </section>

      <footer>
        <span>Hanqi Liu</span>
        <span>Built with React, Vite, and GitHub Pages.</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
