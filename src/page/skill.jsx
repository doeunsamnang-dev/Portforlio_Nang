import "../css/skill.css";
function Skill() {
  const skills = [
    {
      title: "Frontend Development",
      items: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      title: "Backend Development",
      items: ["Node.js", "Express.js", "REST API"],
    },
    {
      title: "Database",
      items: ["MySQL", "SQL"],
    },
    {
      title: "Tools & Software",
      items: ["Git", "GitHub", "VS Code", "Claude code", "Chat GPT"],
    },
  ];

  return (
    <section className="skills">
      <div className="skills-content">
        <h3>MY SKILLS</h3>

        <h1>Technologies I Work With</h1>

        <p>
          I'm continuously learning and improving my technical skills to build
          better applications and solve real-world problems.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <h2>{skill.title}</h2>

              <div className="skill-list">
                {skill.items.map((item) => (
                  <span className="skill-item" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skill;
