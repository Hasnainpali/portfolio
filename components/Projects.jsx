
const projects = [
  // {
  //   number: "01",
  //   name: "ShopHisaab",
  //   subtitle: "Multi-Shop Business Management SaaS",
  //   category: "PERSONAL SAAS · FULL STACK",
  //   status: "IN DEVELOPMENT",
  //   description:
  //     "A multi-shop business management platform designed to help retailers manage daily business operations through a single application.",
  //   highlights: [
  //     "Developing dashboard workflows for sales, purchases, products, customers, suppliers and expenses.",
  //     "Building reusable interfaces for shop management, account handling and subscription workflows.",
  //     "Integrating frontend features with REST APIs using RTK Query and managing application state with Redux Toolkit.",
  //   ],
  //   image: "/images/Mern.jpg",
  //   featured: true,
  //   technologies: [
  //     "Next.js",
  //     "React.js",
  //     "Node.js",
  //     "MongoDB",
  //     "Redux Toolkit",
  //     "RTK Query",
  //     "Ant Design",
  //     "Tailwind CSS",
  //   ],
  //   links: [
  //     {
  //       label: "Explore QA Build",
  //       url: "https://shophisaab-client-qa.vercel.app/",
  //     },
  //     {
  //       label: "Frontend Code",
  //       url: "https://github.com/Hasnainpali/shophisaab_client",
  //     },
  //   ],
  // },
  {
    number: "01",
    name: "Soneri Business Now",
    subtitle: "Banking Platform",
    category: "PROFESSIONAL · FINTECH",
    description:
      "Contributed to frontend development for a business banking platform, working on responsive interfaces and data-driven application workflows.",
    highlights: [
      "Developed and maintained React components for banking dashboard interfaces and business workflows.",
      "Integrated REST APIs to retrieve and display application data across frontend screens.",
      "Worked with Redux Toolkit and modern UI libraries to maintain consistent layouts and application behavior.",
    ],
    image: "/images/Soneri.png",
    technologies: [
      "React.js",
      "JavaScript",
      "Redux Toolkit",
      "Ant Design",
      "Tailwind CSS",
      "REST APIs",
    ],
    links: [],
  },
  {
    number: "02",
    name: "Jubilee Life Insurance",
    subtitle: "Insurance Dashboard",
    category: "PROFESSIONAL · INSURANCE",
    description:
      "Worked on insurance dashboard interfaces, focusing on responsive layouts, reusable components and API-driven frontend functionality.",
    highlights: [
      "Developed and updated responsive dashboard interfaces using React.js and Material UI.",
      "Integrated REST APIs to retrieve and present policy-related information.",
      "Improved UI consistency by refining reusable components, layouts and frontend behavior.",
    ],
    image: "/images/Jubliee.jpg",
    technologies: [
      "React.js",
      "JavaScript",
      "Material UI",
      "Bootstrap",
      "REST APIs",
    ],
    links: [],
  },
  {
    number: "03",
    name: "PF Journeys",
    subtitle: "Travel & Tourism Platform",
    category: "PERSONAL PROJECT",
    description:
      "A travel website designed to present destinations, tour packages and travel experiences through a responsive and user-friendly interface.",
    highlights: [
      "Created responsive website sections to showcase destinations, travel packages and galleries.",
      "Organized travel content into clear layouts to make browsing and exploring easier.",
      "Added inquiry-focused sections to help visitors connect with the travel business.",
    ],
    image: "/images/PF Jourenys.png",
    technologies: [
      "React.js",
      "JavaScript",
      "API Integration",
      "CSS",
      "Responsive UI",
    ],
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
      "A business website created to present shuttering and construction-related products with clear product information and customer inquiry options.",
    highlights: [
      "Built responsive website sections to present products and business information.",
      "Created product-focused layouts and gallery sections for a better browsing experience.",
      "Structured the interface to make business details and customer inquiries easy to access.",
    ],
    image: "/images/Shuttering.png",
    technologies: [
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "JavaScript",
      "Responsive Design",
    ],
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
            From professional work to{" "}
            <span className="gradient-text">personal products.</span>
          </h2>

          <p>
            A selection of professional projects and personal products
            showcasing my experience in React development, frontend
            architecture, API integration and responsive web design.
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
                  {project.number} / {String(projects.length).padStart(2, "0")}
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

                {project.status && (
                  <span className="project-status">
                    {project.status}
                  </span>
                )}

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-highlights">
                  <strong>KEY CONTRIBUTIONS</strong>

                  <ul>
                    {project.highlights.map((highlight, index) => (
                      <li key={index}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <div className="tags">
                  {project.technologies.map((tech) => (
                    <em key={tech}>{tech}</em>
                  ))}
                </div>

                {project.links.length > 0 && (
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
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="projects-bottom reveal">
          <span>MORE PROJECTS &amp; CODE</span>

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
