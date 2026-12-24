import React from "react";

function Navbar({ onMenuClick, user }) {
  return (
    <nav className="navbar">

      <div className="navbar-left">
        <button
          className="menu-button"
          onClick={onMenuClick}
        >
          ☰
        </button>

        <h2>CampusTrack</h2>
      </div>

      <div className="navbar-center">
        <input
          type="text"
          placeholder="Search students, courses..."
        />
      </div>

      <div className="navbar-right">
        <button className="notification">
          🔔
        </button>

        <div className="profile">
          <div className="profile-avatar">{user?.name?.charAt(0)?.toUpperCase() || "A"}</div>

          <div>
            <h4>{user?.name || "Admin"}</h4>
            <span>{user?.email || "Administrator"}</span>
          </div>
        </div>
      </div>

    </nav>
  );
}

export default Navbar;
