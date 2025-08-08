import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Apiservice from "../components/services/Apiservice";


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
    e.preventDefault(); // Prevent form reload

    // Send login request using Apiservice
    Apiservice.savelogin(this.state)
        .then((re) => {
            console.log("Full response:", re.data);

            // Check backend response message
            if (re.data.msg === "Verified") {
                alert("Login successful!");
                window.location.href = "/admindashboard";
            } else if (re.data.msg === "Invalid Admin") {
                alert("Login Failed: Invalid email, password, or secret key.");
            } else if (re.data.msg === "Database error") {
                alert("Login Failed: Server/database error.");
            } else {
                alert("Login Failed: " + re.data.msg); // fallback message
            }
        })
        .catch((err) => {
            console.error("Error during login:", err);
            alert("Something went wrong. Please try again.");
        });
};





    render() {
        return (
            <div className=" d-flex justify-content-center align-items-center vh-100" style={{backgroundColor:"#C9D6FF"}} >
                <div className=" p-4 bg-dark shadow rounded w-25"   >
                <h3 className="paradmfrm">Admin Login Form</h3> {/* 👈 New header added here */}
                    <form onSubmit={this.savelogin}>
                        <div className="mb-2">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                placeholder="Enter email"
                                value={this.state.email}
                                onChange={this.Unihandler}
                                required
                            />
                        </div>

                        <div className="mb-2">
                            <label>Password</label>
                            <input
                                type="password"
                                name="password"
                                className="form-control"
                                placeholder="Enter password"
                                value={this.state.password}
                                onChange={this.Unihandler}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label>Secret Key</label>
                            <input
                                type="password"
                                name="secretkey"
                                className="form-control"
                                placeholder="Enter secret key"
                                value={this.state.secretkey}
                                onChange={this.Unihandler}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-success w-100 mt-2" onClick={this.savelogin}>
                            Login 
                        </button>
                    </form>
                </div>
            </div>
        );
    }
}

export default Admin;


