import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header({ onLogout }) {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate("/login");
  };
  

  return (
    <>
    <header style={{ background: "#333", color: "#fff", padding: "10px",
                     display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <h2 style={{ margin: 0 }}>My App</h2>
      <button onClick={handleLogoutClick}>Logout</button>
    </header>
     

  </>

  );
}
