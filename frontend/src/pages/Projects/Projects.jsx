import React, { useState } from 'react';
import ProjectsGrid from '../../components/ProjectsGrid/ProjectsGrid';
import { portfolioData } from '../../data/portfolioData';
import './Projects.css';

const Projects = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className={`projects-page${modalOpen ? ' modal-open' : ''}`}>
        <h1 className='projects-title'>Projects</h1>
        <p className='projects-subtitle'>Production-oriented full-stack systems built around secure data boundaries, asynchronous workflows, and real users.</p>
        <ProjectsGrid 
          projects={portfolioData.projects}
          setModalOpen={setModalOpen} 
        />
      </div>
    </>
  );
};

export default Projects;

