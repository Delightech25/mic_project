
import React, { useState } from "react";

import Navbar from "./src/components/Navbar";
import Sidebar from "./src/components/Sidebar";
import Dashboard from "./src/components/Dashboard";
import Students from "./src/components/Students";
import Skills from "./src/components/Skills";
import DSAProgress from "./src/components/DSAProgress";
import Placements from "./src/components/Placements";
import JobApplications from "./src/components/JobApplications";
import Auth from "./src/components/Auth";
import ProfileSettings from "./src/components/ProfileSettings";


import "./App.css";

function App() {

  const [activePage, setActivePage] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const renderPage = () => {

    switch (activePage) {

      case "Dashboard":
        return <Dashboard activePage={activePage} />;

      case "Students":
        return <Students />;

      case "Skills":
        return <Skills />;

      case "DSA Progress":
        return <DSAProgress />;

      case "Placements":
        return <Placements />;

      case "Job Applications":
        return <JobApplications />;
      case "Settings":
        return <ProfileSettings user={currentUser} />;

      default:
        return (
          <div className="content-card">
            <h2>{activePage}</h2>
            <p>This module will be developed next.</p>
          </div>
        );
    }
  };

  if (!isAuthenticated) {
  return (
    <Auth
      onLogin={(user) => {
        setCurrentUser(user);
        setIsAuthenticated(true);
      }}
    />
  );
} 

  return (
    <div className="app-container">

      <Navbar
        onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
        user={currentUser}
      />

      <div className="main-layout">

        <Sidebar
          activePage={activePage}
          setActivePage={(page) => {
            setActivePage(page);
            setIsSidebarOpen(false);
          }}
          isOpen={isSidebarOpen}
        />

        <main className="main-content">
          {renderPage()}
        </main>

      </div>

    </div>
  );
}

export default App;
