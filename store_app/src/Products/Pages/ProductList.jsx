import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config";
import "./ProductList.css";

function ProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const fetchProducts = () => {
    axios
      .get(`${API_BASE_URL}/product/all`)
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error fetching products:", err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      axios
        .delete(`${API_BASE_URL}/product/delete/${id}`)
        .then(() => {
          alert("Product deleted successfully!");
          setProducts(products.filter((p) => p.id !== id));
        })
        .catch((err) => console.error("Delete error:", err));
    }
  };

  return (
    <div className="product-card-container">
      <h2 className="title">Product List</h2>

      <div className="card-grid">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            {p.image ? (
              <img
                src={`data:image/jpeg;base64,${p.image}`}
                alt={p.name}
                className="product-img"
              />
            ) : (
              <div className="no-img">No Image</div>
            )}

            <div className="card-content">
              <h3>{p.name}</h3>
              <p><strong>Price:</strong> Rs. {p.price}</p>
              <p><strong>Category:</strong> {p.category?.name}</p>
              <p><strong>Supplier:</strong> {p.supplier}</p>
              <p><strong>Description:</strong> {p.description}</p>
              <p><strong>Quantity:</strong> {p.quantity}</p>
              <p><strong>In Stock:</strong> {p.inStock ? "✔ Yes" : "❌ No"}</p>

              <div className="btn-row">
                <button
                  onClick={() => navigate(`/update/${p.id}`)}
                  className="edit-btn"
                >
                  Update
                </button>

                <button
                  onClick={() => handleDelete(p.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
