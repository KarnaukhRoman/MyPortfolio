import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import useFetch from '../../utils/hooks';
import { API_URL } from '../../main';
import Page404 from '../Page404';
import './ProjectDetails.scss';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Fetch all projects to find the specific one
  const { data: projects, loading, error } = useFetch(`${API_URL}/projects`);

  useEffect(() => {
    if (projects) {
      const foundProject = projects.find(p => p._id === id);
      if (foundProject) {
        setProject(foundProject);
      }
    }
  }, [projects, id]);

  const openGallery = (index) => {
    setCurrentImageIndex(index);
    setIsGalleryOpen(true);
  };

  const closeGallery = () => {
    setIsGalleryOpen(false);
  };

  const nextImage = () => {
    if (project.images) {
      setCurrentImageIndex((prev) => 
        prev === project.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (project.images) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? project.images.length - 1 : prev - 1
      );
    }
  };

  const handleKeyDown = (e) => {
    if (!isGalleryOpen) return;
    
    if (e.key === 'Escape') {
      closeGallery();
    } else if (e.key === 'ArrowRight') {
      nextImage();
    } else if (e.key === 'ArrowLeft') {
      prevImage();
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isGalleryOpen]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error loading project: {error}</div>;
  if (!projects) return <div>Loading...</div>;
  if (projects && !project) {
    // Show 404 if project not found
    return <Page404 />;
  }

  return (
    <div className="project-details-page">
      <div className="project-details-container">
        {/* Header with back button */}
        <header className="project-details-header">
          <button 
            onClick={() => navigate('/projects')}
            className="project-details-back-btn"
          >
            ← Back to Projects
          </button>
          <h1 className="project-details-title">{project.title}</h1>
        </header>

        {/* Main project image */}
        <section className="project-details-main">
          <div className="project-details-image">
            <img 
              src={`/src/images/${project.main_image}`} 
              alt={project.title}
              className="project-details-main-img"
            />
          </div>
        </section>

        {/* Project info */}
        <section className="project-details-info">
          <div className="project-details-description">
            <h2>Description</h2>
            <p>{project.description}</p>
          </div>

          {/* Tags */}
          <div className="project-details-tags">
            <h3>Technologies</h3>
            <div className="project-details-tags-list">
              {project.tags.map((tag, index) => (
                <span key={index} className="project-details-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Technologies details */}
          {project.tech && (
            <div className="project-details-tech">
              <h3>Technologies Used</h3>
              <ul className="project-details-tech-list">
                {project.tech.map((tech, index) => (
                  <li key={index} className="project-details-tech-item">
                    <strong>{tech.name}</strong> — {tech.purpose}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Complexity */}
          {project.complexity && (
            <div className="project-details-complexity">
              <h3>Project Complexity</h3>
              <div className="project-details-complexity-level">
                Level: {project.complexity.level}/5
              </div>
              {project.complexity.reasons && project.complexity.reasons.length > 0 && (
                <ul className="project-details-complexity-reasons">
                  {project.complexity.reasons.map((reason, index) => (
                    reason && <li key={index}>{reason}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Action buttons */}
          <div className="project-details-actions">
            {project.demo && (
              <a 
                href={project.demo} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="project-details-btn project-details-btn--demo"
              >
                View Demo
              </a>
            )}
            {project.github && (
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="project-details-btn project-details-btn--github"
              >
                View on GitHub
              </a>
            )}
          </div>
        </section>

        {/* Project gallery */}
        {project.images && project.images.length > 0 && (
          <section className="project-details-gallery">
            <h3>Project Screenshots</h3>
            <div className="project-details-gallery-grid">
              {project.images.map((image, index) => (
                <div 
                  key={index} 
                  className="project-details-gallery-item"
                  onClick={() => openGallery(index)}
                >
                  <img 
                    src={`/src/images/${image}`} 
                    alt={`${project.title} screenshot ${index + 1}`}
                    className="project-details-gallery-img"
                  />
                  <div className="project-details-gallery-overlay">
                    <span className="project-details-gallery-zoom">🔍</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Gallery Modal */}
      {isGalleryOpen && project.images && (
        <div className="gallery-modal">
          <div className="gallery-modal-content">
            <button className="gallery-modal-close" onClick={closeGallery}>
              ✕
            </button>
            
            <div className="gallery-modal-image-container">
              <img 
                src={`/src/images/${project.images[currentImageIndex]}`} 
                alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                className="gallery-modal-image"
              />
            </div>
            
            <div className="gallery-modal-nav">
              <button className="gallery-modal-nav-btn" onClick={prevImage}>
                ‹
              </button>
              <span className="gallery-modal-counter">
                {currentImageIndex + 1} / {project.images.length}
              </span>
              <button className="gallery-modal-nav-btn" onClick={nextImage}>
                ›
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetails; 