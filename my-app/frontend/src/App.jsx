
import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import SignupPage from "./components/SignupPage";
import LoginPage from "./components/LoginPage";
import HomePage from "./components/HomePage";
import Header from "./components/Header";

export default function App() {
  const [userId, setUserId] = useState(null);
  const [userName, setUserName] = useState("");

  const handleLogin = (id, name) => {
    setUserId(id);
    setUserName(name);
  };

  const handleLogout = () => {
    setUserId(null);
    setUserName("");
  };

  return (
    <div>
      {userId && <Header userName={userName} onLogout={handleLogout} />}

      <Routes>
        <Route
          path="/"
          element={userId ? <Navigate to="/home" /> : <Navigate to="/login" />}
        />
        <Route
          path="/login"
          element={
            !userId ? (
              <LoginPage onLogin={handleLogin} />
            ) : (
              <Navigate to="/home" />
            )
          }
        />
        <Route
          path="/signup"
          element={!userId ? <SignupPage /> : <Navigate to="/home" />}
        />
        <Route
          path="/home"
          element={
            userId ? (
              <HomePage userId={userId} userName={userName} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </div>
  );
}
