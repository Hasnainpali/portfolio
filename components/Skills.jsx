
import {
  Code2,
  Palette,
  Database,
  Workflow,
  ArrowUpRight,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building fast, scalable and interactive web experiences.",
    icon: Code2,
    skills: [
      "React.js",
      "Next.js",
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
    ],
  },
  {
    number: "02",
    title: "UI / UX & Styling",
    description: "Creating responsive and polished user interfaces.",
    icon: Palette,
    skills: [
      'Figma',
      "Tailwind CSS",
      "Ant Design",
      "Material UI",
      "Bootstrap",
      "Responsive UI",
    ],
  },
  {
    number: "03",
    title: "State & API Management",
    description: "Managing application data and API integrations.",
    icon: Database,
    skills: [
      "Redux Toolkit",
      "RTK Query",
      "Context API",
      "REST APIs",
      "API Integration",
    ],
  },
  {
    number: "04",
    title: "Development Workflow",
    description: "Tools and practices for reliable development.",
    icon: Workflow,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Cursor",
      'SourceTree',
      'Docker',
      "Vercel",
      "Debugging",
      "Code Reviews",
    ],
  },
];

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">

        <div className="section-heading reveal">
          <p className="section-kicker">MY EXPERTISE</p>

          <h2>
            Skills that bring <span>ideas to life.</span>
          </h2>

          <p>
            The technologies and tools I use to transform ideas
            into scalable, modern web applications.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <article className="skill-card reveal" key={group.number}>
                <div className="skill-card-top">
                  <div className="skill-icon">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <span className="skill-number">
                    {group.number}
                  </span>
                </div>

                <h3>{group.title}</h3>

                <p className="skill-description">
                  {group.description}
                </p>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className="skill-card-footer">
                  <span>CORE COMPETENCY</span>
                  <ArrowUpRight size={17} />
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
