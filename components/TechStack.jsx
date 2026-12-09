
export default function TechStack() {
  const technologies = [
    "HTML5",
    "CSS3",
    "React.js",
    "JavaScript",
    "Next.js",
    "Redux Toolkit",
    "Ant Design",
    "Material UI",
    "Tailwind CSS",
    "REST APIs",
    "API Integration",
    "Git / GitHub",
    "Docker",
    "SourceTree",
  ];

  return (
    <section className="trust-strip">
      <div className="container trust-inner">
        <span className="trust-label">CORE STACK</span>

        <div className="tech-marquee">
          <div className="tech-track">
            {[1, 2].map((group) => (
              <div className="tech-list" key={group}>
                {technologies.map((tech) => (
                  <b key={tech}>
                    {tech}
                    <i>•</i>
                  </b>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
