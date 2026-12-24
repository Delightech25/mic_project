
import React from "react";

function Sidebar({ activePage, setActivePage, isOpen }) {

  const menuItems = [
    { name: "Dashboard", icon: "📊" },
    { name: "Students", icon: "👨‍🎓" },
    { name: "Skills", icon: "💡" },
    { name: "DSA Progress", icon: "💻" },
    { name: "Placements", icon: "🎯" },
    { name: "Job Applications", icon: "📋" },
    { name: "Settings", icon: "⚙️" }
  ];

  return (
    <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>

      {/* <h3 className="sidebar-heading">MAIN MENU</h3> */}

      <ul>
        {menuItems.map((item) => (
          <li
            key={item.name}
            className={
              activePage === item.name ? "active" : ""
            }
            onClick={() => setActivePage(item.name)}
          >
            <span>{item.icon}</span>
            {item.name}
          </li>
        ))}
      </ul>

      {/* <div className="sidebar-footer">
        <p>CampusTrack v1.0</p>
      </div> */}

    </aside>
  );
}

export default Sidebar;
