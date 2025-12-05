import React from "react";
import { useNavigate } from "react-router-dom";
import "./BottomNav.css";

const BottomNav = ({ currentPage }) => {
  const navigate = useNavigate();

  return (
    <div className="bottom-nav">
      <button
        className={`nav-btn ${currentPage === "home" ? "active" : ""}`}
        onClick={() => navigate("/")}
      >
        Home
      </button>
      <button
        className={`nav-btn ${currentPage === "download" ? "active" : ""}`}
        onClick={() => navigate("/download")}
      >
        Download
      </button>
    </div>
  );
};

export default BottomNav;
