import "./index.css";

function App() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">PAVANKALYAN BURADAGUNTA</h2>

        <div className="nav-buttons">
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div>
          <h1>Hi, I'm Pavankalyan 👋</h1>

          <h3 className="subtitle">
            Python Full-Stack Developer
          </h3>

          <p className="hero-text">
            I build scalable web applications and secure cloud systems 
            focused on performance, clean architecture, and user experience.
          </p>

          <div className="hero-buttons">
            <a 
              href="/Pavan_Python_Fullstack_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="button"
            >
              📄 View Resume
            </a>
          </div>
        </div>

        <img 
          src="/profile.jpg"
          alt="Pavan"
          className="profile-img"
        />
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h2 className="section-title">Skills</h2>

        {/* Technical Skills */}
        <h3 className="sub-title">Technical Skills</h3>
        <div className="grid">
          {[
            "Python",
            "JavaScript",
            "React.js",
            "Django",
            "Flask",
            "REST APIs",
            "AWS",
            "MySQL",
            "MongoDB",
            "Docker",
            "Git"
          ].map((skill) => (
            <div key={skill} className="card">{skill}</div>
          ))}
        </div>

        {/* Core Competencies */}
        <h3 className="sub-title" style={{ marginTop: "60px" }}>
          Core Competencies
        </h3>
        <div className="grid">
          {[
            "Problem-Solving",
            "Cross-Functional Collaboration",
            "Technical Communication",
            "GenAI Applications",
            "Prompt Engineering",
            "Automation & Productivity Workflows"
          ].map((skill) => (
            <div key={skill} className="card">{skill}</div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section dark">
        <h2 className="section-title">Projects</h2>

        <div className="grid">
          <div className="card">
            <h3>Mini E-Commerce</h3>
            <p>Flask-based application with product catalog, cart management, and authentication.</p>
            <p><strong>Python • Flask • SQL</strong></p>
          </div>

          <div className="card">
            <h3>Real-Time Banking System</h3>
            <p>Secure banking platform with fund transfer, authentication, and AWS deployment.</p>
            <p><strong>Python • AWS • REST APIs</strong></p>
          </div>

          <div className="card">
            <h3>Data Protection Scheme</h3>
            <p>Encryption-based system using KP-ABE and Blockchain for secure data access.</p>
            <p><strong>Java • MySQL • Blockchain</strong></p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section center">
        <h2 className="section-title">Contact</h2>

        <p>📍 Hyderabad, India</p>

        <p>
          📧 <a href="mailto:kalyanmca22@gmail.com" className="link-blue">
            kalyanmca22@gmail.com
          </a>
        </p>

        <p>
          💻 <a href="https://github.com/Pavankalyan19999" target="_blank" rel="noreferrer" className="link-blue">
            GitHub
          </a>
        </p>

        <p>
          🔗 <a href="https://www.linkedin.com/in/buradagunta-pavan-kalyan" target="_blank" rel="noreferrer" className="link-blue">
            LinkedIn
          </a>
        </p>
      </section>

    </div>
  );
}

export default App;
