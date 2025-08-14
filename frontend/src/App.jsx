import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// Components
import Navbar from "./components/Navbar";

// Pages
import Login from "./pages/Login";
import About from "./pages/About";
import Admin from "./pages/admin";
import Home from "./pages/home";
import Recuiter from "./pages/recuiter";
import Admindashboard from "./pages/admindashboard";
import Userdashboard from "./pages/userdashboard";

import Recuiterdashboard from "./pages/recuiterdashboard";
import RProfile from "./pages/rprofile"; 
import Rdetails from "./pages/rdetails";        
import CompanyDetails from "./pages/companydetails";
import PostJobs from  "./pages/postjobs";
import RappStatus from "./pages/rappstatus";


// User sub-pages
import Profile from "./pages/profile";
import ApplyJobs from "./pages/applyjobs";
import ViewApplicationStatus  from "./pages/viewapplicationstatus";
import AppliedJobs from "./pages/appliedjobs";
import SavedJobs from "./pages/savedjobs";


// Admin sub-pages
import ViewUser from "./pages/viewuser";
import ViewRec from "./pages/viewrecuiter";



const AppRoutes = () => {
  const location = useLocation();

  // Hide Navbar on admin/user dashboards and subpages
  const hideNavbarRoutes = ["/admindashboard", "/userdashboard", "/recuiterdashboard"];

  const shouldShowNavbar = !hideNavbarRoutes.some((path) =>
    location.pathname.startsWith(path)
  );

  return (
    <>
      {shouldShowNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<Login />} />
        <Route path="/recuiter" element={<Recuiter />} />

        {/* Admin dashboard with nested routes */}
        <Route path="/admindashboard" element={<Admindashboard />}>
          <Route index element={<div>Welcome to Admin Dashboard</div>} />
          <Route path="viewuser" element={<ViewUser />} />
          <Route path="viewrecruiter" element={<ViewRec />} />
        </Route>

        {/* User dashboard with nested routes */}
       
<Route path="/userdashboard" element={<Userdashboard />}>
  <Route index element={<div>Welcome to User Dashboard</div>} />
  <Route path="profile" element={<Profile />} />
  <Route path="applyjobs" element={<ApplyJobs />} />
  <Route path="viewapplicationstatus" element={<ViewApplicationStatus />} />
  <Route path="appliedjobs" element={<AppliedJobs />} />
  <Route path="savedjobs" element={<SavedJobs />} />
</Route>

     {/* Recuiter dashboard with nested routes */}
       <Route path="/recuiterdashboard" element={<Recuiterdashboard />}>
        <Route index element={<div>Welcome to Recruiter Dashboard</div>} />
        <Route path="rprofile" element={<RProfile />} />
        <Route path="rdetails" element={<Rdetails />} />
        <Route path="companydetails" element={<CompanyDetails />} />
        <Route path="postjobs" element={<PostJobs />} />
        <Route path="rappstatus" element={<RappStatus />} />
      </Route>

        {/* 404 fallback */}
        <Route path="*" element={<div>Page Not Found</div>} />
      </Routes>
    </>
  );
};

const App = () => (
  <Router>
    <AppRoutes />
  </Router>
);

export default App;
