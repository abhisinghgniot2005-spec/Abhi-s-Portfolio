
import "./App.css";

const projects = [
  {
    title: "FitVolt - Gym Management System",
    description:
      "A gym management application to manage members, memberships, renewals, payment receipts and monthly collections.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: "/FITVOLT1.png",

    frontendGithub:
      "https://github.com/abhisinghgniot2005-spec/FitVoltGym",

    backendGithub:
      "https://github.com/abhisinghgniot2005-spec/fitvolt-backend",

    demo: "https://www.fitvolt.in",
  },
  {
    title: "Hashnode Clone",
    description:
      "A blogging platform with user authentication, blog creation, editing, search and tag filtering.",
    tech: ["React", "Node.js", "MongoDB", "JWT"],
    image: "/hashnode.png",

    github:
      "https://github.com/abhisinghgniot2005-spec/hashnode-clone",

    demo: "",
  },
];

function App() {
  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Abhishek<span>singh</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk
        </a>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero section">
        <div className="hero-content">
          <p className="hero-label">
            HELLO, I'M
          </p>

          <h1>
            Abhishek
            <br />
            <span>Singh</span>
          </h1>

          <h2>
            Full Stack Developer
            <span> | CSE - AI</span>
          </h2>

          <p className="hero-description">
            I build modern, responsive and user-friendly
            web applications. Passionate about technology,
            software development and solving real-world
            problems.
          </p>

          <div className="hero-buttons">
            <a
              href="#projects"
              className="primary-button"
            >
              View My Projects
            </a>

            <a
              href="#contact"
              className="secondary-button"
            >
              Contact Me
            </a>

            <a
              href="/Abhishek-Rajput-Resume.pdf"
              download="Abhishek-Rajput-Resume.pdf"
              className="secondary-button"
            >
              Download Resume ↓
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/abhisinghgniot2005-spec"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Profile Image */}
        <div className="hero-image">
          <div className="profile-circle">
            <img
              src="/profile.png"
              alt="Abhishek Singh "
            />
          </div>

          <div className="floating-card">
            <span>💻</span>

            <div>
              <strong>Developer</strong>
              <p>Building digital experiences</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="section about-section"
      >
        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>About Me</h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>
              A passionate developer who loves
              building things.
            </h3>

            <p>
              I am a Computer Science and Engineering
              graduate specializing in Artificial
              Intelligence. I enjoy developing web
              applications and exploring innovative
              technologies.
            </p>

            <p>
              My interests include full-stack development,
              software engineering and AI-powered
              solutions. I am always eager to learn new
              technologies and improve my development
              skills.
            </p>
          </div>

          <div className="about-info">
            <div>
              <span>Name</span>
              <strong>Abhishek Singh </strong>
            </div>

            <div>
              <span>Degree</span>
              <strong>BTech - CSE (AI)</strong>
            </div>

            <div>
              <span>Specialization</span>
              <strong>Full Stack Development</strong>
            </div>

            <div>
              <span>Location</span>
              <strong>India</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="section skills-section"
      >
        <div className="section-heading">
          <p>WHAT I WORK WITH</p>
          <h2>My Skills</h2>
        </div>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Frontend</h3>

            <div className="skill-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React.js</span>
              <span>Responsive Design</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Backend</h3>

            <div className="skill-tags">
              <span>Node.js</span>
              <span>Express.js</span>
              <span>REST APIs</span>
              <span>JWT</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Database</h3>

            <div className="skill-tags">
              <span>MongoDB</span>
              <span>Mongoose</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Tools</h3>

            <div className="skill-tags">
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
              <span>Postman</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="section projects-section"
      >
        <div className="section-heading">
          <p>MY RECENT WORK</p>
          <h2>Featured Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              className="project-card"
              key={index}
            >

              {/* Project Image */}
              {project.image && (
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={project.title}
                  />
                </div>
              )}

              <div className="project-number">
                0{index + 1}
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              {/* Technologies */}
              <div className="project-tech">
                {project.tech.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="project-links">

                {project.frontendGithub && (
                  <a
                    href={project.frontendGithub}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Frontend GitHub ↗
                  </a>
                )}

                {project.backendGithub && (
                  <a
                    href={project.backendGithub}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Backend GitHub ↗
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>
                )}

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="section education-section"
      >
        <div className="section-heading">
          <p>MY ACADEMIC BACKGROUND</p>
          <h2>Education</h2>
        </div>

        <div className="education-card">
          <div className="education-icon">
            🎓
          </div>

          <div>
            <h3>Bachelor of Technology</h3>
            <p>
              Computer Science and Engineering
            </p>
            <p>
              Specialization: Artificial Intelligence
            </p>
            <span>
              College / University Name
            </span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="section contact-section"
      >
        <div className="section-heading">
          <p>HAVE A PROJECT IN MIND?</p>
          <h2>Let's Connect</h2>
        </div>

        <p className="contact-description">
          I'm open to opportunities, collaborations
          and interesting projects.
        </p>

        <a
          href="mailto:abhisinghgniot2005@gmail.com"
          className="primary-button"
        >
          Send Me an Email ↗
        </a>

        <div className="contact-links">
          <a
            href="https://github.com/abhisinghgniot2005-spec"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 Abhishek Singh. All rights reserved.
        </p>

        <a href="#home">
          Back to Top ↑
        </a>
      </footer>

    </div>
  );
}

export default App;
