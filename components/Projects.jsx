
const projects = [
  // {
  //   number: "01",
  //   name: "ShopHisaab",
  //   subtitle: "Retail Management SaaS Platform",
  //   category: "PERSONAL SAAS · FULL STACK",
  //   description:
  //     "A business management platform bringing sales, purchases, inventory, customers, suppliers, khata, payments and reports into one workflow for shop owners.",
  //   image: "/images/Mern.jpg",
  //   featured: true,
  //   technologies: ["Next.js", "React", "Node.js", "MongoDB", "RTK Query"],
  //   links: [
  //     {
  //       label: "Explore QA Build",
  //       url: "https://shophisaab-client-qa.vercel.app/",
  //     },
  //     {
  //       label: "Source Code",
  //       url: "https://github.com/Hasnainpali/shophisaab_client",
  //     },
  //   ],
  // },
  {
    number: "01",
    name: "Soneri Business Now",
    subtitle: "Enterprise Banking Platform",
    category: "PROFESSIONAL · FINTECH",
    description:
      "Worked on frontend workflows, reusable React components, API-driven screens and responsive interfaces for an enterprise banking product.",
    image: "/images/Soneri.png",
    technologies: ["React", "Ant Design", "Tailwind CSS", "Redux Toolkit"],
    links: [
      // {
      //   label: "View Product",
      //   url: "https://businessnow-qa.cloudasset.com/login",
      // },
    ],
  },
  {
    number: "02",
    name: "Jubilee Life Insurance",
    subtitle: "Insurance Dashboard",
    category: "PROFESSIONAL · INSURANCE",
    description:
      "Contributed to responsive React interfaces, reusable UI components and REST API integrations for insurance workflows.",
    image: "/images/Jubliee.jpg",
    technologies: ["React", "Material UI", "Bootstrap", "REST APIs"],
    links: [
      // {
      //   label: "View Product",
      //   url: "https://insurance.jubileegeneral.com/login",
      // },
    ],
  },
  {
    number: "03",
    name: "PF Journeys",
    subtitle: "Travel & Tourism Platform",
    category: "PERSONAL PROJECT",
    description:
      "A modern travel experience featuring destination content, tour packages, galleries and inquiry-focused interfaces.",
    image: "/images/PF Jourenys.png",
    technologies: ["React", "JavaScript", "API", "Responsive UI"],
    links: [
      {
        label: "Live Website",
        url: "https://pf-journeys.vercel.app/",
      },
      {
        label: "GitHub",
        url: "https://github.com/Hasnainpali/pf_journeys",
      },
    ],
  },
  {
    number: "04",
    name: "Shuttering Patti",
    subtitle: "Construction Business Website",
    category: "PERSONAL PROJECT",
    description:
      "A product-focused business website with responsive sections, product presentation, gallery and customer inquiry experience.",
    image: "/images/Shuttering.png",
    technologies: ["HTML", "Tailwind CSS", "JavaScript", "Responsive UI"],
    links: [
      {
        label: "Live Website",
        url: "https://shuttering-patti.vercel.app/",
      },
      {
        label: "GitHub",
        url: "https://github.com/Hasnainpali/Shuttering_Patti",
      },
    ],
  },
];

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-heading reveal">
          <p className="section-kicker">SELECTED WORK</p>

          <h2>
            Building ideas into{" "}
            <span className="gradient-text">real products.</span>
          </h2>

          <p>
            A collection of personal products and professional
            experiences that demonstrate my frontend development journey.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className={`project-card reveal ${
                project.featured ? "featured" : ""
              }`}
              key={project.number}
            >
              <div className="project-image">
                <img
                  src={project.image}
                  alt={`${project.name} project preview`}
                  loading="lazy"
                />

                <span className="project-label">
                  {project.category}
                </span>

                <span className="project-image-index">
                  {project.number} / 05
                </span>
              </div>

              <div className="project-body">
                <div className="project-eyebrow">
                  {project.category}
                </div>

                <div className="project-title">
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.subtitle}</p>
                  </div>

                  <span>{project.number}</span>
                </div>

                <p>{project.description}</p>

                <div className="tags">
                  {project.technologies.map((tech) => (
                    <em key={tech}>{tech}</em>
                  ))}
                </div>

                <div className="project-actions">
                  {project.links.map((link) => (
                    <a
                      href={link.url}
                      key={link.label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-bottom reveal">
          <span>MORE PROJECTS & CODE</span>
          <a
            href="https://github.com/Hasnainpali"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}
