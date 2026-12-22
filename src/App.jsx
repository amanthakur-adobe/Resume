import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, BriefcaseBusiness, Check, Code2, Download, Github, Layers3, Mail, MapPin, Menu, Sparkles, Terminal, X } from 'lucide-react';
import { useState } from 'react';

const skills = [
  { title: 'Languages', icon: Code2, items: ['Java', 'SQL', 'JavaScript', 'TypeScript'] },
  { title: 'Backend', icon: Layers3, items: ['Spring Boot', 'Spring JDBC', 'Spring AI', 'REST APIs', 'Microservices', 'OSGi', 'Swagger / OpenAPI'] },
  { title: 'Data & documents', icon: BriefcaseBusiness, items: ['PostgreSQL', 'MySQL', 'pgvector', 'Flyway', 'Apache PDFBox', 'PDF/A', 'AcroForms'] },
  { title: 'Testing & delivery', icon: Check, items: ['JUnit', 'Mockito', 'Integration testing', 'API testing', 'Playwright', 'Maven', 'Jenkins', 'CI/CD', 'Docker', 'Git', 'GitHub'] },
];

const impact = [
  { value: '272', label: 'merged pull requests', note: 'Across features, fixes and release engineering' },
  { value: '55', label: 'Adobe repositories', note: 'AEM Forms and Document Services' },
  { value: '5', label: 'years of experience', note: 'Java backend and enterprise applications' },
];

const work = [
  {
    number: '01', tag: 'PERSONAL PROJECT · SPRING AI', title: 'PDF Knowledge Assistant',
    text: 'Built a REST application for PDF uploads, document questions with page and chunk references, and deletion. The ingestion pipeline extracts text with PDFBox, creates overlapping page-aware chunks, and stores 768-dimensional embeddings in PostgreSQL. Retrieval uses pgvector cosine similarity and a local qwen2.5:3b model via Ollama and Spring AI. Added source validation, bounded retries, Swagger UI, Flyway, and JUnit and Mockito tests.',
    chips: ['Java 21', 'Spring Boot 4', 'Spring AI 2', 'pgvector', 'Ollama'], accent: 'mint',
  },
  {
    number: '02', tag: 'PDF · DOCUMENT SERVICES', title: 'Document processing improvements',
    text: 'Implemented configurable Web-to-PDF header positioning, improved AcroForm detection, fixed listener scripts across Linux, macOS and Windows, and added PDF/A-1b/2b/3b regression coverage and long-running PDF Generator tests.',
    chips: ['PDF/A', 'AcroForms', 'Web-to-PDF'], accent: 'blue',
  },
  {
    number: '03', tag: 'PLATFORM · RELEASE ENGINEERING', title: 'AEM Forms 6.6 migration',
    text: 'Ported 441 files during the AEM Forms 6.5 to 6.6 migration, resolved compatibility issues and backported fixes. Replaced FTP downloads in Assembler setup with an artifact resolver and refactored shared Java utilities across 49 files.',
    chips: ['AEM 6.6', 'Maven', 'Jenkins', 'CI/CD'], accent: 'amber',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <>
      <header className="nav-wrap">
        <nav className="nav shell" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">A<span>.</span></span><span className="brand-name">AMAN THAKUR<span className="brand-role">JAVA DEVELOPER | AEM DEVELOPER | AI NATIVE ENGINEER | JAVA | SPRING BOOT | AEM CLOUD SERVICE</span></span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
          <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
            <a href="#about" onClick={closeMenu}>About</a><a href="#expertise" onClick={closeMenu}>Expertise</a><a href="#work" onClick={closeMenu}>Selected work</a><a href="#experience" onClick={closeMenu}>Experience</a>
            <a className="nav-cta" href="tel:+916398913717" onClick={closeMenu}>Let’s talk <ArrowUpRight size={14}/></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero shell" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot"/> OPEN TO GOOD CONVERSATIONS</div>
            <h1>Building what’s<br/>next, <span className="serif-italic">one commit</span><br/>at a time.</h1>
            <p className="hero-sub">I’m <strong>Aman Thakur</strong> — a software engineer working at the intersection of <span>Java backend development</span>, Spring Boot, and enterprise document platforms.</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={16}/></a><a className="button button-quiet" href={`${import.meta.env.BASE_URL}Aman-Thakur-Resume.pdf`} download><Download size={15}/> Download résumé</a></div>
            <div className="hero-meta"><span><MapPin size={14}/> Noida, Uttar Pradesh, India</span><span className="meta-divider"/><a href="mailto:me.athakur03@gmail.com"><Mail size={14}/> Say hello</a><span className="meta-divider"/><a href="tel:+916398913717">+91 6398913717</a></div>
          </div>
          <div className="hero-art" aria-label="Java and AI engineering visual">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-glow"/>
            <div className="art-stamp"><span>ENGINEERING<br/>WITH INTENT</span><ArrowDownRight size={17}/></div>
            <div className="code-window"><div className="window-bar"><div className="window-dots"><i/><i/><i/></div><span>aman.java</span><span className="window-lock">● PRIVATE</span></div><div className="code-content"><div className="line"><span className="ln">01</span><span><b className="code-key">public class</b> <b className="code-name">Engineer</b> {'{'}</span></div><div className="line"><span className="ln">02</span><span>&nbsp; <b className="code-key">private final</b> String focus =</span></div><div className="line"><span className="ln">03</span><span>&nbsp;&nbsp;&nbsp; <b className="code-string">"Java × intelligent tools"</b>;</span></div><div className="line"><span className="ln">04</span><span>&nbsp;</span></div><div className="line"><span className="ln">05</span><span>&nbsp; <b className="code-key">void</b> <b className="code-fn">build</b>() {'{'}</span></div><div className="line"><span className="ln">06</span><span>&nbsp;&nbsp;&nbsp; solve(<b className="code-string">"real problems"</b>);</span></div><div className="line"><span className="ln">07</span><span>&nbsp;&nbsp;&nbsp; <b className="code-key">return</b> impact;</span></div><div className="line"><span className="ln">08</span><span>&nbsp; {'}'}</span></div><div className="line"><span className="ln">09</span><span>{'}'}</span></div></div><div className="window-footer"><span><span className="status-dot"/> READY TO SHIP</span><span>JAVA&nbsp; / &nbsp;AI</span></div></div>
            <div className="float-chip chip-ai"><span className="chip-icon"><BrainCircuit size={15}/></span><span>AI-ASSISTED<br/><b>DEVELOPMENT</b></span><span className="chip-spark"><Sparkles size={15}/></span></div>
            <div className="float-chip chip-java"><span className="java-icon">J</span><span>JAVA<br/><b>ENGINEERING</b></span></div>
            <div className="art-caption">THOUGHTFUL SYSTEMS. MEASURABLE IMPACT.</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
        </section>

        <section className="intro-section" id="about"><div className="shell intro-grid"><div className="section-kicker"><span className="kicker-index">01 /</span> A LITTLE ABOUT ME</div><div className="intro-content"><h2>Good engineering is<br/>curiosity <span className="serif-italic">made useful.</span></h2><p>I’m a backend Java developer with 5+ years of experience building and maintaining enterprise applications for Adobe AEM Forms and American Express. My work spans REST APIs, microservices, PDF processing, product migrations, and Maven and Jenkins build engineering.</p><p>Recently, I built a Spring Boot retrieval-augmented application using Spring AI, PostgreSQL and pgvector with a locally hosted language model. I write maintainable, well-tested code and collaborate through code reviews and Agile sprints.</p><a className="text-link" href="#experience">A closer look at my experience <ArrowRight size={15}/></a></div></div></section>

        <section className="impact-section"><div className="shell"><div className="impact-top"><span className="section-kicker"><span className="kicker-index">02 /</span> THE WORK, IN NUMBERS</span><span className="impact-caption">CONSISTENT CONTRIBUTIONS. BROAD PRODUCT IMPACT.</span></div><div className="impact-grid">{impact.map((item) => <div className="impact-item" key={item.value}><div className="impact-value">{item.value}<span>{item.value === '5' ? '+' : ''}</span></div><div className="impact-label">{item.label}</div><p>{item.note}</p></div>)}</div></div></section>

        <section className="expertise-section" id="expertise"><div className="shell"><div className="section-heading"><div><div className="section-kicker"><span className="kicker-index">03 /</span> WHAT I BRING</div><h2>Tools for thoughtful<br/><span className="serif-italic">problem solving.</span></h2></div><p>A hands-on toolkit shaped by shipping, testing, and supporting enterprise software.</p></div><div className="skills-grid">{skills.map(({title, icon: Icon, items}, i) => <article className="skill-card" key={title}><div className="skill-card-top"><span className="skill-icon"><Icon size={17}/></span><span className="skill-index">0{i+1}</span></div><h3>{title}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div><div className="ai-band"><div className="ai-band-icon"><BrainCircuit size={21}/></div><div className="ai-band-copy"><span className="ai-eyebrow">AI TOOLKIT</span><h3>AI Native Engineering</h3><p>GitHub Copilot · Claude · Cursor · Spring AI · Ollama · Retrieval Augmented Generation (RAG) · Embeddings · Agile/Scrum · Code Review</p></div><div className="ai-band-mark"><Sparkles size={28}/></div></div></div></section>

        <section className="work-section" id="work"><div className="shell"><div className="section-heading work-heading"><div><div className="section-kicker"><span className="kicker-index">04 /</span> SELECTED ENGINEERING WORK</div><h2>Problems solved.<br/><span className="serif-italic">Systems improved.</span></h2></div><p>A personal Spring AI project and selected contributions to Adobe AEM Forms and Document Services.</p></div><div className="work-list">{work.map((item) => <article className={`work-card ${item.accent}`} key={item.number}><div className="work-num">{item.number}</div><div className="work-body"><div className="work-tag">{item.tag}</div><h3>{item.title}</h3><p>{item.text}</p><div className="work-chips">{item.chips.map(chip => <span key={chip}>{chip}</span>)}</div></div><div className="work-arrow"><ArrowUpRight size={21}/></div></article>)}</div></div></section>

        <section className="experience-section" id="experience"><div className="shell experience-layout"><div className="experience-aside"><div className="section-kicker"><span className="kicker-index">05 /</span> THE JOURNEY</div><h2>Experience<br/>that <span className="serif-italic">adds up.</span></h2><p>Growing through challenging products, collaborative teams, and dependable delivery.</p><div className="education"><span className="education-label">EDUCATION</span><h3>B.Tech, Computer Science & Engineering</h3><p>Anand Engineering College, Uttar Pradesh Technical University · 2019</p></div><div className="education certification"><span className="education-label">CERTIFICATION</span><h3>Generative AI for Java and Spring Developers Specialization</h3><p>Coursera</p></div></div><div className="timeline"><article className="timeline-item"><div className="timeline-marker"><span/></div><div className="timeline-head"><div><span className="timeline-dates">JUL 2022 — PRESENT</span><h3>Associate Consultant (Java Developer)</h3><p className="timeline-org">ITC Infotech <span>·</span> Adobe AEM Forms</p></div><span className="timeline-now">CURRENT</span></div><p className="timeline-summary">Develop and maintain Java components for Adobe AEM Forms, with 272 merged pull requests across 55 repositories covering features, fixes, build engineering, and releases.</p><ul><li>Implemented configurable Web-to-PDF header positioning, improved AcroForm detection, and fixed cross-platform listener scripts.</li><li>Ported 441 files during the 6.5 to 6.6 migration, managed release branching and dependencies, and backported fixes.</li><li>Replaced FTP downloads with artifact resolution in Assembler setup and refactored shared Java utilities across 49 files.</li><li>Reworked Maven packaging and Jenkins pipelines for the System Readiness and Configuration Verification Tool.</li><li>Built Java clients for submission, Document of Record generation, HTTP prefill and rendering, attachments, and Form Data Model integrations.</li><li>Added PDF/A-1b/2b/3b regression coverage, stabilized conversion tests, and set up long-running PDF Generator tests.</li><li>Participate in code reviews and Agile sprint ceremonies.</li></ul><div className="timeline-skills"><span>JAVA</span><span>AEM FORMS</span><span>PDF SERVICES</span><span>CI/CD</span></div></article><article className="timeline-item"><div className="timeline-marker"><span/></div><div className="timeline-head"><div><span className="timeline-dates">JUL 2021 — JUN 2022</span><h3>Assistant System Engineer (Java Developer)</h3><p className="timeline-org">Tata Consultancy Services <span>·</span> American Express project</p></div></div><p className="timeline-summary">Supported enterprise backend applications through the full delivery lifecycle — from requirements and development to testing, deployment, and production support.</p><ul><li>Developed Java microservices and REST APIs for enterprise backend applications.</li><li>Optimized SQL queries and MySQL data-access code to improve performance.</li><li>Owned features through requirements, development, testing, deployment, and production support.</li><li>Investigated and resolved production issues with cross-functional teams using Agile/Scrum, Git, and CI/CD.</li></ul><div className="timeline-skills"><span>MICROSERVICES</span><span>REST APIs</span><span>MYSQL</span></div></article></div></div></section>

        <section className="contact-section" id="contact"><div className="shell contact-inner"><div className="section-kicker"><span className="kicker-index">06 /</span> HAVE SOMETHING IN MIND?</div><h2>Let’s make<br/>something <span className="serif-italic">matter.</span></h2><p>Good teams, interesting problems, or a conversation about Java, AI-assisted engineering, and building better software — my inbox is open.</p><a className="button button-primary contact-button" href="https://wa.me/916398913717" target="_blank" rel="noopener noreferrer">Start a conversation <ArrowUpRight size={16}/></a><div className="contact-email"><Mail size={14}/> <a href="mailto:me.athakur03@gmail.com">me.athakur03@gmail.com</a></div></div><div className="contact-orbit orbit-one"/><div className="contact-orbit orbit-two"/></section>
      </main>
      <footer className="footer"><div className="shell footer-inner"><a className="brand" href="#home"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AMAN THAKUR<span className="brand-role">JAVA DEVELOPER | AEM DEVELOPER | AI NATIVE ENGINEER | JAVA | SPRING BOOT | AEM CLOUD SERVICE</span></span></a><span className="footer-note">MADE WITH CURIOSITY & A LITTLE JAVA</span><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={13}/></a></div></footer>
    </>
  );
}

export default App;
