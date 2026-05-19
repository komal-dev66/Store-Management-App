import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function Cart() {
    const initialCartItems = JSON.parse(localStorage.getItem("cartItems")) || []; 
    const [cartItems, setCartItems] = useState(initialCartItems); 

    const removeFromCart = (productId) => {
        const updatedCart = cartItems.filter(item => item.id !== productId);
        setCartItems(updatedCart); 
        localStorage.setItem("cartItems", JSON.stringify(updatedCart)); 
    };

    let totalPrice = 0;
    for (let item of cartItems) {
        totalPrice += item.price; 
    }

    const taxRate = 0.18;
    const taxAmount = totalPrice * taxRate; 
    const finalPrice = totalPrice + taxAmount;

    const roundedTotalPrice = Math.round(totalPrice * 100) / 100;
    const roundedTaxAmount = Math.round(taxAmount * 100) / 100;
    const roundedFinalPrice = Math.round(finalPrice * 100) / 100;

    return (
        <div className="container mt-5">
            <h2 className="text-center text-primary mb-4">Your Shopping Cart</h2>
            <div className="row">
                {cartItems.length === 0 ? (
                    <div className="col-12">
                        <div className="alert alert-warning text-center">Your cart is empty.</div>
                    </div>
                ) : (
                    cartItems.map((item) => (
                        <div className="col-md-4 mb-4" key={item.id}>
                            <div className="card shadow-sm">
                                <img 
                                    src={`data:image/jpeg;base64,${item.image}`} 
                                    alt={item.name} 
                                    className="card-img-top" 
                                    style={{ height: '200px', objectFit: 'contain' }} 
                                />
                                <div className="card-body">
                                    <h5 className="card-title">{item.name}</h5>
                                    <p className="card-text">Price: <strong>Rs. {item.price}</strong></p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <button className="btn btn-danger" onClick={() => removeFromCart(item.id)}>Remove</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
            {cartItems.length > 0 && (
                <div className="mt-4 border-top pt-3">
                    <h5 className="text-right">Total Price: <strong>Rs. {roundedTotalPrice}</strong></h5>
                    <h5 className="text-right">Tax (18%): <strong>Rs. {roundedTaxAmount}</strong></h5>
                    <h5 className="text-right">Final Price (including tax): <strong>Rs. {roundedFinalPrice}</strong></h5>
                </div>
            )}
        </div>
    );
}

export default Cart;
