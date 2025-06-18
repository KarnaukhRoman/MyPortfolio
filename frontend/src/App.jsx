import { Routes, Route, Navigate } from 'react-router'
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Aboutme from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Admin from './pages/Admin';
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
            <Route path='/contact' element={<Contact />}/>
            <Route path='/login' element={<Login />}/>
            <Route path='/admin' element={<ProtectedRoute><Admin /></ProtectedRoute>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
};

export default App
