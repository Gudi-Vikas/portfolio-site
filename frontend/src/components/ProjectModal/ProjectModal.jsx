import React, { useEffect, useState } from 'react';
import './ProjectModal.css';

const ProjectModal = ({ project, onClose }) => {
  // Handle case where project might not have all properties
  const projectImages = project.images?.length ? project.images : [project.image || project.src].filter(Boolean);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const projectTitle = project.title || 'Untitled Project';
  const projectDesc = project.desc || project.description || 'No description available';
  const projectTech = project.technologies || ['React', 'Vite', 'Node.js'];
  const projectStarted = project.started || 'Not specified';
  const projectCompleted = project.completed || 'In progress';
  const projectRepo = project.repo || '';
  const projectDemo = project.demo || '';
  const projectLinks = project.links || [
    ...(projectRepo ? [{ label: 'View Repository', url: projectRepo }] : []),
    ...(projectDemo ? [{ label: 'View Live Demo', url: projectDemo }] : []),
  ];
  const projectRole = project.role || '';
  const projectHighlights = project.highlights || [];
  const projectDecisions = project.decisions || [];
  const showPreviousImage = () => setActiveImage((current) => (current - 1 + projectImages.length) % projectImages.length);
  const showNextImage = () => setActiveImage((current) => (current + 1) % projectImages.length);

  useEffect(() => {
    const closeLightboxOnEscape = (event) => {
      if (event.key === 'Escape') setLightboxOpen(false);
    };

    window.addEventListener('keydown', closeLightboxOnEscape);
    return () => window.removeEventListener('keydown', closeLightboxOnEscape);
  }, []);

  return (
    <div className='project-modal-overlay' onClick={onClose}>
      <div className='project-modal' onClick={e => e.stopPropagation()} role='dialog' aria-modal='true' aria-label={`${projectTitle} project details`}>
        <button className='modal-close' type='button' onClick={onClose} aria-label='Close project details'>&times;</button>
        <div className='modal-content'>
          <div className='modal-left'>
            {projectImages.length > 0 && (
              <>
                <div className='modal-image-wrap'>
                  <img src={projectImages[activeImage]} alt={`${projectTitle} screenshot ${activeImage + 1}`} className='modal-img' />
                  {projectImages.length > 1 && (
                    <>
                      <button className='modal-image-nav modal-image-prev' type='button' onClick={showPreviousImage} aria-label='Show previous image'>&larr;</button>
                      <button className='modal-image-nav modal-image-next' type='button' onClick={showNextImage} aria-label='Show next image'>&rarr;</button>
                    </>
                  )}
                  <button className='modal-fullscreen-button' type='button' onClick={() => setLightboxOpen(true)}>
                    View full image <span aria-hidden='true'>↗</span>
                  </button>
                </div>
                {projectImages.length > 1 && (
                  <div className='modal-gallery' aria-label={`${projectTitle} screenshots`}>
                    {projectImages.map((image, index) => (
                      <button type='button' className={activeImage === index ? 'is-active' : ''} key={image} onClick={() => { setActiveImage(index); setLightboxOpen(false); }} aria-label={`Show screenshot ${index + 1}`}>
                        <img src={image} alt='' />
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
            <p className='modal-eyebrow'>Project case study</p>
            <h2 className='modal-overview-title'>{projectTitle}</h2>
            <p className='modal-overview-desc'>{projectDesc}</p>
            {projectHighlights.length > 0 && (
              <section className='modal-highlights' aria-labelledby='project-highlights'>
                <h3 id='project-highlights'>What I delivered</h3>
                <ul>
                  {projectHighlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </section>
            )}
            {projectDecisions.length > 0 && (
              <section className='modal-decisions' aria-labelledby='engineering-decisions'>
                <h3 id='engineering-decisions'>Engineering decisions</h3>
                <dl>
                  {projectDecisions.map((decision) => (
                    <div key={decision.title}>
                      <dt>{decision.title}</dt>
                      <dd>{decision.detail}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>
          <div className='modal-right modal-details-card'>
            <h3 className='modal-details-title'>Project Details</h3>
            <div className='modal-details-section'>
              <div className='modal-details-label'>Technologies</div>
              <div className='modal-tech-badges'>
                {Array.isArray(projectTech) ? projectTech.map((tech, i) => (
                  <span className='modal-tech-badge' key={i}>{tech}</span>
                )) : (
                  <span className='modal-tech-badge'>{projectTech}</span>
                )}
              </div>
            </div>
            {projectRole && (
              <div className='modal-details-section'>
                <div className='modal-details-label'>Role</div>
                <div className='modal-role'>{projectRole}</div>
              </div>
            )}
            <div className='modal-details-section'>
              <div className='modal-details-label'>Timeline</div>
              <div className='modal-timeline'>
                <div>Started: {projectStarted}</div>
                <div>Completed: {projectCompleted}</div>
              </div>
            </div>
            <div className='modal-details-section modal-links'>
              {projectLinks.map((link) => (
                <a href={link.url} target='_blank' rel='noopener noreferrer' className='modal-link' key={link.url}>
                  <span>{link.label}</span>
                  <span aria-hidden='true'>↗</span>
                </a>
              ))}
              {projectLinks.length === 0 && (
                <div className='modal-no-links'>Private repository (available upon request)</div>
              )}
            </div>
          </div>
        </div>
      </div>
      {lightboxOpen && (
        <div className='project-lightbox' role='dialog' aria-modal='true' aria-label={`${projectTitle} full-size image`} onClick={(event) => { setLightboxOpen(false); event.stopPropagation(); }}>
          <div className='project-lightbox-content' onClick={event => event.stopPropagation()}>
            <img src={projectImages[activeImage]} alt={`${projectTitle} full-size screenshot ${activeImage + 1}`} />
            {projectImages.length > 1 && (
              <>
                <button className='project-lightbox-nav project-lightbox-prev' type='button' onClick={showPreviousImage} aria-label='Show previous full-size image'>&larr;</button>
                <button className='project-lightbox-nav project-lightbox-next' type='button' onClick={showNextImage} aria-label='Show next full-size image'>&rarr;</button>
              </>
            )}
            <button className='project-lightbox-close' type='button' onClick={() => setLightboxOpen(false)} aria-label='Close full-size image'>&times;</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectModal;
