import React, { useEffect, useState } from 'react';
import { pizzaAPI, cartAPI } from '../services/apiService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function OrderPizza() {
    const [pizzas, setPizzas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [addingToCart, setAddingToCart] = useState(null);
    // const { refreshCount } = useCart();  // Get refresh function from context
    // const { refreshAuth } = useAuth();
    const {fetchCart} = useCart();

    // Fetch pizzas when component loads
    useEffect(() => {
        pizzaAPI.getAll()
            .then(data => setPizzas(data))
            .catch(err => {
                console.error('Error:', err);
                alert('Failed to load pizzas');
            })
            .finally(() => setLoading(false));
    }, []);

    // Add pizza to cart
    const addToCart = async (pizza) => {
        try {
            setAddingToCart(pizza.id || pizza._id);
            await cartAPI.add({
                name: pizza.name,
                price: pizza.price,
                quantity: 1,
                image: pizza.image,
                toppings: pizza.topping || []
            });
            alert('Pizza added to cart!');
            // refreshCount();  // Update cart count in navbar
            // await refreshAuth();
            fetchCart();
        } catch (err) {
            console.error('Error:', err);
            alert('Failed to add to cart');
        } finally {
            setAddingToCart(null);
        }
    };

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
            <h2 className="mb-4">Order Pizza</h2>

            <div className="row">
                {pizzas.map(pizza => {
                    const pizzaId = pizza._id || pizza.id;
                    const isAdding = addingToCart === pizzaId;

                    return (
                        <div className="col-md-6 mb-4" key={pizzaId}>
                            <div className="card h-100 shadow-sm border-0">
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-8">
                                            <h5 className="card-title">{pizza.name}</h5>
                                            <div className="mb-2">
                                                <span className={pizza.type === 'veg' ? 'veg-icon' : 'nonveg-icon'}></span>
                                                <span className="text-muted text-uppercase pizza-type">
                                                    {pizza.type}
                                                </span>
                                            </div>
                                            <h6 className="card-subtitle mb-2 text-muted">₹{pizza.price}</h6>
                                            <p className="card-text small">{pizza.description}</p>
                                            <p className="card-text small">
                                                <b>Ingredients:</b> {pizza.ingredients?.join(', ') || 'N/A'}
                                            </p>
                                            <p className="card-text small">
                                                <b>Toppings:</b> {pizza.topping?.join(', ') || 'N/A'}
                                            </p>
                                            <button
                                                className="btn btn-warning btn-sm mt-2"
                                                onClick={() => addToCart(pizza)}
                                                disabled={isAdding}
                                            >
                                                {isAdding ? 'Adding...' : 'Add to Cart'}
                                            </button>
                                        </div>
                                        <div className="col-4 d-flex align-items-center">
                                            <img
                                                src={pizza.image}
                                                alt={pizza.name}
                                                className="img-fluid rounded-circle pizza-image"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

