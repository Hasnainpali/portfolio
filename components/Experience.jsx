
const experiences = [
  {
    number: "01",
    date: "JAN 2024 — PRESENT",
    duration: "2024 — NOW",
    role: "React Developer",
    company: "P3 Financial Group",
    type: "FULL-TIME",
    description:
      "Working on frontend development for production applications and enterprise workflows.",
    responsibilities: [
      "Develop scalable and reusable UI components using React.js.",
      "Integrate REST APIs for reliable frontend-backend communication.",
      "Optimize application performance and resolve UI issues.",
      "Collaborate with backend teams to troubleshoot API and data flow issues.",
    ],
    technologies: [
      "React.js",
      "JavaScript",
      "REST APIs",
      "Redux Toolkit",
      "Ant Design",
      "Material UI",
      "Tailwind CSS",
      "Git / GitHub",
      "SourceTree",
      "Docker",
    ],
  },
  {
    number: "02",
    date: "SEP 2023 — DEC 2023",
    duration: "2023",
    role: "React Developer Intern",
    company: "P3 Financial Group",
    type: "INTERNSHIP",
    description:
      "Started my professional frontend development journey by working with React and modern UI technologies.",
    responsibilities: [
      "Built responsive interfaces using React.js, Material UI and Bootstrap.",
      "Assisted with API integrations and frontend improvements.",
      "Performed debugging, testing and cross-browser compatibility fixes.",
      "Participated in code reviews and followed frontend best practices.",
    ],
    technologies: [
      "React.js",
      "Material UI",
      "Bootstrap",
      "JavaScript",
    ],
  },
];

export default function Experience() {
  return (
    <section
      className="section experience-section"
      id="experience"
    >
      <div className="container">
        <div className="section-heading reveal">
          <p className="section-kicker">CAREER JOURNEY</p>

          <h2>
            Experience that drives{" "}
            <span className="gradient-text">growth.</span>
          </h2>

          <p>
            My professional journey, from learning frontend
            development to building production-ready applications.
          </p>
        </div>

        <div className="experience-summary reveal">
          <div>
            <span className="experience-summary-number">02+</span>
            <span className="experience-summary-label">
              Professional Roles
            </span>
          </div>

          <div>
            <span className="experience-summary-number">2023</span>
            <span className="experience-summary-label">
              Career Started
            </span>
          </div>

          <div>
            <span className="experience-summary-number">React</span>
            <span className="experience-summary-label">
              Primary Expertise
            </span>
          </div>
        </div>

        <div className="timeline">
          {experiences.map((experience, index) => (
            <article
              className="timeline-item reveal"
              key={experience.number}
            >
              <div className="timeline-date">
                <span>{experience.date}</span>
                <small>{experience.duration}</small>
              </div>

              <div className="timeline-dot">
                {index === 0 && (
                  <span className="timeline-dot-pulse" />
                )}
              </div>

              <div className="timeline-content">
                <div className="experience-card-top">
                  <span className="experience-number">
                    EXPERIENCE / {experience.number}
                  </span>

                  <span className="experience-type">
                    {experience.type}
                  </span>
                </div>

                <div className="role-head">
                  <div>
                    <h3>{experience.role}</h3>
                    <p className="role-company">
                      {experience.company}
                    </p>
                  </div>
                </div>

                <p className="experience-description">
                  {experience.description}
                </p>

                <div className="experience-responsibilities">
                  <h4>KEY RESPONSIBILITIES</h4>

                  <ul>
                    {experience.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="experience-tech">
                  <span>TECHNOLOGIES</span>

                  <div className="tags">
                    {experience.technologies.map((tech) => (
                      <em key={tech}>{tech}</em>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
