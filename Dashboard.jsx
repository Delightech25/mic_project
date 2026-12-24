
import React, { useEffect, useState } from "react";
import { api } from "../api";

function Dashboard({ activePage }) {
  const [summary, setSummary] = useState(null);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    api("/dashboard").then(setSummary).catch(() => {});
    api("/students").then(setStudents).catch(() => {});
  }, []);

  const statistics = summary ? [
    { title: "Total Students", value: summary.totalStudents, icon: "👨‍🎓", change: "Registered students" },
    { title: "Skills Added", value: summary.totalSkills, icon: "📚", change: "Across categories" },
    { title: "DSA Problems Solved", value: summary.solvedProblems, icon: "💻", change: "Live progress" },
    { title: "Placement Offers", value: summary.placementOffers, icon: "🎯", change: "Selections recorded" }
  ] : [];

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <div>
          <h1>{activePage}</h1>
          <p>Welcome back! Here's what's happening today.</p>
        </div>

        <button className="primary-button">
          + Add Student
        </button>
      </div>

      {/* Statistics Cards */}

      <div className="stats-grid">

        {statistics.map((item) => (
          <div className="stat-card" key={item.title}>

            <div className="stat-top">
              <span>{item.title}</span>
              <span className="stat-icon">{item.icon}</span>
            </div>

            <h2>{item.value}</h2>

            <p>{item.change}</p>

          </div>
        ))}

      </div>

      {/* Dashboard Content */}


      {/* Recent Students Table */}

      <div className="content-card table-card">

        <h3>Recent Students</h3>

        <div className="table-wrapper">
          <table>

            <thead>
              <tr>
                <th>Student Name</th>
                <th>Course</th>
                <th>Progress</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.name}>
                  <td>{student.name}</td>
                  <td>{student.course}</td>
                  <td>Enrolled</td>
                  <td>
                    <span className={
                      student.status === "Active"
                        ? "status-active"
                        : "status-pending"
                    }>
                      {student.status}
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

export default Dashboard;
