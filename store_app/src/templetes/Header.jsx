// src/components/Header/Header.jsx
import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../node_modules/bootstrap/dist/css/bootstrap.css";
import logo from "../assets/store-logo1.jpeg";

function Header() {
  const navigate = useNavigate();
  const [loginInfo, setLoginInfo] = useState(() => {
    const raw = localStorage.getItem("loginInfo");
    return raw ? JSON.parse(raw) : null;
  });
  const [isRegistered, setIsRegistered] = useState(() => localStorage.getItem("isRegistered") === "true");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Derive userType and loggedIn from loginInfo
  const userType = loginInfo?.user?.userType ?? null;
  const loggedIn = !!localStorage.getItem("token") && !!loginInfo;

  const links = {
    seller: [
      { to: "/add", name: "Add Product" },
      { to: "/view", name: "View Products" },
      { to: "/dashboard", name: "Dashboard" },
    ],
    customer: [
      { to: "/view", name: "View Products" },
      { to: "/cart", name: "Cart" },
    ],
  };

  // Sync state when localStorage changes (other tabs)
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "loginInfo") {
        setLoginInfo(e.newValue ? JSON.parse(e.newValue) : null);
      }
      if (e.key === "isRegistered") {
        setIsRegistered(e.newValue === "true");
      }
      if (e.key === "token" && !e.newValue) {
        // token removed in another tab
        setLoginInfo(null);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loginInfo");
    localStorage.removeItem("token");
    localStorage.removeItem("cartItems");
    // If you want register to become enabled after logout, uncomment next line:
    // localStorage.removeItem("isRegistered");

    setLoginInfo(null);
    setDropdownOpen(false);
    navigate("/login");
  };

  // Helper to get user initials for avatar
  const getInitials = () => {
    const name = loginInfo?.user?.username || loginInfo?.user?.name || "";
    if (!name) return "U";
    return name.trim().charAt(0).toUpperCase();
  };

  return (
    <header className="bg-info p-2 d-flex justify-content-between align-items-center shadow-sm">
      <div className="d-flex align-items-center gap-3 ms-4">
        <img
          src={logo}
          className="rounded-circle border border-white"
          alt="Store logo"
          width="64"
          height="64"
        />
        <div className="text-white">
          <p className="m-0 fw-bold">Shopify Store</p>
          <small>All your favorites in one place</small>
        </div>
      </div>

      <div className="d-flex gap-3 me-3 align-items-center">
        {/* If logged in show links for userType + profile avatar */}
        {loggedIn && userType && links[userType] ? (
          <>
            {links[userType].map((link) => (
              <Link key={link.to} to={link.to} className="btn btn-outline-light fw-bold">
                {link.name}
              </Link>
            ))}

            {/* Profile avatar + dropdown */}
            <div className="position-relative" ref={dropdownRef}>
              <button
                type="button"
                className="btn btn-light rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: 44, height: 44, padding: 0 }}
                onClick={() => setDropdownOpen((s) => !s)}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
              >
                <span className="fw-bold text-info">{getInitials()}</span>
              </button>

              {dropdownOpen && (
                <div
                  className="card position-absolute end-0 mt-2"
                  style={{ minWidth: 160, zIndex: 2000 }}
                >
                  <div className="list-group list-group-flush">
                    <Link
                      to="/profile"
                      className="list-group-item list-group-item-action"
                      onClick={() => setDropdownOpen(false)}
                    >
                      Profile
                    </Link>
                    <button
                      type="button"
                      className="list-group-item list-group-item-action text-danger"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          // Not logged in: show Login + Sign Up (Sign Up disabled when isRegistered)
          <>
            <Link to="/login" className="btn btn-outline-light fw-bold">
              Login
            </Link>

            {isRegistered ? (
              <button
                type="button"
                className="btn btn-light text-info fw-bold"
                style={{ opacity: 0.7, pointerEvents: "none" }}
                aria-disabled="true"
                title="You are already registered"
              >
                Registered
              </button>
            ) : (
              <Link to="/register" className="btn btn-light text-info fw-bold">
                Sign Up
              </Link>
            )}
          </>
        )}
      </div>
    </header>
  );
}

export default Header;
