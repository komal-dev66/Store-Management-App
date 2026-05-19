import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../config";
import "./UpdateProduct.css";

function UpdateProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
    quantity: "",
    supplier: "",
    category: "",       // <-- FIXED
    inStock: true,
    image: "",
  });

  // Fetch product details
  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/product/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct({
      ...product,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Update product
  const handleUpdate = (e) => {
    e.preventDefault();

    axios
      .put(`${API_BASE_URL}/product/update/${id}`, product)
      .then(() => {
        alert("Product updated successfully!");
        navigate("/view");
      })
      .catch((err) => {
        console.error("Update failed:", err);
        alert("Update failed!");
      });
  };

  return (
    <div className="update-bg">
      <div className="update-container">
        <h2>Update Product</h2>

        <form onSubmit={handleUpdate}>

          <label>Name</label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            required
          />

          <label>Price</label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            required
          />

          <label>Supplier</label>
          <input
            type="text"
            name="supplier"
            value={product.supplier}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <input
            type="text"
            name="category"
            value={product.category}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
          />

          <label>Quantity</label>
          <input
            type="number"
            name="quantity"
            value={product.quantity}
            onChange={handleChange}
            required
          />

          <label className="checkbox-label">
            <input
              type="checkbox"
              name="inStock"
              checked={product.inStock}
              onChange={handleChange}
            />
            In Stock
          </label>

          {product.image && (
            <img
              src={`data:image/jpeg;base64,${product.image}`}
              alt="Preview"
              className="preview-img"
            />
          )}

          <button type="submit" className="update-btn">
            Update Product
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateProduct;
