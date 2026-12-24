
import React, { useEffect, useState } from "react";
import { api } from "../api";

function DSAProgress() {
  const [problems, setProblems] = useState([]);

  useEffect(() => {
    api("/dsa").then(setProblems).catch(() => {});
  }, []);

  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Calculate summary values
  const totalProblems = problems.length;

  const solvedProblems = problems.filter(
    (problem) => problem.solved
  ).length;

  const pendingProblems = totalProblems - solvedProblems;

  const completionPercentage =
    totalProblems === 0
      ? 0
      : Math.round((solvedProblems / totalProblems) * 100);

  // Filter problems based on search and selected filters
  const filteredProblems = problems.filter((problem) => {
    const matchesSearch =
      problem.name.toLowerCase().includes(search.toLowerCase()) ||
      problem.topic.toLowerCase().includes(search.toLowerCase());

    const matchesDifficulty =
      difficultyFilter === "All" ||
      problem.difficulty === difficultyFilter;

    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Solved" && problem.solved) ||
      (statusFilter === "Pending" && !problem.solved);

    return matchesSearch && matchesDifficulty && matchesStatus;
  });

  // Mark a problem as solved or pending
  const toggleSolved = async (id) => {
    const current = problems.find((problem) => problem.id === id);
    if (!current) return;
    try {
      const updated = await api(`/dsa/${id}`, {
        method: "PUT",
        body: JSON.stringify({ ...current, solved: !current.solved })
      });
      setProblems((previousProblems) =>
        previousProblems.map((problem) => problem.id === id ? updated : problem)
      );
    } catch (error) {
      alert(error.message);
    }
  };

  // Get topic-wise progress
  const topics = ["Arrays", "Strings", "Linked Lists", "Trees", "Graphs"];

  const topicProgress = topics.map((topic) => {
    const topicProblems = problems.filter(
      (problem) => problem.topic === topic
    );

    const topicSolved = topicProblems.filter(
      (problem) => problem.solved
    ).length;

    const percentage =
      topicProblems.length === 0
        ? 0
        : Math.round((topicSolved / topicProblems.length) * 100);

    return {
      name: topic,
      total: topicProblems.length,
      solved: topicSolved,
      percentage
    };
  });

  return (
    <div className="dsa-page">

      <div className="page-header">
        <div>
          <h2>DSA Progress</h2>
          <p>Track coding practice and problem-solving progress.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="dsa-stats-grid">

        <div className="dsa-stat-card">
          <span>Total Problems</span>
          <h2>{totalProblems}</h2>
        </div>

        <div className="dsa-stat-card">
          <span>Solved Problems</span>
          <h2>{solvedProblems}</h2>
        </div>

        <div className="dsa-stat-card">
          <span>Pending Problems</span>
          <h2>{pendingProblems}</h2>
        </div>

        <div className="dsa-stat-card">
          <span>Completion</span>
          <h2>{completionPercentage}%</h2>
        </div>

      </div>

      {/* Overall Progress */}
      <div className="content-card dsa-overall-card">
        <h3>Overall DSA Progress</h3>

        <div className="dsa-progress-info">
          <span>{solvedProblems} of {totalProblems} problems solved</span>
          <strong>{completionPercentage}%</strong>
        </div>

        <div className="dsa-progress-track">
          <div
            className="dsa-progress-fill"
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Topic-wise Progress */}
      <div className="content-card dsa-topic-card">
        <h3>Topic-wise Progress</h3>

        <div className="dsa-topic-grid">
          {topicProgress.map((topic) => (
            <div className="dsa-topic-item" key={topic.name}>
              <div className="dsa-topic-info">
                <strong>{topic.name}</strong>
                <span>{topic.solved}/{topic.total} solved</span>
              </div>

              <div className="dsa-progress-track">
                <div
                  className="dsa-progress-fill"
                  style={{ width: `${topic.percentage}%` }}
                ></div>
              </div>

              <small>{topic.percentage}% completed</small>
            </div>
          ))}
        </div>
      </div>

      {/* Problem List */}
      <div className="content-card dsa-problems-card">
        <div className="dsa-problems-header">
          <div>
            <h3>Practice Problems</h3>
            <p>Update your progress as you solve problems.</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="dsa-filters">

          <input
            type="text"
            placeholder="Search problem or topic..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={difficultyFilter}
            onChange={(event) =>
              setDifficultyFilter(event.target.value)
            }
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Solved">Solved</option>
            <option value="Pending">Pending</option>
          </select>

        </div>

        {/* Problems Table */}
        <div className="table-container">
          <table className="dsa-table">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Topic</th>
                <th>Difficulty</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredProblems.length > 0 ? (
                filteredProblems.map((problem) => (
                  <tr key={problem.id}>
                    <td>{problem.name}</td>
                    <td>{problem.topic}</td>

                    <td>
                      <span
                        className={`difficulty-badge ${problem.difficulty.toLowerCase()}`}
                      >
                        {problem.difficulty}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`problem-status ${
                          problem.solved ? "solved" : "pending"
                        }`}
                      >
                        {problem.solved ? "Solved" : "Pending"}
                      </span>
                    </td>

                    <td>
                      <button
                        className={`dsa-action-button ${
                          problem.solved ? "mark-pending" : "mark-solved"
                        }`}
                        onClick={() => toggleSolved(problem.id)}
                      >
                        {problem.solved ? "Undo" : "Mark Solved"}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="dsa-empty-message">
                    No problems found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}

export default DSAProgress;
