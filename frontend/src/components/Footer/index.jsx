import './styles.scss';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="footer__social">
          <a href="#" className="footer__social-link" aria-label="LinkedIn">
            <i className="devicon-linkedin-plain"></i>
          </a>
          <a href="#" className="footer__social-link" aria-label="GitHub">
            <i className="devicon-github-original"></i>
          </a>
          <a href="#" className="footer__social-link" aria-label="Telegram">
            <i className="devicon-telegram-plain"></i>
          </a>
        </div>
        <div className="footer__copyright">
          © {currentYear} All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;