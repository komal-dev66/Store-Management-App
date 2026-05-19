import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import { API_BASE_URL } from "../../config";

const Login = () => {
  const navigate = useNavigate();
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("customer");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  /* -----------------------------------------
     🔥 Auto Redirect if Already Logged In
  ------------------------------------------ */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);


  /* -----------------------------------------
     🔥 Logout Function (Reusable everywhere)
  ------------------------------------------ */
  const handleLogout = () => {
    localStorage.removeItem("loginInfo");
    localStorage.removeItem("token");
    navigate("/login");
  };


  /* -----------------------------------------
     🔥 Login Function
  ------------------------------------------ */
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/login`, {
        username,
        password,
        userType,
      });

      // Save login info
      const loginInfo = {
        token: response.data.token,
        user: {
          id: response.data.user?.id,
          username: response.data.user?.username,
          userType: response.data.user?.userType,
        },
      };

      localStorage.setItem("loginInfo", JSON.stringify(loginInfo));
      localStorage.setItem("token", response.data.token);

      navigate("/dashboard");

    } catch (err) {
      const message =
        err.response?.data?.message || "Unable to login. Please try again.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };


  /* -----------------------------------------
      🔥 UI PART 
  ------------------------------------------ */
  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome Back 👋</h2>
        <p>Please login to continue</p>

        {/* Logout Button (appears only if logged in) */}
        {localStorage.getItem("token") && (
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}

        <form onSubmit={handleLogin}>
          {/* Username */}
          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* User Type */}
          {<div className="input-group">
            <label>User Type</label>
            <select
              value={userType}
              onChange={(e) => setUserType(e.target.value)}
              required
            >
              <option value="seller">Seller</option>
              <option value="customer">Customer</option>
            </select>
          </div> }

          {/* Error */}
          {error && <p className="error-text">{error}</p>}

          {/* Submit */}
          <button type="submit" className="login-btn" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="register-text">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
