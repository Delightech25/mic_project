
import React, { useEffect, useState } from "react";
import { api } from "../api";

function Skills() {

  const [skills, setSkills] = useState([]);

  useEffect(() => {
    api("/skills").then(setSkills).catch(() => {});
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    category: "Programming",
    level: "Beginner"
  });

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const progress = {
    Beginner: 25,
    Intermediate: 60,
    Advanced: 90
  };

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add skill
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const created = await api("/skills", {
        method: "POST",
        body: JSON.stringify(formData)
      });
      setSkills((current) => [...current, created]);
      setFormData({ name: "", category: "Programming", level: "Beginner" });
      setShowForm(false);
    } catch (error) {
      alert(error.message);
    }
  };

  // Delete skill
  const handleDelete = async (id) => {
    try {
      await api(`/skills/${id}`, { method: "DELETE" });
      setSkills((current) => current.filter((skill) => skill.id !== id));
    } catch (error) {
      alert(error.message);
    }
  };

  // Search skills
  const filteredSkills = skills.filter((skill) =>
    skill.name.toLowerCase().includes(search.toLowerCase()) ||
    skill.category.toLowerCase().includes(search.toLowerCase())
  );

  const advancedCount = skills.filter(
    (skill) => skill.level === "Advanced"
  ).length;

  const intermediateCount = skills.filter(
    (skill) => skill.level === "Intermediate"
  ).length;

  return (
    <div className="skills-page">

      <div className="students-header">
        <div>
          <h1>Skills Management</h1>
          <p>Track technical skills and proficiency levels.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(!showForm)}
        >
          + Add Skill
        </button>
      </div>

      {/* Skill Statistics */}

      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-top">
            <span>Total Skills</span>
            <span className="stat-icon">💡</span>
          </div>
          <h2>{skills.length}</h2>
          <p>Skills added</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Advanced Skills</span>
            <span className="stat-icon">🏆</span>
          </div>
          <h2>{advancedCount}</h2>
          <p>Advanced proficiency</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Intermediate Skills</span>
            <span className="stat-icon">📈</span>
          </div>
          <h2>{intermediateCount}</h2>
          <p>Intermediate proficiency</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Beginner Skills</span>
            <span className="stat-icon">🌱</span>
          </div>
          <h2>{skills.length - advancedCount - intermediateCount}</h2>
          <p>Skills to improve</p>
        </div>

      </div>

      {/* Add Skill Form */}

      {showForm && (
        <div className="content-card student-form-card">

          <h3>Add New Skill</h3>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Skill Name (Example: Java)"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Programming">Programming</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Database">Database</option>
              <option value="Cloud">Cloud</option>
              <option value="Tools">Tools</option>
            </select>

            <select
              name="level"
              value={formData.level}
              onChange={handleChange}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <div className="form-actions">

              <button type="submit" className="primary-button">
                Save Skill
              </button>

              <button
                type="button"
                className="cancel-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

            </div>

          </form>
        </div>
      )}

      {/* Search */}

      <div className="student-search">
        <input
          type="text"
          placeholder="Search skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Skills List */}

      <div className="skills-grid">

        {filteredSkills.map((skill) => (

          <div className="content-card skill-card" key={skill.id}>

            <div className="skill-card-header">

              <div>
                <h3>{skill.name}</h3>
                <span>{skill.category}</span>
              </div>

              <button
                className="delete-button"
                onClick={() => handleDelete(skill.id)}
              >
                Delete
              </button>

            </div>

            <div className="skill-level">
              <span>Proficiency</span>
              <b>{skill.level}</b>
            </div>

            <div className="progress-bar">
              <div
                style={{
                  width: `${progress[skill.level]}%`
                }}
              ></div>
            </div>

            <p className="skill-percentage">
              {progress[skill.level]}% proficiency
            </p>

          </div>

        ))}

        {filteredSkills.length === 0 && (
          <p>No skills found.</p>
        )}

      </div>

    </div>
  );
}

export default Skills;
