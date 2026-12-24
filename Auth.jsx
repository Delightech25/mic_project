
import React, { useState } from "react";
import "./Auth.css";
import { api } from "../api";

function Auth({ onLogin }) {

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!form.email || !form.password) {
      setMessage("Please enter email and password.");
      return;
    }

    if (!isLogin) {

      if (!form.name || !form.phone) {
        setMessage("Please fill all required fields.");
        return;
      }

      if (form.password.length < 6) {
        setMessage("Password must contain at least 6 characters.");
        return;
      }

      if (form.password !== form.confirmPassword) {
        setMessage("Passwords do not match.");
        return;
      }

      try {
        await api("/auth/register", {
          method: "POST",
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            phone: form.phone,
            password: form.password
          })
        });
        setMessage("Registration successful! Please login.");
        setIsLogin(true);
        setForm({ name: "", email: form.email, phone: "", password: "", confirmPassword: "" });
      } catch (error) {
        setMessage(error.message);
      }
      return;
    }

    try {
      const user = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: form.email, password: form.password })
      });
      onLogin(user);
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-left">

        <h1>CampusTrack</h1>

        <h2>
          Your Career Journey
          <br />
          Starts Here.
        </h2>

        <p>
          Track your skills, monitor your DSA progress,
          explore placements and manage your career.
        </p>

        <div className="auth-decoration">
          <span>Learn</span>
          <span>Practice</span>
          <span>Get Placed</span>
        </div>

      </div>

      <div className="auth-right">

        <div className="auth-card">

          <h2>
            {isLogin ? "Welcome Back!" : "Create Account"}
          </h2>

          <p>
            {isLogin
              ? "Login to access your student dashboard."
              : "Register to start your learning journey."}
          </p>

          {message && (
            <div className="auth-message">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {!isLogin && (
              <>
                <label>Full Name</label>

                <input
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                />

                <label>Phone Number</label>

                <input
                  name="phone"
                  type="tel"
                  placeholder="Enter phone number"
                  value={form.phone}
                  onChange={handleChange}
                />
              </>
            )}

            <label>Email Address</label>

            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>

            <div className="password-wrapper">

              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={form.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

            {!isLogin && (
              <>
                <label>Confirm Password</label>

                <input
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </>
            )}

            <button type="submit" className="auth-submit">
              {isLogin ? "Login" : "Register"}
            </button>

          </form>

          <div className="auth-switch">

            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setMessage("");
              }}
            >
              {isLogin ? "Register" : "Login"}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Auth;
