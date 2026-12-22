import { useState } from 'react';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen, BrainCircuit,
  Check, ChevronDown, Code2, Database, Download, FileText, Github,
  Layers3, Mail, MapPin, Menu, MessageCircle, Phone, Workflow, X
} from 'lucide-react';

const email = 'me.athakur03@gmail.com';
const phone = '+916398913717';
const linkedIn = 'https://www.linkedin.com/in/aman-thakur-856301162/';
const projectUrl = 'https://github.com/amanthakur-adobe/pdf-knowledge-assistant';
const highlights = [
  { value: '5+', label: 'Years of experience', detail: 'Enterprise Java development' },
  { value: '272', label: 'Merged pull requests', detail: 'Features, fixes and releases' },
  { value: '55', label: 'Adobe repositories', detail: 'AEM Forms and document services' },
];

const skills = [
  { title: 'Java Backend', icon: Code2, items: ['Java', 'Spring Boot', 'Spring JDBC', 'REST APIs', 'Microservices', 'OSGi', 'OpenAPI'] },
  { title: 'Adobe AEM', icon: Layers3, items: ['AEM Forms', 'Adaptive Forms', 'Sling / JCR', 'AEM Cloud Service', 'PDF/A', 'AcroForms'] },
  { title: 'AI Native Engineering', icon: BrainCircuit, items: ['Spring AI', 'Ollama', 'RAG', 'Embeddings', 'GitHub Copilot', 'Claude', 'Cursor'] },
  { title: 'Data & delivery', icon: Database, items: ['PostgreSQL', 'MySQL', 'pgvector', 'Flyway', 'JUnit', 'Mockito', 'Playwright', 'Maven', 'Jenkins', 'Docker', 'Git'] },
];

const studies = [
  {
    number: '01', title: 'AEM Forms 6.6 migration', category: 'PLATFORM ENGINEERING',
    problem: 'Move AEM Forms from 6.5 to 6.6 while keeping release branches and shared components compatible.',
    approach: 'Ported 441 files, managed release branching and dependency cleanup, resolved compatibility issues, and backported fixes.',
    result: 'Supported the version migration and kept fixes available across release lines.',
    tags: ['Java', 'AEM Forms', 'Maven', 'Jenkins'],
  },
  {
    number: '02', title: 'PDF processing improvements', category: 'DOCUMENT SERVICES',
    problem: 'Improve document handling and expand regression coverage for PDF conversion.',
    approach: 'Implemented Web-to-PDF header positioning, improved AcroForm detection, added PDF/A-1b/2b/3b coverage, and stabilized conversion tests.',
    result: 'Expanded coverage for document formats and added long-running PDF Generator tests.',
    tags: ['PDF/A', 'AcroForms', 'Web-to-PDF'],
  },
  {
    number: '03', title: 'Java form integration clients', category: 'TEST AUTOMATION',
    problem: 'Validate form workflows across AEM author and publish environments.',
    approach: 'Built reusable Java clients for submission, email, Document of Record generation, HTTP prefill and rendering, attachments, and Form Data Model integrations.',
    result: 'Provided reusable clients for integration and end-to-end validation.',
    tags: ['Java', 'REST APIs', 'Integration testing'],
  },
];

const examples = [
  { label: 'Annual leave', question: 'How many days of annual leave do employees receive per calendar year?', answer: 'Employees receive 18 days of annual leave per calendar year.', source: 'Matching excerpt · Northstar Learning sample policy' },
  { label: 'Training', question: 'What is the annual training allowance per employee?', answer: 'The annual training allowance is INR 12000 per employee after completing probation.', source: 'Matching excerpt · Northstar Learning sample policy' },
  { label: 'Missing info', question: 'What is the monthly salary paid to employees?', answer: 'I could not find the answer in the provided document passages.', source: 'Not-found response · No citations' },
];

function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Engineering focus illustration">
      <div className="visual-grid" aria-hidden="true"/>
      <div className="visual-orbit orbit-a" aria-hidden="true"/>
      <div className="visual-orbit orbit-b" aria-hidden="true"/>
      <div className="visual-orbit orbit-c" aria-hidden="true"/>
      <div className="visual-top"><span>ENGINEERING PROFILE</span><span>AT / 01</span></div>
      <div className="visual-core" aria-hidden="true"><Code2 size={56} strokeWidth={1.35}/></div>
      <div className="visual-chip visual-java"><Code2 size={15}/> Java</div>
      <div className="visual-chip visual-aem"><Layers3 size={15}/> AEM Forms</div>
      <div className="visual-chip visual-ai"><BrainCircuit size={15}/> Spring AI</div>
      <div className="visual-bottom"><span className="status-dot"/> BACKEND · DOCUMENTS · AI</div>
    </div>
  );
}

function ProjectFeature() {
  const [selected, setSelected] = useState(0);
  return (
    <article className="feature-card">
      <div className="feature-copy">
        <div className="eyebrow"><span className="tiny-line"/> FEATURED PERSONAL PROJECT</div>
        <h3>PDF Knowledge Assistant</h3>
        <p>A Spring Boot RAG application that extracts answers from uploaded text-based PDFs and returns matching page and chunk references. The chat and embedding models run locally through Ollama.</p>
        <div className="tags">{['Java 21', 'Spring Boot 4', 'Spring AI 2', 'pgvector', 'Ollama'].map(tag => <span key={tag}>{tag}</span>)}</div>
        <div className="project-actions">
          <a className="button primary" href={projectUrl} target="_blank" rel="noopener noreferrer"><Github size={16}/> View source code <ArrowUpRight size={14}/></a>
          <a className="button secondary" href={projectUrl + '#readme'} target="_blank" rel="noopener noreferrer">Setup guide <ArrowUpRight size={14}/></a>
        </div>
        <details className="project-details">
          <summary>Engineering decisions <ChevronDown size={16}/></summary>
          <p>PDFBox extracts text by page. Chunks use a maximum of 800 characters with 120 characters of overlap. PostgreSQL stores 768-dimensional embeddings with transactional writes. Document-filtered cosine search retrieves up to three chunks. Spring AI requests an extractive answer from qwen2.5:3b, and the application checks that the answer occurs in a retrieved passage. Invalid output gets one retry. Flyway manages the schema, and focused JUnit and Mockito tests cover chunking and answer handling.</p>
        </details>
      </div>
      <div className="feature-visual">
        <div className="diagram-heading"><Workflow size={17}/> Document flow</div>
        <div className="flow-diagram" aria-label="PDF extraction, embedding, retrieval and answer generation">
          {[
            ['01', 'PDFBox', 'Page-aware chunks'],
            ['02', 'Ollama', 'Local embeddings'],
            ['03', 'pgvector', 'Top 3 passages'],
            ['04', 'Spring AI', 'Extract & verify'],
          ].map(([number, title, subtitle]) => (
            <div className="flow-step" key={number}><span>{number}</span><strong>{title}</strong><small>{subtitle}</small></div>
          ))}
        </div>
        <div className="sample-box">
          <div className="sample-label"><MessageCircle size={15}/> SAMPLE INTERACTION</div>
          <div className="sample-options" aria-label="Choose a sample question">
            {examples.map((example, index) => <button key={example.question} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{example.label}</button>)}
          </div>
          <div aria-live="polite"><p className="sample-question">{examples[selected].question}</p><p>{examples[selected].answer}</p><small><FileText size={12}/> {examples[selected].source}</small></div>
          <div className="sample-note">Illustrative preview using the repository’s <a href={projectUrl + '/blob/master/evaluation/sample-policy.txt'} target="_blank" rel="noopener noreferrer">fictional evaluation policy</a>. No live model call is made.</div>
        </div>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <>
      <header className="nav-wrap">
        <nav className="nav shell" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">A<span>.</span></span><span className="brand-name">AMAN THAKUR<small>JAVA ENGINEER</small></span></a>
          <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="nav-links" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22}/> : <Menu size={22}/>}</button>
          <div id="nav-links" className={'nav-links ' + (menuOpen ? 'nav-open' : '')}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#expertise" onClick={closeMenu}>Skills</a>
            <a href="#work" onClick={closeMenu}>Projects</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a className="nav-cta" href={'tel:' + phone} onClick={closeMenu}><Phone size={15}/> Let’s talk</a>
          </div>
        </nav>
      </header>
      <main>
        <section className="hero shell" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> AMAN THAKUR</div>
            <h1>Java Developer<br/><em>& AI Native Engineer</em></h1>
            <p className="hero-sub">Building enterprise applications with Java, Spring Boot, Adobe AEM Forms, and AI-powered document processing.</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">View projects <ArrowDownRight size={17}/></a>
              <a className="button secondary" href={import.meta.env.BASE_URL + 'Aman-Thakur-Resume.pdf'} download><Download size={16}/> Download résumé</a>
              <a className="button secondary" href="#contact">Contact <ArrowRight size={16}/></a>
            </div>
            <div className="hero-meta"><MapPin size={16}/> Noida, Uttar Pradesh, India <a className="hero-social" href={linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13}/></a></div>
          </div>
          <HeroVisual/>
        </section>
        <section className="impact-section" aria-label="Career highlights">
          <div className="shell"><div className="eyebrow"><span className="tiny-line"/> CAREER HIGHLIGHTS</div>
            <div className="impact-grid">{highlights.map(item => <article className="impact-item" key={item.label}><strong>{item.value}</strong><div><h2>{item.label}</h2><p>{item.detail}</p></div></article>)}</div>
          </div>
        </section>
        <section className="section shell about" id="about">
          <div className="section-label"><span>01</span> ABOUT</div>
          <div><h2>Enterprise Java, documents & AI.</h2>
            <p>I’m Aman Thakur, a Java developer with 5+ years of experience building and maintaining enterprise applications for Adobe AEM Forms and American Express. My work spans REST APIs, microservices, PDF processing, product migrations, and Maven and Jenkins delivery.</p>
            <p>Recently, I built a Spring Boot retrieval-augmented application using Spring AI, PostgreSQL and pgvector with a locally hosted language model. I collaborate through code reviews and Agile sprints.</p>
          </div>
        </section>
        <section className="section tinted" id="expertise"><div className="shell">
          <div className="section-label"><span>02</span> WHAT I BRING</div>
          <h2>Technical skills</h2>
          <div className="skills-grid">{skills.map(({ title, icon: Icon, items }) => <article className="skill-card" key={title}><div className="skill-icon"><Icon size={21}/></div><h3>{title}</h3><div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
        </div></section>
        <section className="section shell" id="work">
          <div className="section-label"><span>03</span> SELECTED WORK</div>
          <h2>Projects & case studies</h2>
          <ProjectFeature/>
          <div className="case-heading"><h3>Adobe AEM Forms contributions</h3><p>Selected work from my enterprise experience.</p></div>
          <div className="case-list">{studies.map(study => <details className="case-card" key={study.number}>
            <summary><span className="case-number">{study.number}</span><span className="case-title"><small>{study.category}</small><strong>{study.title}</strong></span><ChevronDown size={20}/></summary>
            <div className="case-body"><p><b>Challenge</b> {study.problem}</p><p><b>Approach</b> {study.approach}</p><p><b>Outcome</b> {study.result}</p><div className="tags">{study.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
          </details>)}</div>
        </section>
        <section className="section tinted" id="experience"><div className="shell experience-layout">
          <div><div className="section-label"><span>04</span> EXPERIENCE</div><h2>Career history</h2>
            <div className="education"><BookOpen size={19}/><div><h3>Education</h3><p>B.Tech, Computer Science & Engineering</p><small>Anand Engineering College, Uttar Pradesh Technical University · 2019</small></div></div>
            <div className="education"><Check size={19}/><div><h3>Certification</h3><p>Generative AI for Java and Spring Developers Specialization</p><small>Coursera</small></div></div>
          </div>
          <div className="timeline">
            <article><div className="eyebrow">JUL 2022 – PRESENT</div><h3>Associate Consultant (Java Developer)</h3><p className="org">ITC Infotech · Client: Adobe</p>
              <p>Develop and maintain Java components for AEM Forms, contributing 272 merged pull requests across 55 repositories.</p>
              <details><summary>More contributions <ChevronDown size={15}/></summary><ul>
                <li>Reworked Maven packaging and Jenkins pipelines for the System Readiness and Configuration Verification Tool.</li>
                <li>Replaced FTP downloads with artifact resolution in Assembler setup and refactored shared Java utilities across 49 files.</li>
                <li>Fixed cross-platform listener scripts and participated in code reviews and Agile sprints.</li>
              </ul></details>
            </article>
            <article><div className="eyebrow">JUL 2021 – JUN 2022</div><h3>Assistant System Engineer (Java Developer)</h3><p className="org">Tata Consultancy Services · Client: American Express</p>
              <p>Built and supported enterprise backend applications for the American Express project.</p>
              <details><summary>More contributions <ChevronDown size={15}/></summary><ul>
                <li>Developed microservices and REST APIs in Java for enterprise backend applications.</li>
                <li>Optimized SQL queries and MySQL data-access code to improve application performance.</li>
                <li>Owned features end to end through requirements, development, testing, deployment, and production support.</li>
                <li>Investigated and resolved production issues, collaborating across teams to keep releases stable in an Agile/Scrum environment using Git and CI/CD.</li>
              </ul></details>
            </article>
          </div>
        </div></section>
        <section className="section shell contact" id="contact">
          <div className="section-label"><span>05</span> CONTACT</div>
          <h2>Let’s connect.</h2><p>For Java, AEM and AI engineering opportunities, get in touch.</p>
          <div className="hero-actions">
            <a className="button primary" href={'mailto:' + email}><Mail size={17}/> Email me</a>
            <a className="button secondary" href={'tel:' + phone}><Phone size={16}/> Call me</a>
            <a className="button secondary" href="https://wa.me/916398913717" target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/> WhatsApp <ArrowUpRight size={14}/></a>
            <a className="button secondary" href={linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14}/></a>
            <a className="button secondary" href="https://github.com/amanthakur-adobe/Resume" target="_blank" rel="noopener noreferrer"><Github size={17}/> Portfolio source <ArrowUpRight size={14}/></a>
          </div>
          <a className="email-text" href={'mailto:' + email}>{email}</a>
        </section>
      </main>
      <footer><div className="shell footer-inner"><span>© Aman Thakur</span><a href="#home">Back to top <ArrowUpRight size={14}/></a></div></footer>
    </>
  );
}

export default App;
