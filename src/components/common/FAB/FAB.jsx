import React from "react";
import { useNavigate } from "react-router-dom";
import "./FAB.css";

const FAB = () => {
  const navigate = useNavigate();

  return (
    <button className="fab" onClick={() => navigate("/add")}>
      +
    </button>
  );
};

export default FAB;
