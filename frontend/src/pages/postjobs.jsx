import React, { useState } from "react";
import "../assets/css/pages.css";
import logo from "../assets/carriormitra.png";


let PostJobs = () => {
  const [formData, setFormData] = useState({
    jobTitle: "",
    companyName: "",
    domain: "",
    description: "",
    vacancies: "",
    education: "",
    skills: "",
    experience: "",
    salary: "",
    jobType: "",
    location: "",
    postDate: "",
    deadline: ""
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
    console.log("Job Posted:", formData);
    // You can send this data to backend with Axios here
  };

  return (
    <div className=" container my-4">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10 col-sm-12">
          <div className="postjob card shadow p-4">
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
            <h2 className="text-center mb-3"style={{marginTop:"-5vh"}}>Post Job</h2>
            <p className="text-center">Fill Details To Post A New Job.</p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="jobTitle" className="form-label">Job Title</label>
                <input
                  type="text"
                  className="form-control"
                  id="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  placeholder="Enter job title"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="companyName" className="form-label">Company Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Enter company name"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="domain" className="form-label">Domain</label>
                <input
                  type="text"
                  className="form-control"
                  id="domain"
                  value={formData.domain}
                  onChange={handleChange}
                  placeholder="Enter domain"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="description" className="form-label">Job Description</label>
                <textarea
                  className="form-control"
                  id="description"
                  rows="3"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter job description"
                  required
                ></textarea>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="vacancies" className="form-label">No. of Vacancies</label>
                  <input
                    type="number"
                    className="form-control"
                    id="vacancies"
                    value={formData.vacancies}
                    onChange={handleChange}
                    placeholder="Enter number of vacancies"
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="education" className="form-label">Education Criteria</label>
                  <input
                    type="text"
                    className="form-control"
                    id="education"
                    value={formData.education}
                    onChange={handleChange}
                    placeholder="Enter education criteria"
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="skills" className="form-label">Skills Required</label>
                <input
                  type="text"
                  className="form-control"
                  id="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="Enter required skills"
                  required
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="experience" className="form-label">Experience</label>
                  <input
                    type="text"
                    className="form-control"
                    id="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="Enter experience"
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="salary" className="form-label">Salary</label>
                  <input
                    type="text"
                    className="form-control"
                    id="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="Enter salary"
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="jobType" className="form-label">Job Type</label>
                <select
                  className="form-select"
                  id="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select job type</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Internship">Internship</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="location" className="form-label">Location</label>
                <input
                  type="text"
                  className="form-control"
                  id="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter job location"
                  required
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="postDate" className="form-label">Job Post Date</label>
                  <input
                    type="date"
                    className="form-control"
                    id="postDate"
                    value={formData.postDate}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="deadline" className="form-label">Deadline of Post</label>
                  <input
                    type="date"
                    className="form-control"
                    id="deadline"
                    value={formData.deadline}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-100">Post Job</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostJobs;
