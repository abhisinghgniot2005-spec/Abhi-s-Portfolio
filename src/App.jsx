import { useState } from "react";
import "./App.css";

const projects = [
  {
    title: "FitVolt - Gym Management System",
    description:
      "A gym management application to manage members, memberships, renewals, payment receipts and monthly collections.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: "/FITVOLT1.png",
    frontendGithub: "https://github.com/abhisinghgniot2005-spec/FitVoltGym",
    backendGithub: "https://github.com/abhisinghgniot2005-spec/fitvolt-backend",
    demo: "https://www.fitvolt.in",
  },
  {
    title: "Hashnode Clone",
    description:
      "A blogging platform with user authentication, blog creation, editing, search and tag filtering.",
    tech: ["React", "Node.js", "MongoDB", "JWT"],
    image: "/hashnodeclone.png",
    github: "https://github.com/abhisinghgniot2005-spec/hashnode-clone",
    demo:"https://hashnode-clone-1ftm.vercel.app",
  },
];

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Education", "education"],
  ["Contact", "contact"],
];

function App() {
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false, key: 0 });

  const guideTo = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setCursor({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      visible: true,
      key: Date.now(),
    });
  };

  return (
    <div className="portfolio">
      <div
        key={cursor.key}
        className={`mascot-cursor ${cursor.visible ? "is-visible" : ""}`}
        style={{ left: cursor.x, top: cursor.y }}
        aria-hidden="true"
      >
        <span className="cursor-spark">✦</span>
        <span className="cursor-hand">👆</span>
        <span className="cursor-caption">You are here!</span>
      </div>

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <nav className="navbar">
        <a href="#home" className="logo" onClick={guideTo}>
          Abhishek<span>Singh</span><i>.</i>
        </a>

        <div className="nav-links">
          {navItems.map(([label, id]) => (
            <a href={`#${id}`} key={id} onClick={guideTo}>
              {label}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-button" onClick={guideTo}>
          Let&apos;s Talk <span>↗</span>
        </a>
      </nav>

      <main>
        <section id="home" className="hero section">
          <div className="hero-content">
            <div className="availability"><span /> AVAILABLE FOR OPPORTUNITIES</div>
            <p className="hero-label">HELLO, I'M</p>
            <h1>
              Abhishek
              <br />
              <span>Singh</span>
              <b className="hero-star">✳</b>
            </h1>
            <h2>
              Full Stack Developer <span>| CSE - AI</span>
            </h2>
            <p className="hero-description">
              I build modern, responsive and user-friendly web applications.
              Passionate about technology, software development and solving
              real-world problems.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button" onClick={guideTo}>
                Explore My Work <span>↗</span>
              </a>
              <a href="#contact" className="secondary-button" onClick={guideTo}>
                Contact Me
              </a>
              <a
                href="/Abhishek-Singh-Resume.pdf"
                download="Abhishek-Singh-Resume.pdf"
                className="resume-link"
              >
                Download Resume ↓
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/abhisinghgniot2005-spec" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/abhishek-singh-1035b6231?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="hero-image">
              <div className="image-glow" />
              <div className="profile-frame">
                <img src="/profile.png" alt="Abhishek Singh" />
              </div>
            </div>
            <div className="floating-card developer-card">
              <span className="floating-icon">💻</span>
              <div><strong>Developer</strong><p>Building digital experiences</p></div>
            </div>
            <div className="floating-card code-card">
              <span>✦</span><div><strong>Code. Create.</strong><p>Repeat.</p></div>
            </div>
            <div className="tiny-label">CREATIVE MIND / DEV MODE</div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="section-heading">
            <p>GET TO KNOW ME</p>
            <h2>A little <span>about me</span></h2>
          </div>
          <div className="about-content">
            <div className="about-text">
              <div className="eyebrow">01 / THE PERSON BEHIND THE CODE</div>
              <h3>A passionate developer who loves building things.</h3>
              <p>
                I am a Computer Science and Engineering graduate specializing
                in Artificial Intelligence. I enjoy developing web applications
                and exploring innovative technologies.
              </p>
              <p>
                My interests include full-stack development, software
                engineering and AI-powered solutions. I am always eager to
                learn new technologies and improve my development skills.
              </p>
              <a href="#contact" className="text-link" onClick={guideTo}>Let&apos;s build something <span>↗</span></a>
            </div>
            <div className="about-info">
              <div><span>NAME</span><strong>Abhishek Singh</strong></div>
              <div><span>DEGREE</span><strong>BTech - CSE (AI)</strong></div>
              <div><span>FOCUS</span><strong>Full Stack Development</strong></div>
              <div><span>LOCATION</span><strong>India</strong></div>
            </div>
          </div>
        </section>

        <section id="skills" className="section skills-section">
          <div className="section-heading">
            <p>MY TOOLKIT</p>
            <h2>Skills & <span>superpowers</span></h2>
          </div>
          <div className="skills-grid">
            {[
              ["01", "Frontend", ["HTML", "CSS", "JavaScript", "React.js", "Responsive Design"], "🎨"],
              ["02", "Backend", ["Node.js", "Express.js", "REST APIs", "JWT"], "⚙️"],
              ["03", "Database", ["MongoDB", "Mongoose"], "🗄️"],
              ["04", "Tools", ["Git", "GitHub", "VS Code", "Postman"], "🧰"],
            ].map(([number, title, skills, icon]) => (
              <div className="skill-card" key={title}>
                <div className="skill-card-top"><span>{number} / 04</span><b>{icon}</b></div>
                <h3>{title}</h3>
                <div className="skill-tags">
                  {skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="section-heading">
            <p>SELECTED WORK</p>
            <h2>Things I&apos;ve <span>built</span></h2>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-image">
                  {project.image && <img src={project.image} alt={project.title} />}
                  <span className="project-image-number">0{index + 1}</span>
                </div>
                <div className="project-card-body">
                  <div className="project-kicker">FEATURED PROJECT</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((technology) => <span key={technology}>{technology}</span>)}
                  </div>
                  <div className="project-links">
                    {project.frontendGithub && <a href={project.frontendGithub} target="_blank" rel="noreferrer">Frontend GitHub ↗</a>}
                    {project.backendGithub && <a href={project.backendGithub} target="_blank" rel="noreferrer">Backend GitHub ↗</a>}
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live Demo ↗</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section education-section">
          <div className="section-heading">
            <p>THE LEARNING JOURNEY</p>
            <h2>Education & <span>growth</span></h2>
          </div>
          <div className="education-card">
            <div className="education-icon">🎓</div>
            <div>
              <div className="eyebrow">ACADEMIC BACKGROUND</div>
              <h3>Bachelor of Technology</h3>
              <p>Computer Science and Engineering</p>
              <p>Specialization: Artificial Intelligence</p>
              <span>College / University Name</span>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-sticker">✳ LET&apos;S CREATE ✳</div>
          <div className="section-heading">
            <p>HAVE A PROJECT IN MIND?</p>
            <h2>Let&apos;s make it <span>happen.</span></h2>
          </div>
          <p className="contact-description">
            I&apos;m open to opportunities, collaborations and interesting projects.
          </p>
          <a href="mailto:abhisinghgniot2005@gmail.com" className="primary-button">
            Send Me an Email ↗
          </a>
          <div className="contact-links">
            <a href="https://github.com/abhisinghgniot2005-spec" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Abhishek Singh. Made with <span>♥</span> and React.</p>
        <a href="#home" onClick={guideTo}>Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
