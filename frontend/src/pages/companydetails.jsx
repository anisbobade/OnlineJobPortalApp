import React, { useState } from "react";
import "../assets/css/pages.css";
import logo from "../assets/carriormitra.png";

let CompanyDetails = () => {
  const [formData, setFormData] = useState({
    recuiterName: "",
    companyName: "",
    companyLocation: "",
    companyDomain: "",
    companyLinkedin: "",
    companyDescription: ""
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    // You can send data to backend here
  };

  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className=" col-lg-6 col-md-8 col-sm-10">
          <div className=" rcompanydetails card shadow p-4">
          <div className="text-center mb-3">
                        <img
                            src={logo}
                            alt="CareerMitra Logo"
                            style={{
                                height: "100px",
                                width: "auto",
                                marginTop:"-24px",
                                objectFit: "contain",
                               
                            }}
                        />
                    </div>
            <h2 className="text-center mb-2" style={{marginTop:"-5vh"}}>Add Company Details</h2>

              <p className="text-center mt-1">
              You Can Add Company Details Here
            </p>
            
            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label htmlFor="recuiterName" className="form-label">
                  Recuiter Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="recuiterName"
                  value={formData.recuiterName}
                  onChange={handleChange}
                  placeholder="Enter Recuiter Name"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="companyName" className="form-label">
                  Company Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Enter Company Name"
                  required
                />
              </div>

           

              <div className="mb-3">
                <label htmlFor="companyDomain" className="form-label">
                  Company Domain
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="companyDomain"
                  value={formData.companyDomain}
                  onChange={handleChange}
                  placeholder="Enter Company Domain"
                  required
                />
              </div>

                 <div className="mb-3">
                <label htmlFor="companyLocation" className="form-label">
                  Company Location
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="companyLocation"
                  value={formData.companyLocation}
                  onChange={handleChange}
                  placeholder="Enter Company Location"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="companyLinkedin" className="form-label">
                  Company LinkedIn Link
                </label>
                <input
                  type="url"
                  className="form-control"
                  id="companyLinkedin"
                  value={formData.companyLinkedin}
                  onChange={handleChange}
                  placeholder="Enter Company LinkedIn Link"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="companyDescription" className="form-label">
                  Company Description
                </label>
                <textarea
                  className="form-control"
                  id="companyDescription"
                  rows="3"
                  value={formData.companyDescription}
                  onChange={handleChange}
                  placeholder="Enter Company Description"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Add Company
              </button>
            </form>

            
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDetails;
