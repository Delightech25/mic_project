
import React, { useEffect, useState } from "react";
import { api } from "../api";

function Students() {

  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/students")
      .then(setStudents)
      .catch((requestError) => setError(requestError.message));
  }, []);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    status: "Active"
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add or Update student
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (editId !== null) {
        const updated = await api(`/students/${editId}`, {
          method: "PUT",
          body: JSON.stringify(formData),
        });
        setStudents((current) => current.map((student) => student.id === editId ? updated : student));
      } else {
        const created = await api("/students", {
          method: "POST",
          body: JSON.stringify(formData),
        });
        setStudents((current) => [...current, created]);
      }
      resetForm();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  // Edit student
  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      course: student.course,
      status: student.status
    });

    setEditId(student.id);
    setShowForm(true);
  };

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      try {
        await api(`/students/${id}`, { method: "DELETE" });
        setStudents((current) => current.filter((student) => student.id !== id));
      } catch (requestError) {
        setError(requestError.message);
      }
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      course: "",
      status: "Active"
    });

    setEditId(null);
    setShowForm(false);
  };

  // Search students
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="students-page">

      <div className="students-header">
        <div>
          <h1>Student Management</h1>
          <p>Manage student records and information.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Add Student
        </button>
      </div>

      {/* Search */}

      <div className="student-search">
        <input
          type="text"
          placeholder="Search by student name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Add/Edit Form */}

      {showForm && (
        <div className="content-card student-form-card">

          <h3>
            {editId !== null ? "Edit Student" : "Add New Student"}
          </h3>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="course"
              placeholder="Course Name"
              value={formData.course}
              onChange={handleChange}
              required
            />

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
            </select>

            <div className="form-actions">
              <button type="submit" className="primary-button">
                {editId !== null ? "Update Student" : "Save Student"}
              </button>

              <button
                type="button"
                className="cancel-button"
                onClick={resetForm}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Students Table */}

      <div className="content-card table-card">

        <h3>All Students ({filteredStudents.length})</h3>

        <div className="table-wrapper">

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredStudents.map((student) => (
                <tr key={student.id}>

                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>

                  <td>
                    <span className={
                      student.status === "Active"
                        ? "status-active"
                        : "status-pending"
                    }>
                      {student.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="edit-button"
                      onClick={() => handleEdit(student)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="6">No students found.</td>
                </tr>
              )}

            </tbody>
          </table>

        </div>
      </div>

    </div>
  );
}

export default Students;
