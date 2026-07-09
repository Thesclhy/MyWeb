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

const profileSignals = [
  'Software Engineer',
  'NYU Tandon',
  'Full-stack Development',
  'Applied AI',
  'Cloud Systems',
  'Mobile Development',
];

const highlights = [
  'Production-minded full-stack engineer with React, Node.js, Spring Boot, Go, PostgreSQL, and cloud deployment experience.',
  'Applied AI experience across voice assistants, RAG, LangChain, Elasticsearch, and OpenAI-powered product workflows.',
  'Mobile engineering foundation with Kotlin, Jetpack Compose, offline caching, media playback, and Android architecture.',
];

const skills = [
  { group: 'Languages', icon: Code2, items: ['Python', 'Java', 'JavaScript', 'C++', 'C', 'R'] },
  { group: 'Frontend', icon: Sparkles, items: ['React', 'Vite', 'Jetpack Compose', 'Android Jetpack'] },
  { group: 'Backend', icon: ServerCog, items: ['Node.js', 'Express.js', 'Spring Boot', 'FastAPI', 'gRPC'] },
  { group: 'AI & Data', icon: Database, items: ['LangChain', 'OpenAI APIs', 'Elasticsearch', 'MySQL', 'PostgreSQL'] },
  { group: 'Cloud & DevOps', icon: BriefcaseBusiness, items: ['AWS', 'Google Cloud', 'Docker', 'ECR', 'App Runner'] },
];

const experiences = [
  {
    role: 'Software Engineer Intern',
    company: 'PLCT Lab',
    location: 'Beijing, China',
    period: 'Jun - Aug 2025',
    points: [
      'Ported and validated a full-stack online ordering system across AWS App Runner and RISC-V virtual clusters.',
      'Built multi-architecture Docker images for x86_64 and riscv64 with Docker Buildx and AWS ECR.',
      'Optimized Spring Boot and PostgreSQL services, reducing API latency by 30% and improving throughput by 40%.',
    ],
  },
  {
    role: 'Machine Learning Engineer Intern',
    company: 'Xiaomi',
    location: 'Beijing, China',
    period: 'Jun - Aug 2024',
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
    label: 'Full-stack social platform',
    description:
      'Full-stack social platform built with Go and React, including post creation, feed generation, JWT authentication, Elasticsearch search, and OpenAI DALL-E image generation.',
    stack: ['Go', 'React', 'JWT', 'Elasticsearch', 'OpenAI'],
    metrics: ['10,000+ simulated posts', '50,000+ searchable entries', 'Sub-second search'],
  },
  {
    name: 'Agent AI',
    label: 'Document question answering',
    description:
      'RAG document question answering system using GPT-4, LangChain, Elasticsearch hybrid search, React speech recognition, and a Node.js Express backend on Google App Engine.',
    stack: ['GPT-4', 'LangChain', 'React', 'Node.js', 'Google App Engine'],
    metrics: ['500+ PDF corpus', '92% factual QA accuracy', 'Under 2s average response'],
  },
  {
    name: 'MiniSpotify',
    label: 'Android music app',
    description:
      'Android music application built with Kotlin, Jetpack Compose, MVVM, Hilt, Retrofit, Room, ExoPlayer, offline caching, and media playback.',
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Retrofit', 'ExoPlayer'],
    metrics: ['100+ song mock API', '30% better test coverage', '40% fewer repeated calls'],
  },
];

function App() {
  return (
    <main className="page-shell">
      <header className="site-header" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Hanqi Liu home">
          HL
        </a>
        <nav>
          <a href="#experience">Work</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Software Engineer | NYU Tandon</p>
          <h1>Hanqi Liu</h1>
          <p className="hero-text">
            NYU Tandon Computer Science and Mathematics student building reliable full-stack development projects,
            applied AI systems, cloud systems, and mobile applications.
          </p>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="button primary" href="/MyWeb/Hanqi_Liu_Resume.pdf" download>
              <Download size={17} aria-hidden="true" /> Resume
            </a>
            <a className="button secondary" href="mailto:hanqiliu579@gmail.com">
              <Mail size={17} aria-hidden="true" /> Email
            </a>
            <a className="button secondary" href="https://github.com/Thesclhy">
              <Code2 size={17} aria-hidden="true" /> GitHub
            </a>
            <a className="button secondary" href="https://linkedin.com/in/hanqi--liu/">
              <BriefcaseBusiness size={17} aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>

        <aside className="profile-card" aria-label="Profile snapshot">
          <div>
            <p className="eyebrow">Profile snapshot</p>
            <h2>Recruiter-ready signal for software engineering roles.</h2>
          </div>
          <div className="signal-grid">
            {profileSignals.map((signal) => (
              <span key={signal}>{signal}</span>
            ))}
          </div>
        </aside>
      </section>

      <section className="signal-strip" aria-label="Professional summary">
        {highlights.map((item) => (
          <article className="signal-item" key={item}>
            <Sparkles size={16} aria-hidden="true" />
            <p>{item}</p>
          </article>
        ))}
      </section>

      <section className="section split-section" id="experience">
        <div className="section-heading">
          <p className="eyebrow">Work experience</p>
          <h2>Internship work across production systems and applied AI.</h2>
        </div>
        <div className="timeline">
          {experiences.map((job) => (
            <article className="timeline-card" key={`${job.company}-${job.role}`}>
              <div className="timeline-head">
                <div>
                  <h3>{job.role}</h3>
                  <p>{job.company}</p>
                </div>
                <span>{job.period}</span>
              </div>
              <p className="meta">{job.location}</p>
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
        <div className="section-heading project-heading">
          <p className="eyebrow">Selected projects</p>
          <h2>Engineering projects with clear systems, product, and technical depth.</h2>
        </div>
        <div className="project-board">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-main">
                <div className="project-title-row">
                  <div>
                    <p className="project-label">{project.label}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </div>
                <p>{project.description}</p>
                <div className="stack-list" aria-label={`${project.name} technology stack`}>
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
              <div className="metric-list" aria-label={`${project.name} metrics`}>
                {project.metrics.map((metric) => (
                  <span key={metric}>{metric}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section split-section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">Technical skills</p>
          <h2>Organized by how an engineering team evaluates fit.</h2>
        </div>
        <div className="skill-matrix">
          {skills.map(({ group, icon: Icon, items }) => (
            <article className="skill-group" key={group}>
              <div className="skill-heading">
                <Icon size={18} aria-hidden="true" />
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
      </section>

      <section className="section education-contact" id="contact">
        <aside className="education-panel">
          <GraduationCap size={24} aria-hidden="true" />
          <div>
            <p className="eyebrow">Education</p>
            <h2>New York University Tandon School of Engineering</h2>
            <p>B.S. Mathematics and Computer Science</p>
            <p className="meta">Brooklyn, NY | Sep 2023 - May 2027 | GPA 3.5/4.0</p>
            <p className="coursework">
              Algorithms and Data Structures, Database Design, Object-Oriented Programming, Operating Systems, Discrete
              Mathematics
            </p>
          </div>
        </aside>

        <div className="contact-panel">
          <p className="eyebrow">Contact</p>
          <h2>Open to software engineering internship opportunities starting June 2026.</h2>
          <div className="contact-actions">
            <a className="button primary" href="mailto:hanqiliu579@gmail.com">
              <Mail size={17} aria-hidden="true" /> hanqiliu579@gmail.com
            </a>
            <a className="button secondary" href="https://linkedin.com/in/hanqi--liu/">
              <BriefcaseBusiness size={17} aria-hidden="true" /> LinkedIn
            </a>
            <a className="button secondary" href="https://github.com/Thesclhy">
              <Code2 size={17} aria-hidden="true" /> GitHub
            </a>
          </div>
        </div>
      </section>

      <footer>
        <span>Hanqi Liu</span>
        <span>React, Vite, and GitHub Pages.</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
