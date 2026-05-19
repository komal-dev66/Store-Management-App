import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './ViewProduct.css';
import { API_BASE_URL } from '../../config';

function ViewProduct() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cartItems")) ?? []);
  const [userType, setUserType] = useState('');

  const getAllData = () => {
    axios.get(`${API_BASE_URL}/api/products/all`)
      .then(response => {
        if (response.status === 200) setProducts(response.data);
      })
      .catch(error => console.error("Error fetching data:", error));
  };

  useEffect(() => {
    const loginInfo = JSON.parse(localStorage.getItem("loginInfo"));
    if (loginInfo && loginInfo.userType) setUserType(loginInfo.userType);
    getAllData();
  }, []);

  const deleteData = (id) => {
    axios.delete(`${API_BASE_URL}/deleteProduct/${id}`)
      .then(response => {
        if (response.status === 200) {
          alert("Product successfully deleted...");
          getAllData();
        }
      })
      .catch(error => console.error("Error deleting product:", error));
  };

  const addToCart = (product) => {
    setCart(prevCart => {
      const updatedCart = [...prevCart, product];
      localStorage.setItem("cartItems", JSON.stringify(updatedCart));
      alert(`${product.name} added to cart!`);
      return updatedCart;
    });
  };

  return (
    <div className="background2">
      <div className="container">
        <h2 className="text-center text-primary font-monospace text-decoration-underline mb-4">
          Product List
        </h2>

        <div className="row">
          {products.map(p => (
            <div className="col-md-4 mb-4" key={p.id}>
              <div className="card product-card">

                {p.image && (
                  <div className="card-image">
                    <img
                      src={`data:image/jpeg;base64,${p.image}`}
                      alt={p.name}
                      className="img-fluid"
                    />
                  </div>
                )}

                <div className="card-body">
                  <h5 className="card-title">{p.name}</h5>

                  {/* Clean Alignment Block */}
                  <div className="product-info">
                    <p><strong>Price:</strong> Rs. {p.price}</p>
                    <p><strong>Category:</strong> {p.category?.name}</p>
                    <p><strong>Supplier:</strong> {p.supplier}</p>
                    <p><strong>Description:</strong> {p.description}</p>
                    <p><strong>Quantity:</strong> {p.quantity}</p>

                    <div className="stock-row">
                      <strong>In Stock:</strong>
                      <input type="checkbox" checked={p.inStock} readOnly />
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="card-buttons">
                    {userType === 'seller' && (
                      <>
                        <Link className="btn btn-primary" to={`/edit/${p.id}`}>
                          Edit
                        </Link>
                        <button className="btn btn-danger" onClick={() => deleteData(p.id)}>
                          Delete
                        </button>
                      </>
                    )}

                    {userType === 'customer' && (
                      <button className="btn btn-success" onClick={() => addToCart(p)}>
                        Add to Cart
                      </button>
                    )}
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default ViewProduct;
