import React from 'react';
import {BrowserRouter as Router,Routes,Route,useLocation,} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Components
import Navbar from './components/Navbar';

// Pages
import Login from './pages/Login';
import About from './pages/About';             
import Admin from './pages/admin';
import Home from './pages/Home';
import Recruiter from './pages/recuiter';   
import Admindashboard from './pages/admindashboard';
import Userdashboard from './pages/userdashboard';

const AppRoutes = () => {
  const location = useLocation();

  // Hide Navbar on /admindashboard
  const hideNavbarRoutes = ['/admindashboard'];
  
  const shouldShowNavbar = !hideNavbarRoutes.includes(location.pathname);

  return (
    <>
      {shouldShowNavbar && <Navbar />}
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/login" element={<Login />} />
          <Route path="/recruiter" element={<Recruiter />} /> 
          <Route path="/admindashboard" element={<Admindashboard />} />
          <Route path="/userdashboard" element={<Userdashboard />} />

           
        </Routes>
      </div>
    </>
  );
};

const App = () => (
  <Router>
    <AppRoutes />
  </Router>
);

export default App;
