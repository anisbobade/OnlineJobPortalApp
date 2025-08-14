import React, { useState } from "react";

let ApplyJobs = () => {
  let [jobs, setJobs] = useState([]);
  let [showJobs, setShowJobs] = useState(false);

  // Sample jobs data
  let sampleJobs = [
    { id: 1, title: "Frontend Developer", company: "TechCorp", location: "Pune" },
    { id: 2, title: "Backend Developer", company: "CodeWorks", location: "Mumbai" },
    { id: 3, title: "UI/UX Designer", company: "DesignPro", location: "Remote" },
  ];

  let fetchJobs = () => {
    setJobs(sampleJobs);
    setShowJobs(true);
  };

  return (
    <div className="container mt-4">
      <h2>Apply For Jobs</h2>
      <p>Here you can apply for jobs.</p>

      <button className="btn btn-primary" onClick={fetchJobs}>
        Show Available Jobs
      </button>

      {showJobs && (
        <div className="mt-4">
          <h4>Available Jobs</h4>
          <ul className="list-group">
            {jobs.length > 0 ? (
              jobs.map((job) => (
                <li key={job.id} className="list-group-item">
                  <strong>{job.title}</strong> - {job.company}
                  <br />
                  <small>{job.location}</small>
                  <div className="mt-2">
                    <button className="btn btn-success btn-sm">
                      Apply Now
                    </button>
                  </div>
                </li>
              ))
            ) : (
              <li className="list-group-item">No jobs available right now.</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ApplyJobs;
