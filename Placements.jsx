
import React, { useEffect, useState } from "react";
import { api } from "../api";

function Placements() {
  const [companies, setCompanies] = useState([]);
  useEffect(() => {
    api("/drives").then((drives) => setCompanies(drives.map((drive) => ({
      ...drive,
      package: drive.packageValue,
    })))).catch(() => {});
  }, []);

  const [records, setRecords] = useState([
    // {
    //   id: 1,
    //   student: "Rahul Kumar",
    //   company: "TCS",
    //   role: "Software Engineer",
    //   package: 4.5,
    //   status: "Placed"
    // },
    // {
    //   id: 2,
    //   student: "Priya Sharma",
    //   company: "Infosys",
    //   role: "Systems Engineer",
    //   package: 5.0,
    //   status: "Placed"
    // },
    // {
    //   id: 3,
    //   student: "Arjun Reddy",
    //   company: "Accenture",
    //   role: "Associate Software Engineer",
    //   package: 6.0,
    //   status: "Selected"
    // },
    // {
    //   id: 4,
    //   student: "Sneha Rao",
    //   company: "Wipro",
    //   role: "Project Engineer",
    //   package: 3.8,
    //   status: "Applied"
    // }
  ]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    location: "",
    package: "",
    status: "Upcoming"
  });

  // Calculate placement statistics
  const totalCompanies = companies.length;

  const placedStudents = records.filter(
    (record) => record.status === "Placed"
  ).length;

  const totalOffers = records.filter(
    (record) =>
      record.status === "Placed" || record.status === "Selected"
  ).length;

  const placedRecords = records.filter(
  (record) => record.status === "Placed"
);

const averagePackage =
  placedRecords.length === 0
    ? 0
    : placedRecords.reduce(
        (total, record) => total + record.package,
        0
      ) / placedRecords.length;

      
  // Search and filter companies
  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(search.toLowerCase()) ||
      company.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || company.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Handle form input
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  // Add a new company
  const handleSubmit = async (event) => {
    event.preventDefault();

    const newCompany = {
      id: Date.now(),
      name: formData.name.trim(),
      role: formData.role.trim(),
      location: formData.location.trim(),
      package: Number(formData.package),
      status: formData.status
    };

    if (
      !newCompany.name ||
      !newCompany.role ||
      !newCompany.location ||
      !newCompany.package ||
      newCompany.package <= 0
    ) {
      alert("Please enter valid company details.");
      return;
    }

    try {
      const saved = await api("/drives", {
        method: "POST",
        body: JSON.stringify({
          name: newCompany.name,
          role: newCompany.role,
          location: newCompany.location,
          packageValue: newCompany.package,
          status: newCompany.status,
        }),
      });
      setCompanies((previousCompanies) => [
        ...previousCompanies,
        { ...saved, package: saved.packageValue },
      ]);
    } catch (error) {
      alert(error.message);
      return;
    }

    setFormData({
      name: "",
      role: "",
      location: "",
      package: "",
      status: "Upcoming"
    });
  };

  // Delete a company
  const deleteCompany = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this company?"
    );

    if (confirmed) {
      await api(`/drives/${id}`, { method: "DELETE" }).catch((error) => alert(error.message));
      setCompanies((previousCompanies) => previousCompanies.filter((company) => company.id !== id));
    }
  };

  return (
    <div className="placements-page">

      <div className="page-header">
        <div>
          <h2>Placement Management</h2>
          <p>Manage companies, placement offers and student records.</p>
        </div>
      </div>

      {/* Placement Statistics */}
      <div className="placement-stats-grid">

        <div className="placement-stat-card">
          <span>Participating Companies</span>
          <h2>{totalCompanies}</h2>
        </div>

        <div className="placement-stat-card">
          <span>Placed Students</span>
          <h2>{placedStudents}</h2>
        </div>

        <div className="placement-stat-card">
          <span>Offers / Selections</span>
          <h2>{totalOffers}</h2>
        </div>

        <div className="placement-stat-card">
          <span>Average Package</span>
          <h2>{averagePackage.toFixed(2)} LPA</h2>
        </div>

      </div>

      {/* Add Company Form */}
      <div className="content-card placement-form-card">
        <h3>Add Company</h3>

        <form onSubmit={handleSubmit}>
          <div className="placement-form-grid">

            <div>
              <label>Company Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter company name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Job Role</label>
              <input
                type="text"
                name="role"
                placeholder="Enter job role"
                value={formData.role}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Location</label>
              <input
                type="text"
                name="location"
                placeholder="Enter location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Package (LPA)</label>
              <input
                type="number"
                name="package"
                placeholder="Example: 5.5"
                min="0.1"
                step="0.1"
                value={formData.package}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Drive Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Upcoming">Upcoming</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

          </div>

          <button type="submit" className="placement-submit-button">
            Add Company
          </button>
        </form>
      </div>

      {/* Company List */}
      <div className="content-card placement-company-card">
        <div className="placement-section-header">
          <div>
            <h3>Company Drives</h3>
            <p>Companies participating in campus recruitment.</p>
          </div>
        </div>

        <div className="placement-filters">
          <input
            type="text"
            placeholder="Search company or role..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Drive Statuses</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="table-container">
          <table className="placement-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Job Role</th>
                <th>Location</th>
                <th>Package</th>
                <th>Drive Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCompanies.length > 0 ? (
                filteredCompanies.map((company) => (
                  <tr key={company.id}>
                    <td>{company.name}</td>
                    <td>{company.role}</td>
                    <td>{company.location}</td>
                    <td>{company.package.toFixed(1)} LPA</td>
                    <td>
                      <span
                        className={`drive-status ${company.status.toLowerCase()}`}
                      >
                        {company.status}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="placement-delete-button"
                        onClick={() => deleteCompany(company.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="placement-empty">
                    No companies found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Placement Records */}
      <div className="content-card placement-records-card">
        <h3>Student Placement Records</h3>
        <p className="placement-description">
          Sample student recruitment records.
        </p>

        <div className="table-container">
          <table className="placement-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Company</th>
                <th>Job Role</th>
                <th>Package</th>
                <th>Selection Status</th>
              </tr>
            </thead>

            <tbody>
              {records.map((record) => (
                <tr key={record.id}>
                  <td>{record.student}</td>
                  <td>{record.company}</td>
                  <td>{record.role}</td>
                  <td>{record.package.toFixed(1)} LPA</td>
                  <td>
                    <span
                      className={`record-status ${record.status.toLowerCase()}`}
                    >
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Placements;
