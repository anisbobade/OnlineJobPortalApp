import React, { useState } from "react";
import "../assets/css/pages.css";
import logo from "../assets/carriormitra.png";

let Rdetails = () => {
  let [formData, setFormData] = useState({
    recruiterName: "",
    companyName: "",
    companyDomain: "",
    companyLocation: "",
    email: "",
    contactNumber: "",
    dob: "",
    address: "",
    joiningDate: "",
    prevCompanyName: "",
    prevCompanyExp: "",
  });

  let [successMsg, setSuccessMsg] = useState("");

  // Handle input change
  let handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // Handle submit
  let handleSubmit = (e) => {
    e.preventDefault();

    console.log("Submitted Data:", formData);

    setSuccessMsg("Details submitted successfully!");

    setFormData({
      recruiterName: "",
      companyName: "",
      companyDomain: "",
      companyLocation: "",
      email: "",
      contactNumber: "",
      dob: "",
      address: "",
      joiningDate: "",
      prevCompanyName: "",
      prevCompanyExp: "",
    });

    setTimeout(() => {
      setSuccessMsg("");
    }, 3000);
  };

  return (
    <div className="rdetails container justify-content-center align-items-center">
  
      <div className="text-center mb-3">
                        <img
                            src={logo}
                            alt="CareerMitra Logo"
                            style={{
                                height: "100px",
                                width: "auto",
                                objectFit: "contain",
                               
                            }}
                        />
                    </div>
      <h2 className="mb-3 text-center" style={{marginTop:"-5vh"}}>Add Recruiter Details</h2>
      <p className="text-center">
        Here you can add your details. Make sure to fill in all the required fields.
      </p>

      <form className="row g-3 " style={{ padding:"2vh"}} onSubmit={handleSubmit}>
        <div className="col-md-6">
          <label htmlFor="recruiterName" className="form-label">Recruiter Name</label>
          <input type="text" className="form-control" id="recruiterName" value={formData.recruiterName} onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <label htmlFor="companyName" className="form-label">Company Name</label>
          <input type="text" className="form-control" id="companyName" value={formData.companyName} onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <label htmlFor="companyDomain" className="form-label">Company Domain</label>
          <input type="text" className="form-control" id="companyDomain" value={formData.companyDomain} onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <label htmlFor="companyLocation" className="form-label">Company Location</label>
          <input type="text" className="form-control" id="companyLocation" value={formData.companyLocation} onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <label htmlFor="email" className="form-label">Email</label>
          <input type="email" className="form-control" id="email" value={formData.email} onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <label htmlFor="contactNumber" className="form-label">Contact Number</label>
          <input type="tel" className="form-control" id="contactNumber" value={formData.contactNumber} onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <label htmlFor="dob" className="form-label">Date of Birth</label>
          <input type="date" className="form-control" id="dob" value={formData.dob} onChange={handleChange} required />
        </div>

        <div className="col-12">
          <label htmlFor="address" className="form-label">Address</label>
          <textarea className="form-control" id="address" value={formData.address} onChange={handleChange} rows="2" required></textarea>
        </div>

        <div className="col-md-6">
          <label htmlFor="joiningDate" className="form-label">Date of Joining</label>
          <input type="date" className="form-control" id="joiningDate" value={formData.joiningDate} onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <label htmlFor="prevCompanyName" className="form-label">Previous Company Name</label>
          <input type="text" className="form-control" id="prevCompanyName" value={formData.prevCompanyName} onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <label htmlFor="prevCompanyExp" className="form-label">Previous Company Experience (in years)</label>
          <input type="number" className="form-control" id="prevCompanyExp" value={formData.prevCompanyExp} onChange={handleChange} required />
        </div>

        <div className="col-12 text-center">
          <button type="submit" className="btn btn-primary px-4">Add Details</button>
        </div>

        {/* Success Message at the End */}
        {successMsg && (
          <div className="col-10 mt-3">
            <div className="alert alert-success text-center" role="alert">
              {successMsg}
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default Rdetails;
