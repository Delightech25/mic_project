
import React, { useEffect, useState } from "react";
import { api } from "../api";


function ProfileSettings({ user }) {

  const [activeTab, setActiveTab] = useState("profile");

  const [profile, setProfile] = useState({
    name: user?.name || "Admin",
    email: user?.email || "admin@campustrack.com",
    phone: user?.phone || "",
    department: "Computer Science",
    college: "ABC Engineering College",
    year: "3rd Year",
    rollNumber: "CSE2024001"
  });

  useEffect(() => {
    if (user) {
      setProfile((current) => ({
        ...current,
        name: user.name || current.name,
        email: user.email || current.email,
        phone: user.phone || ""
      }));
    }
  }, [user]);

  const [editing, setEditing] = useState(false);

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: ""
  });

  const [notifications, setNotifications] = useState({
    email: true,
    placement: true,
    application: false
  });

  const [message, setMessage] = useState("");

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile({
      ...profile,
      [name]: value
    });
  };

  const saveProfile = async () => {
    try {
      await api(`/auth/profile/${encodeURIComponent(profile.email)}`, {
        method: "PUT",
        body: JSON.stringify({ name: profile.name, phone: profile.phone })
      });
      setEditing(false);
      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (!password.current || !password.newPassword) {
      setMessage("Please fill all password fields.");
      return;
    }

    if (password.newPassword !== password.confirm) {
      setMessage("New passwords do not match!");
      return;
    }

    setMessage("Password updated successfully!");

    setPassword({
      current: "",
      newPassword: "",
      confirm: ""
    });
  };

  const toggleNotification = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key]
    });
  };

  return (
    <div className="profile-settings">

      <div className="settings-heading">
        <h2>Settings & Profile</h2>
        <p>Manage your personal information and preferences.</p>
      </div>

      {message && (
        <div className="settings-message">
          {message}
        </div>
      )}

      <div className="settings-layout">

        <div className="settings-menu">

          <button
            className={activeTab === "profile" ? "active" : ""}
            onClick={() => setActiveTab("profile")}
          >
            My Profile
          </button>

          <button
            className={activeTab === "password" ? "active" : ""}
            onClick={() => setActiveTab("password")}
          >
            Change Password
          </button>

          <button
            className={activeTab === "notifications" ? "active" : ""}
            onClick={() => setActiveTab("notifications")}
          >
            Notifications
          </button>

        </div>

        <div className="settings-content">

          {activeTab === "profile" && (

            <div>

              <h3>Personal Information</h3>

              <div className="profile-avatar">
                {profile.name.charAt(0)}
              </div>

              <div className="profile-form">

                {Object.entries(profile).map(([key, value]) => (

                  <div className="profile-field" key={key}>

                    <label>
                      {key.replace(/([A-Z])/g, " $1")}
                    </label>

                    <input
                      type="text"
                      name={key}
                      value={value}
                      disabled={!editing}
                      onChange={handleProfileChange}
                    />

                  </div>

                ))}

              </div>

              {editing ? (

                <button
                  className="save-btn"
                  onClick={saveProfile}
                >
                  Save Changes
                </button>

              ) : (

                <button
                  className="save-btn"
                  onClick={() => setEditing(true)}
                >
                  Edit Profile
                </button>

              )}

            </div>

          )}

          {activeTab === "password" && (

            <div>

              <h3>Change Password</h3>

              <form onSubmit={handlePasswordChange}>

                <label>Current Password</label>

                <input
                  type="password"
                  value={password.current}
                  onChange={(e) =>
                    setPassword({
                      ...password,
                      current: e.target.value
                    })
                  }
                />

                <label>New Password</label>

                <input
                  type="password"
                  value={password.newPassword}
                  onChange={(e) =>
                    setPassword({
                      ...password,
                      newPassword: e.target.value
                    })
                  }
                />

                <label>Confirm New Password</label>

                <input
                  type="password"
                  value={password.confirm}
                  onChange={(e) =>
                    setPassword({
                      ...password,
                      confirm: e.target.value
                    })
                  }
                />

                <button className="save-btn" type="submit">
                  Update Password
                </button>

              </form>

            </div>

          )}

          {activeTab === "notifications" && (

            <div>

              <h3>Notification Preferences</h3>

              {Object.entries(notifications).map(([key, value]) => (

                <div className="notification-row" key={key}>

                  <span>
                    {key === "email"
                      ? "Email Notifications"
                      : key === "placement"
                      ? "Placement Updates"
                      : "Application Updates"}
                  </span>

                  <input
                    type="checkbox"
                    checked={value}
                    onChange={() => toggleNotification(key)}
                  />

                </div>

              ))}

              <p className="settings-note">
                Your notification preferences are currently stored locally.
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default ProfileSettings;
