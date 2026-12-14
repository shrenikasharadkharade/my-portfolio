
import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    "Python",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Flask",
    "MySQL",
    "Git & GitHub",
  ];

  const projects = [
    {
      number: "01",
      title: "SkillArena",
      category: "Python Full-Stack Project",
      description:
        "An online quiz application where users can register, log in, attempt quizzes, view results and track their performance.",
      technologies: ["Python", "Flask", "MySQL", "HTML", "CSS"],
    },
    {
      number: "02",
      title: "Smart Resource Sharing System",
      category: "Web Development Project",
      description:
        "A platform that allows users to share and rent resources. It includes resource management, searching, filtering and rental requests.",
      technologies: ["Web Development", "Database", "Authentication"],
    },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          Shrenika<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <main>

        {/* HOME SECTION */}
        <section id="home" className="hero section">
          <div className="hero-content">
            <p className="welcome">WELCOME TO MY PORTFOLIO</p>

            <h1>
              Hi, I'm <span>Shrenika Kharade</span>
            </h1>

            <h2>Aspiring Python Full-Stack Developer</h2>

            <p className="hero-description">
              I am an MCA student passionate about programming,
              web development and building useful applications.
              I enjoy learning new technologies and improving
              my development skills.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn primary">
                View My Projects
              </a>

              <a href="#contact" className="btn secondary">
                Contact Me
              </a>

              <a href="/resume.pdf" className="btn secondary" download>
                Download Resume ↓
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/" target="_blank"
                rel="noreferrer">GitHub ↗</a>

              <a href="https://www.linkedin.com/" target="_blank"
                rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>

          <div className="hero-card">
            <div className="code-icon">{"</>"}</div>
            <h3>Turning Ideas Into Code</h3>
            <p>Learn · Build · Improve</p>

            <div className="hero-tags">
              <span>Python</span>
              <span>React</span>
              <span>Flask</span>
              <span>MySQL</span>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="section">
          <div className="section-heading">
            <p className="welcome">GET TO KNOW ME</p>
            <h2>About <span>Me</span></h2>
          </div>

          <div className="about-container">
            <div className="about-text">
              <h3>Hello! I'm Shrenika Kharade.</h3>

              <p>
                I am an MCA student interested in software
                development and modern technologies.
              </p>

              <p>
                I have knowledge of Python programming,
                database management and web development.
                I enjoy creating practical projects and
                learning new technologies.
              </p>

              <p>
                My goal is to become a skilled Python
                Full-Stack Developer and work on
                real-world software applications.
              </p>

              <a href="#contact" className="btn primary">
                Let's Connect
              </a>
            </div>

            <div className="about-info">
              <div>
                <h3>Education</h3>
                <p>Master of Computer Applications</p>
              </div>

              <div>
                <h3>Career Interest</h3>
                <p>Python Full-Stack Development</p>
              </div>

              <div>
                <h3>Strengths</h3>
                <p>Quick Learning & Adaptability</p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="section skills-section">
          <div className="section-heading">
            <p className="welcome">MY TECHNICAL KNOWLEDGE</p>
            <h2>My <span>Skills</span></h2>
            <p>Technologies I have learned and am exploring.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span>
                  {(index + 1).toString().padStart(2, "0")}
                </span>
                <h3>{skill}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="section">
          <div className="section-heading">
            <p className="welcome">MY RECENT WORK</p>
            <h2>My <span>Projects</span></h2>
            <p>Some applications I have worked on during my learning journey.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">
                    {project.category}
                  </span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tech-list">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <a
                  href="YOUR_SKILLARENA_GITHUB_LINK"
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="section education-section">
          <div className="section-heading">
            <p className="welcome">MY ACADEMIC BACKGROUND</p>
            <h2>My <span>Education</span></h2>
          </div>

          <div className="education-list">
            <div className="education-card">
              <span className="education-year">2025 – Present</span>
              <h3>Master of Computer Applications (MCA)</h3>
              <p>TKIET</p>
              <span className="education-status">
                Currently Pursuing
              </span>
            </div>

            <div className="education-card">
              <span className="education-year">2022 – 2025</span>
              <h3>Bachelor of Computer Applications (BCA)</h3>
              <p>Arts, Commerce and Science Mahila Mahavidyalaya, Tasgaon</p>
              <span className="education-status">
                Completed
              </span>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section">
          <div className="contact-box">
            <p className="welcome">LET'S CONNECT</p>

            <h2>
              Have an opportunity? <span>Let's Talk!</span>
            </h2>

            <p>
              I am interested in learning opportunities,
              internships and entry-level software
              development roles.
            </p>

            <a
              href="mailto:shrenikakharade54@gmail.com"
              className="btn primary"
            >
              Send Me an Email ↗
            </a>

            <div className="contact-links">
              <a href="https://github.com/shrenikasharadkharade" target="_blank"
                rel="noreferrer">GitHub</a>

              <a
                href="https://www.linkedin.com/in/your-profile-id/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Shrenika Kharade.
          All Rights Reserved.
        </p>

        <a href="#home">Back to Top ↑</a>
      </footer>

    </div>
  );
}

export default App;
