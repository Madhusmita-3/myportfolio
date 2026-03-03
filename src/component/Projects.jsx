import React from "react";

const Projects = () => {
  const projects = [
    {
      title: "CraftVerse",
      desc: `Developed Craft Verse, a dynamic product-crafting platform using HTML,
      CSS, JavaScript, Spring Boot, MySQL, and Visual Studio Code, enabling users to
      create, customize, and manage handcrafted product listings through an intuitive interface.`,
    },
    {
      title: "Surplus food donors with local food banks",
      desc: `Created an interactive website using HTML, CSS, JavaScript that connects
      surplus food donors with local food banks, providing a platform for users to
      easily donate food and track its impact on reducing hunger in the community.`,
    },
    {
      title: "Bank Management System",
      desc: `Developed a console-based bank management system using Python that allows users
      to create accounts, deposit and withdraw money, check balances, and manage customer
      records with secure transaction handling.`,
    },
  ];

  return (
    <section className="projects-3d">
      <h2 className="projects-title">
        My <span>Projects</span>
      </h2>

      <div className="timeline">
        {projects.map((project, index) => (
          <div
            className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
            key={index}
          >
            <div className="project-card">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <span className="tech-tag">Full Stack Project</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
