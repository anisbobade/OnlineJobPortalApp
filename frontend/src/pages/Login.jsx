import React, { useState } from "react";
import ApiService from "../components/services/Apiservice";
import 'bootstrap/dist/css/bootstrap.min.css';
import "../assets/css/pages.css";
import logo from "../assets/carriormitra.png";

export default function Login() {
  let [isLogin, setIsLogin] = useState(true);
  let [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    emailOrUsername: "",
    password: ""
  });

  let handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  let handleLogin = (e) => {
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

  let handleRegister = (e) => {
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
    <div className=" userbody d-flex justify-content-center align-items-center min-vh-100">
      <div className="userfrm">
        <div className="text-center mb-3">
          <img
            src={logo}
            alt="CareerMitra Logo"
            className="logo-img"
            style={{
              
            }}
          />
        </div>
        <h2 className="text-center "style={{marginTop:"-4vh",marginBottom:"3vh"}}>{isLogin ? "User Login" : "User Register"}</h2>

        {isLogin ? (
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
                className="text-primary toggle-link"
                onClick={() => setIsLogin(false)}
              >
                Register here
              </span>
            </p>
          </form>
        ) : (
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
                className="text-primary toggle-link"
                onClick={() => setIsLogin(true)}
              >
                Login here
              </span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
