const skills = [
  {
    name: "HTML5",
    description: "Creating structured web pages",
    level: "Basic"
  },
  {
    name: "CSS3",
    description: "Styling and responsive layouts",
    level: "Basic"
  },
  {
    name: "JavaScript",
    description: "Interactive website functionality",
    level: "Basic"
  },
  {
    name: "React.js",
    description: "Building reusable UI components",
    level: "Learning"
  },
  {
    name: "Next.js",
    description: "Modern React web applications",
    level: "Learning"
  },
  {
    name: "PHP",
    description: "Server-side web development",
    level: "Basic"
  },
    {
    name: "Python",
    description: "Backened development (Django)",
    level: "Basic"
  },
  {
    name: "MySQL",
    description: "Database management",
    level: "Basic"
  },
  {
    name: "Bootstrap",
    description: "Responsive website design",
    level: "Basic"
  },
  {
    name: "UI/UX Design",
    description: "User interface and user experience",
    level: "Basic"
  },
  {
    name: "Microsoft Office",
    description: "Working with office productivity tools",
    level: "Basic"
  },
  {
    name: "Data Entry",
    description: "Data management and accurate data input",
    level: "Basic"
  }
];

export default function Skills() {
  return (
    <section className="skills" id="skills">

      <div className="skills-container">

        <div className="skills-heading">
          <p>MY TECHNICAL EXPERTISE</p>
          <h2>My <span>Skills</span></h2>
          <p className="skills-intro">
            Technologies and tools I use while learning
            and building web applications.
          </p>
        </div>

        <div className="skills-grid">

          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>

              <div className="skill-top">
                <h3>{skill.name}</h3>
                <span>{skill.level}</span>
              </div>

              <p>{skill.description}</p>

              <div className="skill-line"></div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}