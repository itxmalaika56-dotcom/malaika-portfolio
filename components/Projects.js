const projects = [
  {
    number: "01",
    title: "StyleCart",
    category: "Online Fashion Shopping Website",
    description:
      "My first web development project. I built StyleCart, an online fashion shopping website where users can explore products, add items to cart and enjoy a modern shopping experience.",
    status: "Live Project",
    liveLink: "https://style-cart-zeta.vercel.app/",
    githubLink: "https://github.com/itxmalaika56-dotcom/StyleCart"
  },
  {
    number: "02",
    title: "Fast Food Restaurant Website",
    category: "Restaurant Website",
    description: "A modern restaurant website developed using Python Django, HTML and CSS.It allows visitors to explore the restaurant, menu, services, gallery and contact information.",
    technology: "Python Django, HTML5, CSS3",
    status: "Live project",
    liveLink: "https://fastfood-django.vercel.app/",
    githubLink: "https://github.com/itxmalaika56-dotcom/fastfood-django"
  },
];

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        <div className="projects-heading">
          <p>MY RECENT WORK</p>

          <h2>Featured <span>Projects</span></h2>

          <p className="projects-intro">
            Here are some of the projects I have built
            and continue to develop as a web developer.
          </p>
        </div>

        <div className="projects-grid">

          {projects.map((project) => (

            <div className="project-card" key={project.number}>

              <div className="project-number">
                {project.number}
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-status">
                {project.status}
              </div>

              {project.liveLink && (
                <div className="project-links">

                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Live Project ↗
                  </a>

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Source Code ↗
                  </a>

                </div>
              )}

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}