
import React, { useEffect, useState } from "react";
import { api } from "../api";

function JobApplications() {
  const [jobs, setJobs] = useState([]);
  useEffect(() => {
    api("/jobs").then((items) => setJobs(items.map((item) => ({
      ...item,
      package: item.packageValue,
    })))).catch(() => {});
    api("/applications").then(setApplications).catch(() => {});
  }, []);
  const [applications, setApplications] = useState([]);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [activeTab, setActiveTab] = useState("Jobs");

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    location: "",
    package: "",
    type: "Full Time",
    description: ""
  });

  // Calculate application statistics
  const totalJobs = jobs.length;
  const totalApplications = applications.length;

  const shortlistedCount = applications.filter(
    (application) => application.status === "Shortlisted"
  ).length;

  const selectedCount = applications.filter(
    (application) => application.status === "Selected"
  ).length;

  // Search and filter jobs
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      typeFilter === "All" || job.type === typeFilter;

    return matchesSearch && matchesType;
  });

  // Apply for a job
  const applyForJob = async (job) => {
    const alreadyApplied = applications.some(
      (application) => application.jobId === job.id
    );

    if (alreadyApplied) {
      alert("You have already applied for this job.");
      return;
    }

    try {
      const newApplication = await api("/applications", {
        method: "POST",
        body: JSON.stringify({ jobId: job.id }),
      });
      setApplications((previousApplications) => [...previousApplications, newApplication]);
    } catch (error) {
      alert(error.message);
      return;
    }

    alert("Application submitted successfully!");
  };

  // Handle new job form
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  // Add a job listing
  const handleSubmit = async (event) => {
    event.preventDefault();

    const packageValue = Number(formData.package);

    if (
      !formData.company.trim() ||
      !formData.role.trim() ||
      !formData.location.trim() ||
      !Number.isFinite(packageValue) ||
      packageValue <= 0 ||
      !formData.description.trim()
    ) {
      alert("Please enter valid job details.");
      return;
    }

    const newJob = {
      id: Date.now(),
      company: formData.company.trim(),
      role: formData.role.trim(),
      location: formData.location.trim(),
      package: packageValue,
      type: formData.type,
      description: formData.description.trim()
    };

    try {
      const saved = await api("/jobs", {
        method: "POST",
        body: JSON.stringify({
          company: newJob.company,
          role: newJob.role,
          location: newJob.location,
          packageValue: newJob.package,
          type: newJob.type,
          description: newJob.description,
        }),
      });
      setJobs((previousJobs) => [...previousJobs, { ...saved, package: saved.packageValue }]);
    } catch (error) {
      alert(error.message);
      return;
    }

    setFormData({
      company: "",
      role: "",
      location: "",
      package: "",
      type: "Full Time",
      description: ""
    });

    alert("Job listing added successfully!");
  };

  // Delete a job listing
  const deleteJob = async (jobId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmed) return;

    await api(`/jobs/${jobId}`, { method: "DELETE" }).catch((error) => alert(error.message));
    setJobs((previousJobs) =>
      previousJobs.filter((job) => job.id !== jobId)
    );

    setApplications((previousApplications) =>
      previousApplications.filter(
        (application) => application.jobId !== jobId
      )
    );
  };

  // Update application status (admin demonstration)
  const updateApplicationStatus = async (applicationId, newStatus) => {
    try {
      const updated = await api(`/applications/${applicationId}/status`, {
        method: "PUT",
        body: JSON.stringify({ status: newStatus }),
      });
      setApplications((previousApplications) =>
        previousApplications.map((application) =>
          application.id === applicationId ? updated : application
        )
      );
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="job-page">

      <div className="page-header">
        <div>
          <h2>Job Applications</h2>
          <p>Explore job opportunities and track your applications.</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="job-stats-grid">
        <div className="job-stat-card">
          <span>Available Jobs</span>
          <h2>{totalJobs}</h2>
        </div>

        <div className="job-stat-card">
          <span>My Applications</span>
          <h2>{totalApplications}</h2>
        </div>

        <div className="job-stat-card">
          <span>Shortlisted</span>
          <h2>{shortlistedCount}</h2>
        </div>

        <div className="job-stat-card">
          <span>Selected</span>
          <h2>{selectedCount}</h2>
        </div>
      </div>

      {/* Tabs */}
      <div className="job-tabs">
        <button
          className={activeTab === "Jobs" ? "active" : ""}
          onClick={() => setActiveTab("Jobs")}
        >
          Browse Jobs
        </button>

        <button
          className={activeTab === "Applications" ? "active" : ""}
          onClick={() => setActiveTab("Applications")}
        >
          My Applications
        </button>

        <button
          className={activeTab === "Add Job" ? "active" : ""}
          onClick={() => setActiveTab("Add Job")}
        >
          Add Job
        </button>
      </div>

      {/* Browse Jobs */}
      {activeTab === "Jobs" && (
        <div className="content-card">
          <h3>Available Job Opportunities</h3>

          <div className="job-filters">
            <input
              type="text"
              placeholder="Search company, role or location..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
            >
              <option value="All">All Job Types</option>
              <option value="Full Time">Full Time</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          <div className="job-list">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => {
                const alreadyApplied = applications.some(
                  (application) => application.jobId === job.id
                );

                return (
                  <div className="job-card" key={job.id}>
                    <div className="job-card-header">
                      <div>
                        <h3>{job.role}</h3>
                        <p>{job.company}</p>
                      </div>

                      <span className="job-type">{job.type}</span>
                    </div>

                    <p className="job-description">
                      {job.description}
                    </p>

                    <div className="job-details">
                      <span>📍 {job.location}</span>
                      <span>💰 {job.package.toFixed(1)} LPA</span>
                    </div>

                    <div className="job-card-actions">
                      <button
                        className="apply-job-button"
                        disabled={alreadyApplied}
                        onClick={() => applyForJob(job)}
                      >
                        {alreadyApplied ? "Already Applied" : "Apply Now"}
                      </button>

                      <button
                        className="delete-job-button"
                        onClick={() => deleteJob(job.id)}
                      >
                        Delete Job
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="job-empty">No jobs found.</p>
            )}
          </div>
        </div>
      )}

      {/* My Applications */}
      {activeTab === "Applications" && (
        <div className="content-card">
          <h3>My Applications</h3>

          <div className="table-container">
            <table className="job-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Role</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>Update Status</th>
                </tr>
              </thead>

              <tbody>
                {applications.length > 0 ? (
                  applications.map((application) => (
                    <tr key={application.id}>
                      <td>{application.company}</td>
                      <td>{application.role}</td>
                      <td>{application.appliedDate}</td>

                      <td>
                        <span
                          className={`application-status ${application.status.toLowerCase()}`}
                        >
                          {application.status}
                        </span>
                      </td>

                      <td>
                        <select
                          value={application.status}
                          onChange={(event) =>
                            updateApplicationStatus(
                              application.id,
                              event.target.value
                            )
                          }
                        >
                          <option value="Applied">Applied</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Interview">Interview</option>
                          <option value="Selected">Selected</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="job-empty">
                      You have not applied for any jobs yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Job */}
      {activeTab === "Add Job" && (
        <div className="content-card">
          <h3>Add New Job Opportunity</h3>

          <form onSubmit={handleSubmit} className="job-form">
            <div>
              <label>Company Name</label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Enter company name"
                required
              />
            </div>

            <div>
              <label>Job Role</label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="Enter job role"
                required
              />
            </div>

            <div>
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter location"
                required
              />
            </div>

            <div>
              <label>Package (LPA)</label>
              <input
                type="number"
                name="package"
                min="0.1"
                step="0.1"
                value={formData.package}
                onChange={handleChange}
                placeholder="Example: 5.5"
                required
              />
            </div>

            <div>
              <label>Job Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="Full Time">Full Time</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            <div className="job-description-field">
              <label>Job Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter job description"
                rows="4"
                required
              />
            </div>

            <button type="submit" className="add-job-button">
              Add Job
            </button>
          </form>
        </div>
      )}

    </div>
  );
}

export default JobApplications;
