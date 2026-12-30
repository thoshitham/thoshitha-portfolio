import React, { useState } from "react";
import {
  ArrowDown, ArrowUpRight, BrainCircuit, BriefcaseBusiness, Code2, Cpu,
  Database, Download, ExternalLink, Github, GraduationCap, Linkedin,
  Mail, MapPin, Menu, MessageCircle, Monitor, Phone, Send, ShieldCheck,
  Sparkles, X, BookOpen, Award, ChevronRight, Terminal, ChartNoAxesCombined
} from "lucide-react";

const profile = "/assets/thoshitha-profile.webp";
const links = {
  linkedin: "https://www.linkedin.com/in/thoshitha-m-b34665295",
  github: "https://github.com/thoshitham",
  // Add your public HackerRank profile URL here when available.
  hackerrank: "#"
};

const skills = [
  { title: "Programming Languages", icon: Code2, items: ["Python", "SQL"] },
  { title: "Machine Learning", icon: BrainCircuit, items: ["Machine Learning", "Deep Learning", "Classification", "Regression"] },
  { title: "Libraries & Frameworks", icon: Cpu, items: ["NumPy", "Pandas", "Scikit-learn", "TensorFlow", "Keras", "OpenCV"] },
  { title: "Tools", icon: Monitor, items: ["VS Code", "Git", "GitHub", "Google Colab", "Power BI"] },
  { title: "Relevant Coursework", icon: BookOpen, items: ["Machine Learning", "Deep Learning", "DBMS", "Operating Systems", "Computer Networks"] }
];

const projects = [
  {
    number: "01", title: "Optimized Crop Recommendation System",
    description: "Developed a machine learning-based crop recommendation system that recommends suitable crops based on agricultural and environmental parameters. Implemented and evaluated multiple machine learning algorithms to improve prediction accuracy.",
    points: [], tags: ["Machine Learning", "Crop Recommendation"], icon: ChartNoAxesCombined, tone: "mint",
    github: "https://github.com/thoshitham/Optimized-Crop-Recommendation-System.git"
  },
  {
    number: "02", title: "Dataset Documentation Review Coordinator",
    description: "Developed an intelligent dataset documentation review system designed to coordinate and streamline dataset documentation evaluation. The project helps organize documentation review and improve the dataset review workflow.",
    points: [], tags: ["Dataset Documentation", "Review Workflow"], icon: Database, tone: "blue",
    github: "https://github.com/thoshitham/Dataset-Documentation-Review-Coordinator.git"
  },
  {
    number: "03", title: "Eduvanta – College Management System",
    description: "Developed a college management website named Eduvanta to provide a centralized and user-friendly platform for college-related information and management.",
    points: [], tags: ["College Management", "Web Application"], icon: GraduationCap, tone: "sand",
    github: "https://github.com/thoshitham/Eduvanta.git",
    demo: "https://eduvanta-one.vercel.app"
  },
  {
    number: "04", title: "Electric Vehicle Battery Health Prediction",
    description: "A machine learning solution to estimate electric vehicle battery health by analyzing battery performance data and lifecycle-related patterns.",
    points: [], tags: ["Python", "Machine Learning", "Battery Health"], icon: Cpu, tone: "blue",
    github: ""
  },
  {
    number: "05", title: "Cyber Threat Analysis Project",
    description: "A machine learning-based approach to analyze network data and identify potential anomalies and security risks.",
    points: [], tags: ["Python", "Machine Learning", "Network Security"], icon: ShieldCheck, tone: "mint",
    github: ""
  },
  {
    number: "06", title: "Skin Disease Image Classification",
    description: "An ongoing deep learning capstone project exploring CNN-based skin disease image classification, with model comparison and visual explanation of predictions.",
    points: [], tags: ["Deep Learning", "CNN", "Image Classification", "Grad-CAM"], icon: BrainCircuit, tone: "sand",
    github: "", status: "In Progress"
  }
];

const education = [
  { degree: "B.Tech — Computer Science and Engineering", focus: "Artificial Intelligence and Machine Learning", school: "Alliance College of Engineering and Design, Bengaluru, Karnataka", years: "2023 – 2027", score: "CGPA: 8.0" },
  { degree: "Pre-University Course", focus: "", school: "St Philomena's PU College, Bengaluru, Karnataka", years: "2021 – 2023", score: "Percentage: 90.8%" },
  { degree: "School Education — ICSE", focus: "", school: "St Philomena's Public School, Bengaluru, Karnataka", years: "2020 – 2021", score: "Percentage: 79.2%" }
];

const certifications = [
  { name: "Microsoft Certified: Azure AI Fundamentals", issuer: "Microsoft", mark: "MS", color: "blue" },
  { name: "Introduction to Machine Learning", issuer: "NPTEL", mark: "N", color: "orange" },
  { name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", issuer: "Oracle", mark: "OR", color: "red" }
];

const navItems = ["Home", "Summary", "Portfolio Links", "About", "Skills", "Projects", "Experience", "Education", "Certifications", "Contact"];

function SectionHeading({ eyebrow, title, copy }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {copy && <p>{copy}</p>}
  </div>;
}

function SocialLink({ href, label, children }) {
  return <a className="social-link" href={href} aria-label={label} target="_blank" rel="noreferrer">{children}</a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [formError, setFormError] = useState("");
  const [formInfo, setFormInfo] = useState("");

  const resumeUrl = "/Thoshitha_M_Resume.pdf";
  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  function sendMessage(event) {
    event.preventDefault();
    setFormError("");
    setFormInfo("");
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setFormError("Please complete all fields before continuing.");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const mailto = `mailto:thoshithamreddy5@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setFormInfo("Your email app should open with the message prepared. Review it and press Send there.");
  }

  return <>
    <header className="topbar">
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#home">TM<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          <a className="nav-resume" href={resumeUrl} download><Download size={15} /> Resume</a>
        </div>
      </nav>
    </header>

    <main>
      <section className="hero section" id="home">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot" /> COMPUTER SCIENCE • AI &amp; ML</div>
            <p className="hello">Hello, I'm</p>
            <h1>Thoshitha <span>M.</span></h1>
            <h2>AI &amp; ML Enthusiast <i /> Computer Science Engineering Student</h2>
            <p className="hero-description">Passionate about Artificial Intelligence, Machine Learning and building technology-driven solutions to real-world problems.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore My Projects <ArrowUpRight size={17} /></a>
              <a className="button button-outline" href={resumeUrl} download><Download size={17} /> Download Resume</a>
            </div>
            <div className="social-row">
              <span>LET'S CONNECT</span>
              <SocialLink href={links.linkedin} label="LinkedIn"><Linkedin size={18} /></SocialLink>
              <SocialLink href={links.github} label="GitHub"><Github size={18} /></SocialLink>
              <SocialLink href={links.hackerrank} label="HackerRank"><Code2 size={18} /></SocialLink>
            </div>
          </div>
          <div className="hero-visual">
            <div className="photo-backdrop" />
            <div className="photo-frame"><img src={profile} alt="Portrait of Thoshitha M wearing a black blazer and white shirt" /></div>
            <div className="photo-caption"><span className="caption-icon"><Sparkles size={17} /></span><div><strong>Curious by nature.</strong><small>Focused on building what matters.</small></div></div>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          </div>
        </div>
        <a className="scroll-cue" href="#about"><ArrowDown size={16} /> SCROLL TO EXPLORE</a>
      </section>

      <section className="section summary-section" id="summary">
        <div className="container">
          <SectionHeading eyebrow="AT A GLANCE" title="Professional Summary" copy="Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, with a foundation in Python, SQL, machine learning and deep learning. Interested in developing practical, data-driven solutions and strengthening software development skills through hands-on academic projects." />
        </div>
      </section>

      <section className="section portfolio-links-section" id="portfolio-links">
        <div className="container">
          <SectionHeading eyebrow="EXPLORE MY WORK" title="Portfolio Links" copy="A quick way to explore my professional profile, code and portfolio." />
          <div className="portfolio-link-grid">
            <a className="portfolio-link-card" href={links.linkedin} target="_blank" rel="noreferrer"><span><Linkedin /></span><div><b>LinkedIn</b><small>Professional profile and updates</small></div><ArrowUpRight /></a>
            <a className="portfolio-link-card" href={links.github} target="_blank" rel="noreferrer"><span><Github /></span><div><b>GitHub</b><small>Code and project repositories</small></div><ArrowUpRight /></a>
            <a className="portfolio-link-card" href="#home"><span><Monitor /></span><div><b>Personal Portfolio</b><small>You're viewing my portfolio website</small></div><ArrowUpRight /></a>
          </div>
          <p className="note-line">Once deployed, replace the Personal Portfolio card link with your public website URL.</p>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="container">
          <SectionHeading eyebrow="A LITTLE INTRODUCTION" title="About Me" copy="A curious learner with an interest in turning data and ideas into useful technology." />
          <div className="about-layout">
            <div className="about-copy">
              <p>I am a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at Alliance College of Engineering and Design, Bengaluru.</p>
              <p>I have a strong interest in Artificial Intelligence, Machine Learning and data-driven technologies. I am familiar with Python, SQL, machine learning algorithms and deep learning frameworks.</p>
              <p>Through academic and practical projects, I have worked on crop recommendation, dataset documentation review and a college management website.</p>
              <p>I continuously work towards improving my technical knowledge, problem-solving abilities and software development skills.</p>
            </div>
            <div className="about-highlights">
              <div className="highlight-card"><span><BrainCircuit /></span><div><b>AI &amp; Machine Learning</b><small>Learning intelligent approaches to real-world problems.</small></div><ChevronRight /></div>
              <div className="highlight-card"><span><Terminal /></span><div><b>Python Development</b><small>Building foundations through hands-on practice.</small></div><ChevronRight /></div>
              <div className="highlight-card"><span><Database /></span><div><b>Data-Driven Projects</b><small>Exploring insights through data and models.</small></div><ChevronRight /></div>
            </div>
          </div>
          <div className="about-stats" aria-label="Portfolio highlights">
            <div className="about-stat-card"><strong>8.0</strong><span>Current CGPA</span></div>
            <div className="about-stat-card"><strong>1</strong><span>Completed Internship</span></div>
            <div className="about-stat-card"><strong>5+</strong><span>Featured Projects</span></div>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="container">
          <SectionHeading eyebrow="WHAT I WORK WITH" title="Technical Skills" copy="Tools, concepts and technologies I have been learning and applying in my academic work." />
          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }) => <article className="skill-card" key={title}>
              <div className="skill-card-heading"><span><Icon size={20} /></span><h3>{title}</h3></div>
              <div className="tag-list">{items.map(item => <span className="skill-tag" key={item}>{item}</span>)}</div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="container">
          <SectionHeading eyebrow="SELECTED ACADEMIC WORK" title="Featured Projects" copy="A selection of academic, machine learning and web development projects." />
          <div className="projects-grid">
            {projects.map(({ number, title, description, tags, icon: Icon, tone, github, demo, status }) => <article className="project-card" key={number}>
              <div className={`project-art ${tone}`}><span className="project-number">{number} / PROJECT</span><Icon size={58} strokeWidth={1.25} /><div className="art-circles" /></div>
              <div className="project-content">
                <h3>{title}</h3><p>{description}</p>
                <div className="tag-list project-tags">{tags.map(tag => <span className="skill-tag" key={tag}>{tag}</span>)}</div>
                <div className="project-actions project-actions-multiple">
                  {demo && <a href={demo} className="text-link" target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live Demo <ArrowUpRight size={14} /></a>}
                  {github && <a href={github} className="text-link" target="_blank" rel="noreferrer"><Github size={16} /> View Code <ArrowUpRight size={14} /></a>}
                  {status && <span className="project-status">{status}</span>}
                </div>
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="container">
          <SectionHeading eyebrow="PROFESSIONAL DEVELOPMENT" title="Internship Experience" copy="Practical learning and exposure through a structured virtual internship." />
          <article className="experience-card">
            <div className="experience-marker"><BriefcaseBusiness size={23} /></div>
            <div className="experience-main">
              <div className="experience-top">
                <div>
                  <span className="experience-period">NOVEMBER 2026 – DECEMBER 2026 · 6 WEEKS</span>
                  <h3>Quantum Computing Virtual Internship</h3>
                  <p className="experience-organization">1M1B (One Million for One Billion)</p>
                </div>
                <span className="experience-status">Completed</span>
              </div>
              <p className="experience-partners">In collaboration with <strong>IBM SkillsBuild</strong> · Supported by <strong>AICTE</strong></p>
              <p className="experience-description">Successfully completed a six-week Quantum Computing Virtual Internship organized by 1M1B, supported by AICTE in collaboration with IBM SkillsBuild.</p>
              <p className="experience-description">Gained foundational knowledge of quantum computing, hands-on exposure to quantum programming, algorithms, and real-world applications, and developed a project demonstrating the concepts learned.</p>
              <a className="button button-outline certificate-button" href="/assets/Thoshitha_Quantum_Computing_Internship_Certificate.pdf" target="_blank" rel="noreferrer"><ExternalLink size={16} /> View Certificate</a>
            </div>
          </article>
        </div>
      </section>

      <section className="section education-section" id="education">
        <div className="container">
          <SectionHeading eyebrow="ACADEMIC BACKGROUND" title="Education" copy="My academic journey so far." />
          <div className="timeline">
            {education.map((item, index) => <article className="timeline-item" key={item.degree}>
              <div className="timeline-marker"><GraduationCap size={18} /></div>
              <div className="education-card">
                <div className="education-top"><span className="education-period">{item.years}</span><span className="education-index">0{index + 1}</span></div>
                <h3>{item.degree}</h3>{item.focus && <h4>{item.focus}</h4>}
                <p>{item.school}</p><strong>{item.score}</strong>
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section cert-section" id="certifications">
        <div className="container">
          <SectionHeading eyebrow="CONTINUOUS LEARNING" title="Certifications" copy="Courses and credentials supporting my interest in AI and cloud technologies." />
          <div className="cert-grid">
            {certifications.map(cert => <article className="cert-card" key={cert.name}>
              <div className={`issuer-mark ${cert.color}`}>{cert.mark}</div>
              <div className="cert-copy"><span className="cert-issuer">{cert.issuer}</span><h3>{cert.name}</h3><span className="cert-type"><Award size={14} /> Certification</span></div>
              <a href="#" className="cert-link" onClick={e => { e.preventDefault(); alert("Add the verified certificate URL here."); }} aria-label={`Add certificate link for ${cert.name}`}><ExternalLink size={17} /></a>
            </article>)}
          </div>
          <p className="note-line">Certificate links are placeholders. Add the official verification URLs before publishing.</p>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="container">
          <SectionHeading eyebrow="GET IN TOUCH" title="Let's Connect" copy="I am always interested in learning, collaborating and exploring opportunities in Artificial Intelligence, Machine Learning and Software Development." />
          <div className="contact-layout">
            <div className="contact-details">
              <h3>Have an opportunity or idea?</h3><p>Feel free to reach out. I'd be happy to connect.</p>
              <a className="contact-item" href="mailto:thoshithamreddy5@gmail.com"><span><Mail /></span><div><small>EMAIL</small><b>thoshithamreddy5@gmail.com</b></div></a>
              <a className="contact-item" href="tel:+917760595287"><span><Phone /></span><div><small>PHONE</small><b>+91 7760595287</b></div></a>
              <div className="contact-item"><span><MapPin /></span><div><small>LOCATION</small><b>Bengaluru, Karnataka, India</b></div></div>
              <div className="contact-socials"><SocialLink href={links.linkedin} label="LinkedIn"><Linkedin /></SocialLink><SocialLink href={links.github} label="GitHub"><Github /></SocialLink></div>
            </div>
            <form className="contact-form" onSubmit={sendMessage} noValidate>
              <div className="form-row">
                <label>Name<input value={form.name} onChange={update("name")} placeholder="Enter your name" /></label>
                <label>Email<input type="email" value={form.email} onChange={update("email")} placeholder="Enter your email address" /></label>
              </div>
              <label>Subject<input value={form.subject} onChange={update("subject")} placeholder="What would you like to discuss?" /></label>
              <label>Message<textarea value={form.message} onChange={update("message")} rows="5" placeholder="Write your message here..." /></label>
              {formError && <p className="form-message error" role="alert">{formError}</p>}
              {formInfo && <p className="form-message info" role="status">{formInfo}</p>}
              <button className="button button-primary submit-button" type="submit">Prepare Email <Send size={16} /></button>
              <small className="form-hint">This form opens your email application; it does not send or store messages on this website.</small>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container footer-main">
        <div><a className="brand footer-brand" href="#home">TM<span>.</span></a><p>Thoshitha M</p><small>AI &amp; ML Enthusiast</small></div>
        <div className="footer-nav"><b>QUICK LINKS</b>{navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</div>
        <div className="footer-connect"><b>CONNECT</b><a href={links.linkedin}>LinkedIn <ArrowUpRight size={14} /></a><a href={links.github}>GitHub <ArrowUpRight size={14} /></a><a href="mailto:thoshithamreddy5@gmail.com">Email <ArrowUpRight size={14} /></a></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Thoshitha M. All rights reserved.</span><a href="#home">Back to top ↑</a></div>
    </footer>
  </>;
}

export default App;