import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

let RappStatus = () => {
  let [applications, setApplications] = useState([
    { id: 1, candidateName: "Nilesh Patil", jobTitle: "Frontend Developer", status: "Pending" },
    { id: 2, candidateName: "Kiran Mane", jobTitle: "Backend Developer", status: "Approved" },
    { id: 3, candidateName: "Aditaya Khanderao", jobTitle: "UI/UX Designer", status: "Rejected" },
  ]);

  let updateStatus = (id, newStatus) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, status: newStatus } : app
      )
    );
    console.log(`Application ${id} updated to ${newStatus}`);
    // Later: send update to backend API here
  };

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">View Applied Applications</h2>
      <p className="text-center">Here recruiter can see application status and take action.</p>

      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Candidate Name</th>
              <th>Job Title</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.id}>
                <td>{app.candidateName}</td>
                <td>{app.jobTitle}</td>
                <td>
                  <span
                    className={`badge ${
                      app.status === "Approved"
                        ? "bg-success"
                        : app.status === "Rejected"
                        ? "bg-danger"
                        : "bg-warning text-dark"
                    }`}
                  >
                    {app.status}
                  </span>
                </td>
                <td>
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => updateStatus(app.id, "Approved")}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => updateStatus(app.id, "Rejected")}
                    >
                      Reject
                    </button>
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => updateStatus(app.id, "Pending")}
                    >
                      Pending
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {applications.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center">
                  No applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RappStatus;
