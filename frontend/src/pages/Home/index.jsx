import './styles.scss';
import logo from '../../assets/logo.svg';
import diagram from '/diagram.svg';
import imgFB from '/fe_be.webp';

const Home = () => {
  const handleDownloadCV = () => {
    // Создаём ссылку для скачивания
    const link = document.createElement('a');
    link.href = '/CV.pdf'; // Путь к файлу CV в папке public
    link.download = 'Roman_Karnaukh_CV.pdf'; // Имя файла для скачивания
    link.target = '_blank';
    
    // Добавляем ссылку в DOM, кликаем по ней и удаляем
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="home">
      <section className="home__welcome">
        <div className="home__welcome-content">
          <div className="home__avatar-placeholder">
            {/* Здесь будет фото */}
           <img 
              src={`/images/i-am.jpg`} 
              alt={`je suis`}
              className="home__avatar-img"
            />
          </div>
          <div className="home__welcome-text">
            <div className="home__welcome-title-block">
              <h1 className="home__title">Bienvenue sur mon site !</h1>
            </div>
            <p className="home__desc">Je m'appelle Roman — un développeur web passionné par le code et la résolution de défis complexes.
Découvre mes projets, dans lesquels j'ai investi mon expérience et mon inspiration — ils en disent plus que des mots.</p>
            <button onClick={handleDownloadCV} className="home__cv-btn">Télécharger mon CV</button>
          </div>
        </div>
      </section>
      <section className="home__tech">
        <div className="home__tech-blocks">
          <h2 className="home__tech-title">Technologies utilisées pour construire ce portfolio</h2>
          <div className="home__tech-card home__tech-card--frontend">
            <div className="home__tech-card-title">FRONTEND</div>
            <div className="home__tech-list">
              <div className="home__tech-item"><i className="devicon-react-original colored"></i> REACT+VITE</div>
              <div className="home__tech-item"><i className="devicon-sass-original colored"></i> SASS + BEM</div>
            </div>
          </div>
          <div className="home__tech-card home__tech-card--diagram">
            {/* <img src={diagram} alt="Frontend-Backend Interaction" className="home__tech-diagram" /> */}
            <img src={imgFB} alt="Frontend-Backend Interaction" className="home__tech-diagram" />
          </div>
          <div className="home__tech-card home__tech-card--backend">
            <div className="home__tech-card-title">BACKEND</div>
            <div className="home__tech-list">
              <div className="home__tech-item"><i className="devicon-python-plain colored"></i> Python</div>
              <div className="home__tech-item"><i className="devicon-fastapi-plain colored"></i> FastAPI</div>
              <div className="home__tech-item"><i className="devicon-mongodb-plain colored"></i> MongoDB</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;