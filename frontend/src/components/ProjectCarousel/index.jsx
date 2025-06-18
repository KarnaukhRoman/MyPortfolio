import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './ProjectCarousel.scss';
import projects from '../../database/projects.json';

const ProjectCarousel = ({ onProjectClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Твої дані проектів
  

  // Автоматичне перегортання
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === projects.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, projects.length]);

  const handleProjectClick = (project) => {
    if (onProjectClick) {
      onProjectClick(project);
    }
  };

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? projects.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === projects.length - 1 ? 0 : currentIndex + 1);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className={`carousel ${!isAutoPlaying ? 'carousel--paused' : ''}`}>
      {/* Основний контейнер каруселі */}
      <div 
        className="carousel__container"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        onTouchStart={() => setIsAutoPlaying(false)}
        onTouchEnd={() => setIsAutoPlaying(true)}
      >
        {/* Слайди */}
        <div 
          className="carousel__slides"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {projects.map((project, index) => (
            <div key={project._id} className="carousel__slide">
              {/* Фонове зображення */}
              <div 
                className="carousel__slide-background"
                style={{
                  backgroundImage: `url(src/images/${project.main_image}), url(/api/placeholder/800/400)`                
                }}
                onClick={() => handleProjectClick(project)}
              />

              {/* Контент слайду */}
              <div 
                className="carousel__slide-content"
                onClick={() => handleProjectClick(project)}
              >
                <div className="carousel__slide-text">
                  <h2 className="carousel__slide-title">
                    {project.title}
                  </h2>
                  {/* <p className="carousel__slide-description">
                    {project.description}
                  </p> */}
                  
                  {/* Теги */}
                  <div className="carousel__slide-tags">
                    {project.tags.slice(0, 3).map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="carousel__slide-tag"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="carousel__slide-tag">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Кнопка для деталей */}
                  <div className="carousel__slide-details">
                    <span>Дивитися деталі</span>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Кнопки навігації */}
        <button 
          onClick={goToPrevious}
          className="carousel__nav-button carousel__nav-button--prev"
          aria-label="Попередній слайд"
        >
          <ChevronLeft />
        </button>
        
        <button 
          onClick={goToNext}
          className="carousel__nav-button carousel__nav-button--next"
          aria-label="Наступний слайд"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Індикатори */}
      <div className="carousel__indicators">
        {projects.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`carousel__indicator ${
              index === currentIndex ? 'carousel__indicator--active' : ''
            }`}
            aria-label={`Перейти до слайду ${index + 1}`}
          />
        ))}
      </div>

      {/* Лічильник слайдів */}
      <div className="carousel__counter">
        {currentIndex + 1} / {projects.length}
      </div>
    </div>
  );
};

export default ProjectCarousel;