import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Logo from "../assets/logoTSYP13.png";
import './SignIn.css';

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Sign in:", { email, password });

    // Stocke l'email pour le Dashboard
    localStorage.setItem("userEmail", email);

    // Redirection vers Dashboard
    navigate("/dashboard");
  };

  return (
    <div className="signin-page">
      <div className="signin-card">
        <div className="logo-section">
          <img src={Logo} alt="RespAlre Logo" className="logo"/>
          <h1 className="brand-title">RespAlre</h1>
          <p className="tagline">Sign In</p>
        </div>

        <form onSubmit={handleSubmit} className="signin-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="doctor@hospital.com"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="form-input"
              required
            />
          </div>

          <div className="button-container">
            <button type="submit" className="signin-button">Sign In</button>
          </div>
        </form>

        <hr className="separator" />

        <div className="signup-section">
          <p className="signup-text">
            Don't have an account? <Link to="/signup" className="signup-link">Sign Up</Link>
          </p>
        </div>
      </div>

      <p className="footer-text">
        © 2025 — Respiratory health monitoring platform for healthcare professionals
        <br />
        All rights reserved
      </p>
    </div>
  );
}
