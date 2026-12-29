const projects = [
  {
    number: "01",
    title: "Project One",
    category: "Web Development",
    description: "My first professional web development project.",
    status: "Coming Soon"
  },
  {
    number: "02",
    title: "Project Two",
    category: "Web Application",
    description: "A modern and responsive web application.",
    status: "Coming Soon"
  },
  {
    number: "03",
    title: "Project Three",
    category: "Next.js Development",
    description: "An interactive application built with Next.js.",
    status: "Coming Soon"
  }
];

export default function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="projects-container">

        <div className="projects-heading">
          <p>MY RECENT WORK</p>

          <h2>Featured <span>Projects</span></h2>

          <p className="projects-intro">
            Here are some of the projects I am planning
            to build and showcase in my portfolio.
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

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}