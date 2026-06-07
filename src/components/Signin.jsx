import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./auth.css";

const Signin = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signin = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/signin",
        { name, email, password }
      );

      alert(response.data.message);
    } catch (err) {
      alert("Signup Failed");
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <div className="brand">
          <span>👗</span>
          <div>
            <h1>Create Account</h1>
            <p>Join us today ✨</p>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder=" Enter Your full name"
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="📧 Enter Your Email address"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="🔒 Create a secure password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="login-btn" onClick={signin}>
          Sign Up
        </button>

        <p className="signup-text">
          Already have an account?
          <Link to="/"> Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signin;