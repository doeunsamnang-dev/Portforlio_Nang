import "../css/project.css";

function Project() {
  const projects = [
    {
      name: "Smart Employee Management System",
      description:
        "A system for managing employees, attendance, departments, and reports.",
      tech: ["React", "Node.js", "MySQL"],
      github: "#",
      demo: "#",
    },
    {
      name: "Restaurant Ordering Website",
      description:
        "A responsive restaurant website where users can explore menus and products.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "#",
      demo: "#",
    },
    {
      name: "Personal Portfolio",
      description:
        "My personal portfolio website showcasing my skills, projects, and background.",
      tech: ["React", "CSS"],
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section className="projects">
      <div className="projects-content">
        <h3>MY WORK</h3>

        <h1>Featured Projects</h1>

        <p className="projects-description">
          Here are some projects I've built while learning and improving my
          development skills.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-image">
                <span>PROJECT {index + 1}</span>
              </div>

              <div className="project-info">
                <h2>{project.name}</h2>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a href={project.github}>GitHub</a>

                  <a href={project.demo}>Live Demo</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Project;
