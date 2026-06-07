import React, { useState, useEffect } from 'react'
import axios from "axios"
import { useNavigate, Link } from 'react-router-dom'
import "./auth.css"

const Login = () => {

const[email,setEmail]=useState("")
const [password,setPassword]=useState("")
const navigate=useNavigate();

const token =localStorage.getItem('key') 

  useEffect(()=>{
    if(token){
      navigate("/Notes")                                                    
    }
  },[])
 const login= async () => {
  const response = await axios.post("http://localhost:5000/login",{email,password})
  alert(response.data.message)
  localStorage.setItem('key',response.data.token ) 

  navigate("/notes")
 }


  return (
    <div className="login-page">
      <div className="login-box">
        <div className="brand">
          <span>👗</span>
          <div>
            <h1>Welcome Back</h1>
            <p>Sign in to continue shopping your favorite styles.</p>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="📧 Enter Your Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="🔒 Enter Your secure password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="login-btn" onClick={login}>
          Login
        </button>

        <p className="signup-text">
          Don’t have an account?
          <Link to="/signin">Signin</Link>
        </p>
      </div>
    </div>
  )
}

export default Login