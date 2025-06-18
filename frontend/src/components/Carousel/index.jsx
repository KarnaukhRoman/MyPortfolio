import { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./ProjectCarousel.scss";

function ProjectCarousel({ onProjectSelect }) {
  const [projects, setProjects] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    fetch("src/database/projects.json") // або інший шлях
      .then((res) => res.json())
      .then((data) => {
        setProjects(data);
        if (data.length > 0) onProjectSelect(data[0]);
      });
  }, []);
console.log(projects);

  useEffect(() => {
    if (projects.length === 0) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % projects.length);
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, [projects]);

  const scrollToIndex = (index) => {
    setCurrentIndex(index);
    onProjectSelect(projects[index]);
  };

  const scroll = (dir) => {
    let newIndex = currentIndex + (dir === "left" ? -1 : 1);
    if (newIndex < 0) newIndex = projects.length - 1;
    if (newIndex >= projects.length) newIndex = 0;
    scrollToIndex(newIndex);
  };

  return (
    <div className="carousel-wrapper">
      <button className="carousel-arrow left" onClick={() => scroll("left")}>
        <ChevronLeft size={32} />
      </button>

      <div className="carousel-window">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {projects.map((project) => (
            <div
              className="carousel-item"
              key={project._id}
              onClick={() => scrollToIndex(projects.indexOf(project))}
            >
              <img
                src={project.main_image}
                alt={project.title}
                className="carousel-image"
              />
              <div className="carousel-title">{project.title}</div>
            </div>
          ))}
        </div>
      </div>

      <button className="carousel-arrow right" onClick={() => scroll("right")}>
        <ChevronRight size={32} />
      </button>

      <div className="carousel-indicators">
        {projects.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === currentIndex ? "active" : ""}`}
            onClick={() => scrollToIndex(i)}
          ></span>
        ))}
      </div>
    </div>
  );
}

export default ProjectCarousel;
