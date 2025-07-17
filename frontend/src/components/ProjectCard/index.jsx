import { Link } from 'react-router-dom';
import './ProjectCard.scss';

const ProjectCard = ({ project }) => {
  const { _id, title, description, tags, main_image } = project;

  return (
    <Link to={`/projects/${_id}`} className="project-card">
      <div className="project-card__image">
        <img 
          src={`/src/images/${main_image}`} 
          alt={title}
          className="project-card__img"
        />
      </div>
      
      <h3 className="project-card__title">{title}</h3>
      
      <p className="project-card__description">
        {description.length > 120 
          ? `${description.substring(0, 120)}...` 
          : description
        }
      </p>
      
      <div className="project-card__technologies">
        {tags.slice(0, 3).map((tag, index) => (
          <span key={index} className="project-card__tech">
            {tag}
          </span>
        ))}
        {tags.length > 3 && (
          <span className="project-card__tech project-card__tech--more">
            +{tags.length - 3}
          </span>
        )}
      </div>
    </Link>
  );
};

export default ProjectCard; 