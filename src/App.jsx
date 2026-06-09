import { useState } from 'react'

// ============================================================
// Portfolio Config Data
// ============================================================
const SKILLS = {
  languages: ["Java", "SQL", "Python", "JavaScript", "HTML", "CSS"],
  backend: ["Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate", "JDBC", "REST APIs"],
  frontend: ["React JS", "HTML5", "CSS3", "JavaScript (ES6+)"],
  databases: ["MySQL", "PostgreSQL"],
  tools: ["Git", "GitHub", "Maven", "Postman", "VS Code", "Eclipse", "IntelliJ IDEA"]
};

const PROJECTS = [
  {
    title: "NexusMart E-Commerce Showcase",
    category: "Frontend Dev",
    desc: "A high-fidelity digital commerce catalog with real-time multi-metric sorting, search filters, interactive specification details, a slide-out persistent cart sidebar, and shipping validation.",
    tags: ["React JS", "Vite", "HTML5/CSS3", "GitHub Pages"],
    icon: "🛍️",
    demo: "https://vardhireddysaivardhanreddy.github.io/nexus-mart/",
    code: "https://github.com/Vardhireddysaivardhanreddy/nexus-mart"
  },
  {
    title: "Job Application Tracker",
    category: "Frontend Dev",
    desc: "A premium job search tracking dashboard featuring application logs, status updates (Applied, Interview, Offer, Rejected), data metrics analysis, search parameters, and full state persistence.",
    tags: ["React JS", "Vite", "CSS3", "LocalStorage"],
    icon: "💼",
    demo: "https://vardhireddysaivardhanreddy.github.io/job-tracker/",
    code: "https://github.com/Vardhireddysaivardhanreddy/job-tracker"
  },
  {
    title: "Banking Management REST API",
    category: "Backend Dev",
    desc: "A transactional Spring Boot API facilitating account registration, balance queries, cash deposits, and withdrawals, backed by transactional validation rules and database normalization.",
    tags: ["Java", "Spring Boot", "Data JPA", "MySQL"],
    icon: "🏦",
    demo: null,
    code: "https://github.com/Vardhireddysaivardhanreddy"
  }
];

export default function App() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes("@") || !form.message.trim()) {
      setError("Please fill all fields with valid information.");
      return;
    }
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* NAVBAR */}
      <nav className="navbar glass">
        <div className="nav-logo">
          <span className="gradient-text">Sai Vardhan</span>
        </div>
        <ul className="nav-links">
          <li><a href="#about" className="nav-link">About</a></li>
          <li><a href="#skills" className="nav-link">Skills</a></li>
          <li><a href="#projects" className="nav-link">Projects</a></li>
          <li><a href="#contact" className="nav-link">Contact</a></li>
        </ul>
      </nav>

      {/* HERO SECTION */}
      <header className="hero">
        <span className="hero-sub">Java Fullstack Developer</span>
        <h1 className="hero-title">
          Building <span className="gradient-text">Scalable Backend</span> APIs & <span className="gradient-text">Premium UIs</span>
        </h1>
        <p className="hero-desc">
          I am a B.Tech Computer Science graduate specializing in Java Fullstack development. 
          Dedicated to engineering clean, efficient backend systems coupled with intuitive, high-fidelity user experiences.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-secondary">Get In Touch</a>
        </div>
      </header>

      {/* ABOUT & EDUCATION */}
      <section id="about" className="section">
        <h2 className="section-title">Education & Training</h2>
        <div className="about-grid">
          <div>
            <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
              I am pursuing Java Full Stack Development training at JSpiders, Bengaluru, focusing on advanced OOP concepts, database designs, REST architectures, and reactive frontends.
            </p>
            <p>
              I leverage modern developer tooling like Git, Maven, and Postman to implement, test, and release clean-coded software products.
            </p>
          </div>
          
          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-date">2024 - Present</span>
              <h3 className="timeline-title">Java Fullstack Development</h3>
              <p style={{ fontSize: '0.9rem' }}>JSpiders, Bengaluru — Intensive training covering Java, Hibernate, Spring Boot, SQL, and React JS.</p>
            </div>
            <div className="timeline-item">
              <span className="timeline-date">2022 - 2026</span>
              <h3 className="timeline-title">B.Tech in Computer Science (IoT)</h3>
              <p style={{ fontSize: '0.9rem' }}>Siddharth Institute of Engineering & Technology (AP) — Graduate Degree, CGPA: 8.02/10</p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section glass" style={{ borderRadius: '24px', margin: '40px auto', width: 'calc(100% - 8rem)' }}>
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-container">
          <div>
            <h3 className="skill-category-title" style={{ color: 'var(--accent-purple)' }}>Programming Languages</h3>
            <div className="skill-badge-wrapper">
              {SKILLS.languages.map(s => <span key={s} className="skill-badge">{s}</span>)}
            </div>
          </div>
          
          <div>
            <h3 className="skill-category-title" style={{ color: 'var(--accent-blue)' }}>Backend & Architecture</h3>
            <div className="skill-badge-wrapper">
              {SKILLS.backend.map(s => <span key={s} className="skill-badge">{s}</span>)}
            </div>
          </div>

          <div>
            <h3 className="skill-category-title" style={{ color: 'var(--accent-cyan)' }}>Frontend Libraries</h3>
            <div className="skill-badge-wrapper">
              {SKILLS.frontend.map(s => <span key={s} className="skill-badge">{s}</span>)}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <h3 className="skill-category-title">Databases</h3>
              <div className="skill-badge-wrapper">
                {SKILLS.databases.map(s => <span key={s} className="skill-badge">{s}</span>)}
              </div>
            </div>
            <div>
              <h3 className="skill-category-title">Tools & Frameworks</h3>
              <div className="skill-badge-wrapper">
                {SKILLS.tools.map(s => <span key={s} className="skill-badge">{s}</span>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {PROJECTS.map((proj, idx) => (
            <div key={idx} className="project-card glass">
              <div className="project-header">
                <span className="project-icon">{proj.icon}</span>
                <div className="project-links">
                  {proj.demo && (
                    <a href={proj.demo} target="_blank" rel="noreferrer" className="project-link" title="Live Demo">🔗</a>
                  )}
                  <a href={proj.code} target="_blank" rel="noreferrer" className="project-link" title="Code Repository">🐙</a>
                </div>
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-cyan)', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>
                {proj.category}
              </span>
              <h3 className="project-title">{proj.title}</h3>
              <p className="project-desc">{proj.desc}</p>
              <div className="project-tags">
                {proj.tags.map(t => <span key={t} className="project-tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2 className="section-title">Contact</h2>
        <div className="contact-container">
          <div>
            <p style={{ marginBottom: '2rem' }}>
              I am open to Entry-Level/Fresher opportunities as a Java Developer, Software Engineer, or Fullstack Developer. Feel free to reach out via email, phone, or connect with me on LinkedIn!
            </p>
            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="contact-icon">📧</div>
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-value"><a href="mailto:vardhireddysaivardhanreddy@gmail.com">vardhireddysaivardhanreddy@gmail.com</a></div>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">📞</div>
                <div>
                  <div className="contact-label">Phone</div>
                  <div className="contact-value">+91-7671906328</div>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">👔</div>
                <div>
                  <div className="contact-label">LinkedIn</div>
                  <div className="contact-value"><a href="https://linkedin.com/in/sai-vardhan-reddy-vardhireddy-496536386" target="_blank" rel="noreferrer">Connect on LinkedIn</a></div>
                </div>
              </div>
            </div>
          </div>

          <div>
            {!submitted ? (
              <form onSubmit={handleFormSubmit} className="contact-form glass">
                <h3 style={{ marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>Send a Message</h3>
                <div className="form-group">
                  <label>Your Name</label>
                  <input type="text" name="name" value={form.name} onChange={handleInputChange} placeholder="Name" />
                </div>
                <div className="form-group">
                  <label>Your Email</label>
                  <input type="email" name="email" value={form.email} onChange={handleInputChange} placeholder="Email" />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea name="message" value={form.message} onChange={handleInputChange} rows="4" placeholder="Let's build something..."></textarea>
                </div>
                {error && <span style={{ color: 'var(--accent-purple)', fontSize: '0.8rem' }}>{error}</span>}
                <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>Send Message</button>
              </form>
            ) : (
              <div className="contact-form glass" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                <span style={{ fontSize: '3rem' }}>✉️</span>
                <h3 style={{ marginTop: '1rem', marginBottom: '8.5px' }}>Message Sent!</h3>
                <p>Thank you for reaching out. I'll get back to you shortly.</p>
                <button className="btn-secondary" style={{ marginTop: '1.5rem' }} onClick={() => setSubmitted(false)}>Send Another Message</button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <span className="footer-text">© {new Date().getFullYear()} Sai Vardhan. All rights reserved.</span>
        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="https://github.com/Vardhireddysaivardhanreddy" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}>GitHub</a>
          <a href="https://linkedin.com/in/sai-vardhan-reddy-vardhireddy-496536386" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}>LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
