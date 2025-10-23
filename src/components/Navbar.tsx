import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ background: "#333", color: "#fff", padding: "1rem 2rem" }}>
      <h2>
        <NavLink to="/" style={{ color: "#fff", textDecoration: "none" }}>
          Blog
        </NavLink>
      </h2>

      <div style={{ display: "flex", gap: "1rem" }}>
        <NavLink to="/" style={{ color: "#fff", textDecoration: "none" }}>
          Trang chủ
        </NavLink>
        <NavLink
          to="/create"
          style={{
            background: "#61dafb",
            color: "#000",
            borderRadius: "5px",
            padding: "0.5rem 1rem",
            textDecoration: "none",
          }}
        >
          Viết bài
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
