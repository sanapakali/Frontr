import React from 'react'
import {BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./components/Login";
import Signin from "./components/Signin";
import Notebook from "./components/Notebook"
const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/notes" element={<Notebook />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
