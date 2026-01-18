import React, { useEffect, useState } from 'react';
import { cartAPI } from '../services/apiService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(null);
    const { refreshCount } = useCart();  // Get refresh function from context
    // const { refreshAuth } = useAuth();
    // const {cart,loading, feth} = useCart();

    // Fetch cart items
    const fetchCart = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/auth/me', { credentials: 'include' });
            const { userId } = await res.json();
            console.log("Fetched ID: ", userId);

            const data = await cartAPI.getAll(userId);
            setCart(data);
            refreshCount();  // Update cart count in navbar
            // await refreshAuth();
        } catch (err) {
            console.error('Error:', err);
            alert('Failed to load cart');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    // Delete item from cart
    const deleteItem = async (id) => {
        try {
            await cartAPI.delete(id);
            fetchCart();  // Refresh cart
        } catch (err) {
            console.error('Error:', err);
            alert('Failed to delete item');
        }
    };

    // Update item quantity
    const updateQty = async (id, currentQty, change) => {
        const newQty = currentQty + change;
        if (newQty < 1) return;

        try {
            await cartAPI.update(id, { quantity: newQty });
            fetchCart();  // Refresh cart
        } catch (err) {
            console.error('Error:', err);
            alert('Failed to update quantity');
        }
    };

    // Calculate totals
    const calculateTotal = () => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const calculateTax = () => Math.round(calculateTotal() * 0.05);
    const calculateGrandTotal = () => calculateTotal() + calculateTax();

    if (loading) {
        return (
            <div className="container mt-4">
                <div className="loading-spinner">
                    <div className="spinner-border text-warning" role="status"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Shopping Cart</h2>

            {cart.length === 0 ? (
                <div className="alert alert-info">Your cart is empty.</div>
            ) : (
                <div className="row">
                    <div className="col-md-8">
                        {cart.map((item) => {
                            const itemId = item._id;
                            const isUpdating = updating === itemId;
                            return (
                                <div className="card mb-3 shadow-sm" key={itemId}>
                                    <div className="card-body">
                                        <div className="row align-items-center">
                                            <div className="col-md-3">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="img-fluid cart-item-image"
                                                />
                                            </div>
                                            <div className="col-md-4">
                                                <h5 className="card-title">{item.name}</h5>
                                                {item.toppings && item.toppings.length > 0 && (
                                                    <p className="card-text small text-muted">
                                                        Toppings: {item.toppings.join(', ')}
                                                    </p>
                                                )}
                                                <p className="card-text">
                                                    <strong>₹{item.price}</strong> each
                                                </p>
                                            </div>
                                            <div className="col-md-3">
                                                <div className="d-flex align-items-center quantity-control">
                                                    <button
                                                        className="btn btn-sm btn-outline-secondary"
                                                        onClick={() => updateQty(itemId, item.quantity, -1)}
                                                        disabled={isUpdating || item.quantity <= 1}
                                                    >
                                                        -
                                                    </button>
                                                    <span className="mx-3 fw-bold">{item.quantity}</span>
                                                    <button
                                                        className="btn btn-sm btn-outline-secondary"
                                                        onClick={() => updateQty(itemId, item.quantity, 1)}
                                                        disabled={isUpdating}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="col-md-2 text-end">
                                                <button
                                                    className="btn btn-sm btn-danger"
                                                    onClick={() => deleteItem(itemId)}
                                                    disabled={isUpdating}
                                                >
                                                    {isUpdating ? 'Removing...' : 'Remove'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="col-md-4">
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title">Order Summary</h5>
                                <hr />
                                <div className="d-flex justify-content-between mb-2">
                                    <span>Subtotal</span>
                                    <span>₹{calculateTotal()}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span>Tax (5%)</span>
                                    <span>₹{calculateTax()}</span>
                                </div>
                                <hr />
                                <div className="d-flex justify-content-between fw-bold mb-3">
                                    <span>Grand Total</span>
                                    <span>₹{calculateGrandTotal()}</span>
                                </div>
                                <button className="btn btn-dark text-warning w-100 fw-bold">
                                    Checkout
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
