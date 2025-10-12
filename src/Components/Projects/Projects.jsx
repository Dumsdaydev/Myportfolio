import React from 'react';
import './Projects.css';
import project1 from '../../assets/project_1.jpg';
import project2 from '../../assets/project_2.jpg';
import project3 from '../../assets/project_3.jpg';

const Projects = () => {
  const projectList = [
    {
      title: 'Dumsday Website',
      description: 'A modern multi-page website built with React, featuring smooth navigation and responsive design.',
      image: project1,
      link: 'https://dumsday-website.vercel.app'
    },
    {
      title: 'Edusity',
      description: 'A React app that lets users check for their academic updates.',
      image: project2,
      link: 'https://edusity-five-phi.vercel.app'
    },
    {
      title: 'My Portfolio',
      description: 'A clean portfolio UI built with Vite + React showcasing creative design elements and animations.',
      image: project3,
      link: 'https://myportfolio-self-seven.vercel.app'
    }
  ];

  return (
    <section className="projects" id="projects">
      <h2>My <span>Projects</span></h2>

      <div className="projects-container">
        {projectList.map((project, index) => (
          <div key={index} className="project-card">
            <img src={project.image} alt={project.title} />
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn">View Project</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
