import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './styles.scss';

// SVG-иконки (черно-белые)
const icons = {
  home: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12L12 3l9 9"/><path d="M9 21V9h6v12"/></svg>,
  about: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a8.38 8.38 0 0 1 13 0"/></svg>,
  projects: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="13" width="7" height="8"/><rect x="14" y="3" width="7" height="8"/><path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6"/></svg>,
  contact: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>,
  login: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
};

const getPageTitle = (pathname) => {
  switch (pathname) {
    case '/about': return 'About me';
    case '/projects': return 'Projects';
    case '/contact': return 'Contact';
    case '/login': return 'Login';
    case '/': return 'Home';
    default: return '';
  }
};

const menuItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About me' },
  { path: '/projects', label: 'Projects' },
  { path: '/contact', label: 'Contact' },
  // Manager и Login/Logout добавим отдельно
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useAuth();
  const pageTitle = getPageTitle(location.pathname);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate('/login');
  };

  // Формируем меню динамически
  const fullMenu = [
    ...menuItems.slice(0, 4), // Home, About, Projects, Contact
    ...(isLoggedIn ? [{ path: '/admin', label: 'Manager' }] : []), // вставляем Manager если залогинен
    {
      path: isLoggedIn ? '/logout' : '/login',
      label: isLoggedIn ? 'Logout' : 'Login',
      onClick: isLoggedIn ? handleLogout : undefined,
    },
  ];

  return (
    <header className="header">
      <div className="container header__container">
        <nav className="header__nav">
          {fullMenu.map((item, idx) =>
            item.onClick ? (
              <a
                href="#"
                className={`header__link${location.pathname === item.path ? ' header__link--active' : ''}`}
                onClick={item.onClick}
                key={item.label}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className={`header__link${location.pathname === item.path ? ' header__link--active' : ''}`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>
        <button className="header__burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">
          <span className="header__burger-icon" />
        </button>
      </div>
      {/* Мобильный header с названием страницы и бургером */}
      <div className="header__mobile-bar">
        <span className="header__mobile-title">{pageTitle}</span>
        <button className="header__mobile-burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">
          <span className="header__mobile-burger-icon" />
        </button>
      </div>
      {menuOpen && (
        <>
          <div className="header__mobile-overlay" onClick={() => setMenuOpen(false)} />
          <div className="header__slide-menu">
            <nav className="header__slide-nav">
              {fullMenu.map((item, idx) =>
                item.onClick ? (
                  <a
                    href="#"
                    className="header__slide-link"
                    onClick={item.onClick}
                    key={item.label + '-mobile'}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="header__slide-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>
          </div>
        </>
      )}
      {/*
      // СТАРЫЙ КОД МЕНЮ (для отката)
      {menuItems.map(item => {
        if (item.path === '/login') {
          return isLoggedIn ? (
            <a href="#" className="header__link" onClick={handleLogout} key="logout">Logout</a>
          ) : (
            <Link key={item.path} to={item.path} className={`header__link${location.pathname === item.path ? ' header__link--active' : ''}`}>
              {item.label}
            </Link>
          );
        }
        return (
          <Link key={item.path} to={item.path} className={`header__link${location.pathname === item.path ? ' header__link--active' : ''}`}>
            {item.label}
          </Link>
        );
      })}
      */}
    </header>
  );
};

export default Header;