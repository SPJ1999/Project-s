import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import SignupPage from "./components/SignupPage";
import HomePage from "./components/HomePage";
import Header from "./components/Header";

export default function App() {
  const [userId, setUserId] = useState(null);

  const handleLogin = (id) => setUserId(id);
  const handleLogout = () => setUserId(null);

  return (
    <div>
      {userId && <Header onLogout={handleLogout} />}

      <Routes>
        <Route
          path="/"
          element={
            userId ? <Navigate to="/home" /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/login"
          element={<LoginPage onLogin={handleLogin} />}
        />
        <Route
          path="/signup"
          element={<SignupPage />}
        />
        <Route
          path="/home"
          element={
            userId ? (
              <HomePage userId={userId} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </div>
  );
}
