
export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container two-col">
        <div className="reveal">
          <p className="section-kicker">ABOUT ME</p>

          <h2>
            Building web experiences with <span>React and purpose.</span>
          </h2>

          <p className="lead">
            I'm a Frontend Developer with 2.5+ years of professional experience
            building responsive, user-friendly and maintainable web
            applications using React.js and modern frontend technologies.
          </p>

          <p className="body-copy">
            At P3 Financial Group, I work on web applications for clients
            including Jubilee Insurance, Soneri Bank, and Must (e-commerce
            platform). My work involves developing reusable UI components,
            building responsive interfaces, integrating REST APIs, fixing
            frontend issues, and improving application performance.
          </p>

          <p className="body-copy">
            Alongside my professional work, I develop personal projects like
            ShopHisaab, a multi-shop business management platform. These
            projects help me explore product development, frontend
            architecture, API integration, and full-stack workflows.
          </p>

          <div className="about-points">
            <div>
              <span>✓</span>
              <p>
                <b>Frontend Development</b>
                <small>
                  React.js, Next.js, JavaScript and modern UI development.
                </small>
              </p>
            </div>

            <div>
              <span>✓</span>
              <p>
                <b>Reusable Architecture</b>
                <small>
                  Maintainable components, consistent layouts and scalable
                  frontend structures.
                </small>
              </p>
            </div>

            <div>
              <span>✓</span>
              <p>
                <b>API & State Management</b>
                <small>
                  REST API integration, Redux Toolkit and reliable data flows.
                </small>
              </p>
            </div>

            <div>
              <span>✓</span>
              <p>
                <b>Responsive User Interfaces</b>
                <small>
                  Clean and consistent experiences across desktop, tablet and
                  mobile devices.
                </small>
              </p>
            </div>
          </div>

          <a className="text-link" href="#contact">
            Let's discuss an opportunity <span>→</span>
          </a>
        </div>

        <div className="about-panel reveal reveal-delay">
          <div className="panel-top">
            <span>Developer Profile</span>
            <span className="panel-status">AVAILABLE</span>
          </div>

          <div className="profile-row">
            <span>Role</span>
            <strong>React.js / Frontend Developer</strong>
          </div>

          <div className="profile-row">
            <span>Experience</span>
            <strong>2.5+ Years</strong>
          </div>

          <div className="profile-row">
            <span>Company</span>
            <strong>P3 Financial Group</strong>
          </div>

          <div className="profile-row">
            <span>Location</span>
            <strong>Karachi, Pakistan</strong>
          </div>

          <div className="profile-row">
            <span>Work Preference</span>
            <strong>Onsite / Remote / Hybrid</strong>
          </div>

          <div className="profile-row">
            <span>Core Stack</span>
            <strong>React.js, Next.js, JavaScript</strong>
          </div>

          <div className="profile-row">
            <span>UI & Styling</span>
            <strong>Ant Design, Material UI, Tailwind CSS</strong>
          </div>

          <div className="profile-row">
            <span>State Management</span>
            <strong>Redux Toolkit, RTK Query</strong>
          </div>

          <div className="profile-code">
            <span>npm</span> run <strong>build</strong>
            <em>→ building reliable web applications</em>
          </div>
        </div>
      </div>
    </section>
  );
}
