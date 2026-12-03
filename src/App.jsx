import "./App.css";
import profileImage from "./assets/supritha.jpg";

function App() {
  return (
    <main>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">SG.</div>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="intro">HELLO, I'M</p>

          <h1>
            Supritha
            <span> Gunaga.</span>
          </h1>

          <h2>Aspiring Software Developer</h2>

          <p className="hero-description">
            I'm a Computer Science student passionate about building
            meaningful software and solving real-world problems through
            technology.
          </p>

          <div className="hero-buttons">
  <a href="#projects" className="primary-button">
    View My Work
  </a>

  <a
    href="/Supritha-resume.pdf"
    download
    className="secondary-button"
  >
    Download Resume ↓
  </a>
</div>
        </div>

        <div className="hero-visual">
          <div className="profile-card">
  <img
  src={profileImage}
  alt="Supritha Gunaga"
  className="profile-image"
/>
  <p>Building ideas into reality.</p>
</div>
        </div>
      </section>
            {/* About Section */}
      <section className="about" id="about">
        <p className="section-tag">GET TO KNOW ME</p>

        <h2 className="section-title">
          More than just <span>code.</span>
        </h2>

        <div className="about-content">
          <div className="about-text">
  <p>
    I'm Supritha, a Computer Science student with a passion for
    technology, problem-solving, and building meaningful projects.
  </p>

  <p>
    I enjoy learning new technologies and turning ideas into
    practical solutions. I'm currently strengthening my programming
    skills and exploring software development.
  </p>

  <p>
    Beyond code, I enjoy creating reels, video editing, dancing,
    and singing — the creative side of me that keeps me inspired.
  </p>
</div>

          <div className="about-stats">
            <div className="stat-card">
              <h3>CS</h3>
              <p>Computer Science</p>
            </div>

            <div className="stat-card">
              <h3>∞</h3>
              <p>Always Learning</p>
            </div>
          </div>
        </div>
      </section>
            {/* Skills Section */}
      <section className="skills" id="skills">
        <p className="section-tag">WHAT I WORK WITH</p>

        <h2 className="section-title">
          My <span>skills.</span>
        </h2>

        <div className="skills-grid">
          <div className="skill-card">
            <span>☕</span>
            <h3>Java</h3>
            <p>Programming & problem solving</p>
          </div>

          <div className="skill-card">
            <span>🐍</span>
            <h3>Python</h3>
            <p>Programming & data analysis</p>
          </div>

          <div className="skill-card">
            <span>🌐</span>
            <h3>Web Development</h3>
            <p>HTML, CSS & JavaScript</p>
          </div>

          <div className="skill-card">
            <span>⚛️</span>
            <h3>React</h3>
            <p>Building modern user interfaces</p>
          </div>

          <div className="skill-card">
            <span>🗄️</span>
            <h3>Databases</h3>
            <p>SQL & database management</p>
          </div>

          <div className="skill-card">
            <span>🔧</span>
            <h3>Tools</h3>
            <p>Git, GitHub & VS Code</p>
          </div>
        </div>
      </section>
    

  
{/* Projects Section */}
<section className="projects" id="projects">
  <p className="section-tag">MY WORK</p>

  <h2 className="section-title">
    Things I've <span>built.</span>
  </h2>

  <div className="projects-grid">

    {/* Project 1 */}
    <div className="project-card">
      <div className="project-number">01</div>

      <div className="project-content">
        <h3>CodeTrace – Java Code Similarity Analyzer</h3>

        <p>
          Developed a code similarity analyzer to identify similarities
          between source code files. Built using a Spring Boot backend
          and React.js frontend, implementing Winnowing fingerprinting
          and Jaccard similarity techniques.
        </p>

        <div className="project-tech">
          <span>Java</span>
          <span>Spring Boot</span>
          <span>React.js</span>
          <span>PostgreSQL</span>
          <span>Winnowing</span>
          <span>Jaccard Similarity</span>
        </div>

        <a
          href="https://github.com/suprithagunaga/CodeTrace"
          target="_blank"
          rel="noreferrer"
          className="project-link"
        >
          View Project ↗
        </a>
      </div>
    </div>

    {/* Project 2 */}
    <div className="project-card">
      <div className="project-number">02</div>

      <div className="project-content">
        <h3>CaptionAI - AI Image Captioning</h3>

        <p>
          Developed an application that generates meaningful text
          descriptions for images using deep learning and
          image understanding techniques.
        </p>

        <div className="project-tech">
          <span>Python</span>
          <span>Deep Learning</span>
          <span>Computer Vision</span>
        </div>

        <a
          href="https://github.com/suprithagunaga/CaptionAI"
          target="_blank"
          rel="noreferrer"
          className="project-link"
        >
          View Project ↗
        </a>
      </div>
    </div>

    {/* Project 3 */}
    <div className="project-card">
      <div className="project-number">03</div>

      <div className="project-content">
        <h3>SamudraUQ - Uncertainty Analysis of Flood Susceptibility Mapping</h3>

        <p>
          Developed a flood susceptibility mapping system using
          Google Earth Engine, 17 geospatial variables, and a
          Random Forest model. The project also incorporates
          uncertainty analysis, conformal calibration, and
          ROC-AUC evaluation.
        </p>

        <div className="project-tech">
          <span>Google Earth Engine</span>
          <span>Random Forest</span>
          <span>Geospatial Analysis</span>
          <span>Conformal Calibration</span>
        </div>

        <a
          href="https://github.com/suprithagunaga/flood-susceptibility-mapping"
          target="_blank"
          rel="noreferrer"
          className="project-link"
        >
          View Project ↗
        </a>
      </div>
    </div>

  </div>
</section>

      {/* Education Section */}
<section className="education" id="education">
  <p className="section-tag">MY JOURNEY</p>

  <h2 className="section-title">
    Education & <span>learning.</span>
  </h2>

  <div className="education-card">
    <div className="education-year">2023 — 2027</div>

    <div className="education-details">
      <h3>Bachelor of Engineering in Computer Science</h3>

      <p className="college-name">
        Shri Madhwa Vadiraja Institute of Technology & Management, Bantakal
      </p>

      <p className="university-name">
        VTU University • Currently Pursuing
      </p>

      <div className="cgpa">
        <span>CGPA</span>
        <strong>8.13</strong>
      </div>
    </div>
  </div>

  <div className="education-card secondary-education">
    <div className="education-year">2021 — 2023</div>

    <div className="education-details">
      <h3>Pre-University College</h3>

      <p className="college-name">
        Govt PU College, Brahmavara
      </p>

      <p className="university-name">
        Karnataka Board
      </p>

      <div className="cgpa">
        <span>Percentage</span>
        <strong>83%</strong>
      </div>
    </div>
  </div>

  <div className="education-card secondary-education">
    <div className="education-year">2020 — 2021</div>

    <div className="education-details">
      <h3>SSLC (Class 10)</h3>

      <p className="college-name">
        Govt High School, Brahmavara
      </p>

      <p className="university-name">
        Karnataka Board
      </p>

      <div className="cgpa">
        <span>Percentage</span>
        <strong>82%</strong>
      </div>
    </div>
  </div>
</section>
{/* Contact Section */}
<section className="contact" id="contact">
  <p className="section-tag">GET IN TOUCH</p>

  <h2 className="section-title">
    Let's work <span>together.</span>
  </h2>

  <p className="contact-description">
    I'm always open to discussing new opportunities, projects, and ideas.
    Feel free to reach out!
  </p>

  <div className="contact-links">
    <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=suprithagunaga16@gmail.com"
  target="_blank"
  rel="noreferrer"
  className="primary-button"
>
  Send Me an Email
</a>

    <a
  href="https://github.com/suprithagunaga"
  target="_blank"
  rel="noreferrer"
  className="secondary-button"
>
  GitHub ↗
</a>

    <a
  href="https://www.linkedin.com/in/supritha-gunaga-b148bb3b0"
  target="_blank"
  rel="noreferrer"
  className="secondary-button"
>
  LinkedIn ↗
</a>
  </div>
</section>

{/* Footer */}
<footer className="footer">
  <div className="footer-logo">SG.</div>

  <p>
    Designed & built by Supritha Gunaga © 2026
  </p>
</footer>
    </main>
  );
}

export default App;