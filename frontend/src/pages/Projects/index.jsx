import { useState } from 'react';
import useFetch from '../../utils/hooks';
import { API_URL } from '../../main';
import ProjectCard from '../../components/ProjectCard';
import './styles.scss';

function Projects() {
  // Fetch projects from API
  const { data: projects, loading, error } = useFetch(`${API_URL}/projects`);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error loading projects: {error}</div>;
  if (!projects) return <div>Loading...</div>;

  return (
    <div className="projects">
      <section className="projects-main">
        <div className="projects-main__content">
          <h1 className="projects-title">Mes Projets</h1>
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Projects;