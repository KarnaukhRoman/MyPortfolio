import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import AdminAbout from '../../components/AdminAbout';
import AdminProjects from '../../components/AdminProjects';
import './Admin.scss';

function Admin() {
  const [section, setSection] = useState('about');
  const { user } = useAuth();

  return (
    <div className="admin-page">
      <div className="admin-content">
        <header className="admin-header">
          <h1 className="admin-header__title">Panneau d'administration</h1>
          {user && (
            <p className="admin-header__welcome">Welcome back, {user.name}!</p>
          )}
        </header>
        
        <div className="admin-section">
          <div className="admin-navigation">
            <button
              className={`admin-btn${section === 'about' ? ' active' : ''}`}
              onClick={() => setSection('about')}
            >
              About
            </button>
            <button
              className={`admin-btn${section === 'projects' ? ' active' : ''}`}
              onClick={() => setSection('projects')}
            >
              Projects
            </button>
          </div>
          
          <div className="admin-section__content">
            {section === 'about' && <AdminAbout />}
            {section === 'projects' && <AdminProjects />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin; 