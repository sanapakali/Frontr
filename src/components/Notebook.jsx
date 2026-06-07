import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import Navbar from "./Navbar";
import Body from "./Body";
import Footer from "./Footer";

const Notebook = () => {
  const navigate = useNavigate();

  const [resdata, setResdata] = useState([]);

  const token = localStorage.getItem("key");

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }

  }, []);

  useEffect(() => {
    console.log("Updated State:", resdata);
  }, [resdata]);

  const logout = () => {
    localStorage.removeItem("key");
    navigate("/");
  };

  
  return (
    <div className="app-shell">
      <Navbar />
      <Body />
      <Footer />
    </div>
  );
};

export default Notebook;