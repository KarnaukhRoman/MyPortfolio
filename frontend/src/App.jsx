import { Routes, Route, Navigate } from 'react-router'
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Aboutme from './pages/About';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Admin from './pages/Admin';
import Page404 from './pages/Page404';
import './styles/global.scss';
import { AuthProvider, useAuth } from './context/AuthContext';

// Protected Route component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// import './App.css'
console.log("Base:", window.location.pathname);

function App() {
  return (
    <AuthProvider>
      <div className="blueprint-bg">
        <Header />
        <main className="container">
          <Routes>
            <Route path='/' element={<Home />}/>
            <Route path='/about' element={<Aboutme />}/>
            <Route path='/projects' element={<Projects />}/>
            <Route path='/projects/:id' element={<ProjectDetails />}/>
            <Route path='/contact' element={<Contact />}/>
            <Route path='/login' element={<Login />}/>
            <Route path='/admin' element={<ProtectedRoute><Admin /></ProtectedRoute>} />
            <Route path='*' element={<Page404 />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
};

export default App
