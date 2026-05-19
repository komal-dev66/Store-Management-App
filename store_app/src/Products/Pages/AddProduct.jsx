import React, { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../config";
import "./AddProduct.css";

function AddProduct() {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "", // now text
    description: "",
    supplier: "",
    quantity: 1,
    inStock: true,
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : (name === "inStock" ? (value === "true") : value)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // validate
    if (!formData.name || !formData.price || !formData.category) {
      alert("Name, price and category are required");
      return;
    }

    const data = new FormData();
    data.append("name", formData.name);
    data.append("price", formData.price);
    data.append("category", formData.category); // text category
    data.append("description", formData.description);
    data.append("supplier", formData.supplier || "");
    data.append("quantity", formData.quantity);
    data.append("inStock", formData.inStock);
    if (formData.image) data.append("image", formData.image);

    try {
      const res = await axios.post(`${API_BASE_URL}/product/add`, data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("Product added!");
      // reset
      setFormData({
        name: "",
        price: "",
        category: "",
        description: "",
        supplier: "",
        quantity: 1,
        inStock: true,
        image: null,
      });
    } catch (err) {
      console.error(err);
      alert("Error adding product: " + (err.response?.data || err.message));
    }
  };

  return (
    <div className="add-product-container">
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>

        <label>Product Name</label>
        <input name="name" value={formData.name} onChange={handleChange} required />

        <label>Price</label>
        <input name="price" type="number" value={formData.price} onChange={handleChange} required />

        <label>Category (type)</label>
        <input name="category" value={formData.category} onChange={handleChange} required />

        <label>Description</label>
        <textarea name="description" value={formData.description} onChange={handleChange} />

        <label>Supplier</label>
        <input name="supplier" value={formData.supplier} onChange={handleChange} />

        <label>Quantity</label>
        <input name="quantity" type="number" value={formData.quantity} onChange={handleChange} />

        <label>In Stock</label>
        <select name="inStock" value={formData.inStock} onChange={handleChange}>
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select>

        <label>Product Image</label>
        <input name="image" type="file" accept="image/*" onChange={handleChange} />

        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default AddProduct;
