import React, { useState } from 'react';
import './ProjectCard.css';

const ProjectCard = ({ project, onSelect }) => {
  const images = project.images?.length ? project.images : [project.image];
  const [activeImage, setActiveImage] = useState(0);
  const showPreviousImage = () => setActiveImage((current) => (current - 1 + images.length) % images.length);
  const showNextImage = () => setActiveImage((current) => (current + 1) % images.length);

  return (
    <article className='project-card'>
      <button className='project-preview' type='button' onClick={onSelect} aria-label={`Open ${project.title} project details`}>
        <img src={images[activeImage]} alt={`${project.title} preview`} className='project-img' />
        <span className='project-image-overlay'>View case study <span aria-hidden='true'>↗</span></span>
      </button>
      {images.length > 1 && (
        <div className='project-image-navigation' aria-label={`${project.title} image navigation`}>
          <button type='button' onClick={showPreviousImage} aria-label='Show previous image'>&larr;</button>
          <span>{activeImage + 1} / {images.length}</span>
          <button type='button' onClick={showNextImage} aria-label='Show next image'>&rarr;</button>
        </div>
      )}
    <div className='project-info'>
        <div className='project-heading'>
          <h2>{project.title}</h2>
          <span className='project-image-count'>{images.length} visual{images.length === 1 ? '' : 's'}</span>
        </div>
        <p>{project.description}</p>
        <div className='project-technologies'>
          {project.technologies.slice(0, 3).map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <button className='project-details-button' type='button' onClick={onSelect}>Explore project <span aria-hidden='true'>→</span></button>
    </div>
    </article>
  );
};

export default ProjectCard;
