// У твоєму головному компоненті
import { useState } from 'react';
import ProjectCarousel from '../../components/ProjectCarousel';
import './styles.scss';

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const handleProjectClick = (project) => {
    console.log('Вибраний проект:', project);
    setSelectedProject(project);
    setShowDetails(false);
    // Тут можеш відкрити модалку, перейти на сторінку проекту і т.д.
  };

  const handleShowDetails = () => {
    setShowDetails(true);
  };

  return (
    <div className="projects-page">
      <section className="projects-carousel">
        <div className="projects-carousel__content">
          <ProjectCarousel onProjectClick={handleProjectClick} />
        </div>
      </section>

      {selectedProject && (
        <section className="project-info">
          <div className="project-brief">
            <h2 className="project-brief__title">{selectedProject.title}</h2>
            
            <div className="project-brief__tags">
              {selectedProject.tags && selectedProject.tags.map((tag, i) => (
                <span className="project-brief__tag" key={i}>{tag}</span>
              ))}
            </div>
            
            <p className="project-brief__desc">{selectedProject.description}</p>
            
            <div className="project-brief__actions">
              {selectedProject.demo && (
                <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer" className="project-brief__btn">
                  Demo
                </a>
              )}
              {selectedProject.github && (
                <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="project-brief__btn">
                  GitHub
                </a>
              )}
              <button className="project-brief__btn project-brief__btn--details" onClick={handleShowDetails}>
                More details
              </button>
            </div>
          </div>
        </section>
      )}

      {selectedProject && showDetails && (
        <section className="project-details">
          <h3 className="project-details__subtitle">Project description</h3>
          <div className="project-details__tech">
            <h4>Technologies:</h4>
            <ul>
              {selectedProject.tech && selectedProject.tech.map((t, i) => (
                <li key={i}><b>{t.name}</b> — {t.purpose}</li>
              ))}
            </ul>
          </div>
          {selectedProject.complexity && (
            <div className="project-details__complexity">
              <h4>Complexity:</h4>
              <span className="project-details__level">Level: {selectedProject.complexity.level}</span>
              <ul>
                {selectedProject.complexity.reasons && selectedProject.complexity.reasons.map((r, i) => r && <li key={i}>{r}</li>)}
              </ul>
            </div>
          )}
          {selectedProject.images && selectedProject.images.length > 0 && (
            <div className="project-details__gallery">
              {selectedProject.images.map((img, i) => (
                <img src={"src/images/"+img} alt="project screenshot" key={i} className="project-details__img" />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default Projects;