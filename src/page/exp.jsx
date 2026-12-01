import "../css/exp.css";

function Experience() {
  const experiences = [
    {
      role: "IT Support",
      company: "Golden Gate American School",
      period: "Present",
      description:
        "Providing technical support and troubleshooting computer, software, and network-related issues.",
      skills: [
        "Troubleshooting",
        "Hardware",
        "Networking",
        "Technical Support",
      ],
    },
    {
      role: "Service Staff",
      company: "FINN",
      period: "8 Months",
      description:
        "Provided customer service, supported daily operations, worked with team members, and developed communication and problem-solving skills.",
      skills: ["Customer Service", "Teamwork", "Communication"],
    },
  ];

  return (
    <section className="experience">
      <div className="experience-content">
        <h3>MY JOURNEY</h3>

        <h1>Experience & Education</h1>

        <p className="experience-description">
          My professional experience, education, and journey toward becoming a
          developer.
        </p>

        <div className="experience-list">
          {experiences.map((item, index) => (
            <div className="experience-card" key={index}>
              <div className="experience-top">
                <div>
                  <h2>{item.role}</h2>
                  <h3>{item.company}</h3>
                </div>

                <span className="experience-period">{item.period}</span>
              </div>

              <p>{item.description}</p>

              <div className="experience-skills">
                {item.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="education-card">
          <h2>Education</h2>

          <h3>Computer Science</h3>

          <p>
            Currently studying Computer Science and developing my knowledge in
            programming, web development, databases, and computer technology.
          </p>

          <div className="experience-skills">
            <span>Programming</span>
            <span>Web Development</span>
            <span>Database</span>
            <span>Computer Science</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
