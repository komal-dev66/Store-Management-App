import React from "react";
import { Link } from "react-router-dom";
import "../Pages/Dashbord.css";

function Dashboard() {
  return (
    <div className="admin-dashboard">
      <div className="dashboard-content">
        <h1 className="dash-heading">Store Control Center</h1>
        <p className="dash-subtext">
          Manage products, track orders, and stay connected with your customers.
        </p>

        <div className="dashboard-actions">
          {/* Add Product */}
          <Link to="/add" className="action-card">
            <i className="bi bi-plus-circle-fill dash-icon"></i>
            <h3>Add Product</h3>
            <p>Create a new listing with rich details and imagery.</p>
          </Link>

          {/* View Product */}
          <Link to="/view" className="action-card">
            <i className="bi bi-box-seam dash-icon"></i>
            <h3>View Inventory</h3>
            <p>Update pricing, descriptions, or remove inactive items.</p>
          </Link>

          {/* Customer Cart */}
          <Link to="/cart" className="action-card">
            <i className="bi bi-cart-check-fill dash-icon"></i>
            <h3>Customer Cart</h3>
            <p>Preview what shoppers have saved to understand demand.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
