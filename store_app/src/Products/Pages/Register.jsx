import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Register.css";
import { API_BASE_URL } from "../../config";

function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/register`, data);

      if (response.data) {
        alert("Registration Successful!");
        navigate("/login");
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("Something went wrong. Try again.");
    }
  };
  return (
    <div className="register-background">

      <h1 className="title">Register</h1>

      <div className="register-card">

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Username */}
          <div className="form-group">
            <label>Username:</label>
            <input
              type="text"
              placeholder="Enter Username"
              {...register("username", { required: "Username is required" })}
            />
            {errors.username && <p className="error">{errors.username.message}</p>}
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              placeholder="Enter Password"
              {...register("password", { required: "Password is required" })}
            />
            {errors.password && <p className="error">{errors.password.message}</p>}
          </div>

          {/* User Type */}
          { <div className="form-group">
            <label>User Type:</label>
            <select {...register("userType", { required: true })}>
              <option value="">--Select type--</option>
              <option value="seller">seller</option>
              <option value="customer">customer</option>
            </select>
          </div> }

          {/* Submit */}
          <button type="submit" className="btn-register">
            Register
          </button>

          {/* Login Link */}
          <p className="login-link">
            Already have an account? <span onClick={() => navigate("/login")}>Login</span>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Register; 