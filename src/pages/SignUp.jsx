import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Logo from "../assets/logoTSYP13.png";
import './SignIn.css';

export default function SignUp() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Ici tu peux ajouter l'appel à ton API pour créer un compte
    console.log("Sign Up:", { fullName, email, password });

    // Stocker l'email si besoin (facultatif)
    localStorage.setItem("userEmail", email);

    // Redirection vers la page Sign In après l'inscription
    navigate("/signin");
  };

  return (
    <div className="signin-page">
      <div className="signin-card">
        <div className="logo-section">
          <img src={Logo} alt="RespAlre Logo" className="logo"/>
          <h1 className="brand-title">RespAlre</h1>
          <p className="tagline">Sign Up</p>
        </div>

        <form onSubmit={handleSubmit} className="signin-form">
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your Full Name"
              className="form-input"
              required
            />
          </div>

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
            <button type="submit" className="signin-button">Sign Up</button>
          </div>
        </form>

        <hr className="separator" />

        <div className="signup-section">
          <p className="signup-text">
            You already have an account? <Link to="/signin" className="signup-link">Sign In</Link>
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
