// import React, { useState } from "react";
// import "../pages/pages.css";
// import Apiservice from "../components/services/Apiservice";

// let Login = () => {
//   // Tab switch
//   const [activeTab, setActiveTab] = useState("login");

//   // Register state
//   const [registerData, setRegisterData] = useState({
//     name: "",
//     username: "",
//     email: "",
//     password: ""
//   });

//   // Login state
//   const [loginData, setLoginData] = useState({
//     emailOrUsername: "",
//     password: ""
//   });

//   // Switch tabs
//   const handleTabClick = (tab) => {
//     setActiveTab(tab);
//   };

//   // Handle register input
//   const handleRegisterChange = (e) => {
//     const { name, value } = e.target;
//     setRegisterData((prevData) => ({
//       ...prevData,
//       [name]: value
//     }));
//   };

//   // Handle login input
//   const handleLoginChange = (e) => {
//     const { name, value } = e.target;
//     setLoginData((prevData) => ({
//       ...prevData,
//       [name]: value
//     }));
//   };

//   // Submit registration
//   const handleRegisterSubmit = (e) => {
//     e.preventDefault();
//     Apiservice.saveregister(registerData)
//       .then((res) => {
//         console.log("Register Response:", res.data);
//         alert(res.data.msg);
//         if (res.data.msg === "Registered Successfully") {
//           setActiveTab("login");
//         }
//       })
//       .catch((err) => {
//         console.error("Registration error:", err);
//         alert("Registration failed. Try again.");
//       });
//   };

//   // Submit login
//   const handleLoginSubmit = (e) => {
//     e.preventDefault();
//     Apiservice.saveuserlogin(loginData)
//       .then((res) => {
//         console.log("Login Response:", res.data);
//         alert(res.data.msg);
//         if (res.data.msg === "Verified") {
//           window.location.href = "/userdashboard";
//         }
//       })
//       .catch((err) => {
//         console.error("Login error:", err);
//         alert("Login failed. Try again.");
//       });
//   };

//   return (
//     <div className="log-sign-page">
//       <div className="sinregfrm">
//         <ul className="tab-nav">
//           <li
//             className={activeTab === "login" ? "active" : ""}
//             onClick={() => handleTabClick("login")}
//           >
//             Login
//           </li>
//           <li
//             className={activeTab === "register" ? "active" : ""}
//             onClick={() => handleTabClick("register")}
//           >
//             New Register
//           </li>
//         </ul>

//         {activeTab === "login" ? (
//           <div className="tab-content">
//             <form onSubmit={handleLoginSubmit}>
//               <div className="form-group">
//                 <label htmlFor="loginEmail">Email or Username</label>
//                 <input
//                   type="text"
//                   id="loginEmail"
//                   name="emailOrUsername"
//                   className="form-control"
//                   value={loginData.emailOrUsername}
//                   onChange={handleLoginChange}
//                   required
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="loginPassword">Password</label>
//                 <input
//                   type="password"
//                   id="loginPassword"
//                   name="password"
//                   className="form-control"
//                   value={loginData.password}
//                   onChange={handleLoginChange}
//                   required
//                 />
//               </div>
//               <button type="submit" className="btn btn-success w-100 mt-2">
//                 Login
//               </button>
//             </form>
//           </div>
//         ) : (
//           <div className="tab-content">
//             <form onSubmit={handleRegisterSubmit}>
//               <div className="form-group">
//                 <label htmlFor="registerName">Name</label>
//                 <input
//                   type="text"
//                   id="registerName"
//                   name="name"
//                   className="form-control"
//                   value={registerData.name}
//                   onChange={handleRegisterChange}
//                   required
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="registerUsername">Username</label>
//                 <input
//                   type="text"
//                   id="registerUsername"
//                   name="username"
//                   className="form-control"
//                   value={registerData.username}
//                   onChange={handleRegisterChange}
//                   required
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="registerEmail">Email</label>
//                 <input
//                   type="email"
//                   id="registerEmail"
//                   name="email"
//                   className="form-control"
//                   value={registerData.email}
//                   onChange={handleRegisterChange}
//                   required
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="registerPassword">Password</label>
//                 <input
//                   type="password"
//                   id="registerPassword"
//                   name="password"
//                   className="form-control"
//                   value={registerData.password}
//                   onChange={handleRegisterChange}
//                   required
//                 />
//               </div>
//               <button type="submit" className="btn btn-primary w-100 mt-2">
//                 Register
//               </button>
//             </form>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from "react";
import ApiService from "../components/services/Apiservice"; // adjust path to your file
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true); 
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    emailOrUsername: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // USER LOGIN
  const handleLogin = (e) => {
    e.preventDefault();
    ApiService.saveuserlogin({
      emailOrUsername: formData.emailOrUsername,
      password: formData.password
    })
      .then((res) => {
        alert(res.data.msg);
        if (res.data.msg === "Verified") {
          window.location.href = "/userdashboard";
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Error while logging in");
      });
  };

  // USER REGISTER
  const handleRegister = (e) => {
    e.preventDefault();
    ApiService.saveregister({
      name: formData.name,
      username: formData.username,
      email: formData.email,
      password: formData.password
    })
      .then((res) => {
        alert(res.data.msg);
        if (res.data.msg === "Registered Successfully") {
          setIsLogin(true);
          setFormData({
            name: "",
            username: "",
            email: "",
            emailOrUsername: "",
            password: ""
          });
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Error while registering");
      });
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="text-center mb-4">{isLogin ? "User Login" : "User Register"}</h2>

      {isLogin ? (
        // LOGIN FORM
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label>Email or Username</label>
            <input
              type="text"
              name="emailOrUsername"
              className="form-control"
              value={formData.emailOrUsername}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button className="btn btn-primary w-100">Login</button>
          <p className="text-center mt-3">
            Don't have an account?{" "}
            <span
              className="text-primary"
              style={{ cursor: "pointer" }}
              onClick={() => setIsLogin(false)}
            >
              Register here
            </span>
          </p>
        </form>
      ) : (
        // REGISTER FORM
        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label>Username</label>
            <input
              type="text"
              name="username"
              className="form-control"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button className="btn btn-success w-100">Register</button>
          <p className="text-center mt-3">
            Already have an account?{" "}
            <span
              className="text-primary"
              style={{ cursor: "pointer" }}
              onClick={() => setIsLogin(true)}
            >
              Login here
            </span>
          </p>
        </form>
      )}
    </div>
  );
}
