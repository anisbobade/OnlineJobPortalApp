import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Apiservice from "../components/services/Apiservice";
import logo from "../assets/carriormitra.png";

class Admin extends React.Component {
    constructor() {
        super();
        this.state = {
            email: "",
            password: "",
            secretkey: ""
        };
    }

    Unihandler = (e) => {
        this.setState({ [e.target.name]: e.target.value });
    };

    savelogin = (e) => {
        e.preventDefault();

        Apiservice.savelogin(this.state)
            .then((re) => {
                console.log("Full response:", re.data);

                if (re.data.msg === "Verified") {
                    alert("Login successful!");
                    window.location.href = "/admindashboard";
                } else if (re.data.msg === "Invalid Admin") {
                    alert("Login Failed: Invalid email, password, or secret key.");
                } else if (re.data.msg === "Database error") {
                    alert("Login Failed: Server/database error.");
                } else {
                    alert("Login Failed: " + re.data.msg);
                }
            })
            .catch((err) => {
                console.error("Error during login:", err);
                alert("Something went wrong. Please try again.");
            });
    };

    render() {
        return (
            <div
                className="Adminbdy d-flex justify-content-center align-items-center vh-100"
               
            >
                <div className="adminfrm ">
                    
                  
                    <div className="text-center mb-4">
                        <img
                            src={logo}
                            alt="CareerMitra Logo"
                            style={{
                                height: "100px",
                                width: "auto",
                                objectFit: "contain",
                                marginTop:"-5vh"
                            }}
                        />
                        <h3 className="text-white" style={{marginTop:"-2vh"}}>Admin Login Form</h3>
                    </div>

                    <form onSubmit={this.savelogin}>
                        <div className="mb-2">
                            <label className="text-white">Email</label>
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                placeholder="Enter Your Email"
                                value={this.state.email}
                                onChange={this.Unihandler}
                                required
                            />
                        </div>

                        <div className="mb-2">
                            <label className="text-white">Password</label>
                            <input
                                type="password"
                                name="password"
                                className="form-control"
                                placeholder="Enter Your Password"
                                value={this.state.password}
                                onChange={this.Unihandler}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="text-white">Secret Key</label>
                            <input
                                type="password"
                                name="secretkey"
                                className="form-control"
                                placeholder="Enter Secret Key"
                                value={this.state.secretkey}
                                onChange={this.Unihandler}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-success w-100 mt-2"
                        >
                            Login
                        </button>
                    </form>
                </div>
            </div>
        );
    }
}

export default Admin;
