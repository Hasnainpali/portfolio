
const experiences = [
  {
    number: "01",
    date: "JAN 2024 — PRESENT",
    duration: "2024 — NOW",
    role: "React Developer",
    company: "P3 Financial Group",
    type: "FULL-TIME",
    description:
      "Developing and maintaining production web applications for financial, insurance, and e-commerce platforms, working with modern frontend technologies and cross-functional teams.",
    responsibilities: [
      "Develop and maintain web applications using React.js, Redux, Redux Toolkit, Material UI, Tailwind CSS, and REST APIs for clients including Jubilee Insurance, Soneri Bank, and Must (e-commerce platform).",

      "Build reusable UI components, responsive layouts, and interactive application features to support business requirements across financial, insurance, and e-commerce platforms.",

      "Identify and resolve UI issues, troubleshoot frontend bugs, and improve application performance and responsiveness.",

      "Collaborate with designers, project managers, and backend developers to translate project requirements into functional and user-friendly interfaces.",

      "Participate in code reviews and follow established coding standards to maintain code quality and consistency.",
    ],
    technologies: [
      "React.js",
      "JavaScript",
      "Redux",
      "Redux Toolkit",
      "REST APIs",
      "Material UI",
      "Tailwind CSS",
      "Ant Design",
      "Git",
      "GitHub",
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
      "Started my professional frontend development journey by working on responsive web applications and learning practical frontend development workflows.",
    responsibilities: [
      "Developed responsive web interfaces using React.js, JavaScript, HTML5, and CSS3.",

      "Built reusable frontend components and page layouts using Material UI and Bootstrap.",

      "Integrated REST APIs and handled data received from backend services.",

      "Identified and fixed UI issues while testing application pages across different browsers.",

      "Participated in code reviews and followed team development practices.",
    ],
    technologies: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Material UI",
      "Bootstrap",
      "REST APIs",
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
            development to building production-ready applications
            for financial, insurance, and e-commerce platforms.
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