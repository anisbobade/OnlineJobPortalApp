import React, { useState } from "react";
import ApiService from "../components/services/Apiservice";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Recruiter() {
  let [isLogin, setIsLogin] = useState(true);
  let [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: ""
  });

  let handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Recuiter LOGIN
  let handleLogin = (e) => {
    e.preventDefault();
    ApiService.saverecuiterlogin({
      email: formData.email,
      password: formData.password
    })
      .then((res) => {
        alert(res.data.msg);
        if (res.data.msg === "Verified") {
          window.location.href = "/recuiterdashboard";
        }
      })
     .catch((err) => {
  if (err.response && err.response.data) {
    console.error("Login error:", err.response.data);
  } else {
    console.error("Login error:", err.message);
  }
  alert("Cannot logging in");
});


  };

  // Recuiter REGISTER
  let handleRegister = (e) => {
    e.preventDefault();
    ApiService.saverecuiterregister({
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
      <h2 className="text-center mb-4">{isLogin ? "Recruiter Login" : "Recruiter Register"}</h2>

      {isLogin ? (
        // LOGIN FORM
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"  // changed to email type for validation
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
