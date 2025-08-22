import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";
import { clearToken, getToken } from "./api";

export default function Navbar() {
  const nav = useNavigate();
  const loc = useLocation();
  const authed = !!getToken();

  const logout = () => {
    clearToken();
    nav("/", { replace: true });
  };

  if (!authed && (loc.pathname === "/" || loc.pathname === "/signup")) return null;

  return (
    <nav className="nav">
      <div className="nav__brand">⭐ Store Ratings</div>
      <div className="nav__links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/stores">Stores</Link>
        <Link to="/ratings">My Ratings</Link>
        {authed ? (
          <button className="btn" onClick={logout}>Logout</button>
        ) : (
          <>
            <Link to="/">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
