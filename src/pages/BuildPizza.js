import React, { useEffect, useState } from 'react';
import { pizzaAPI, ingredientAPI, cartAPI } from '../services/apiService';
import { useCart } from '../context/CartContext';
import './BuildPizza.css';
import { useAuth } from '../context/AuthContext';

export default function BuildPizza() {
    const [ingredients, setIngredients] = useState([]);
    const [pizzas, setPizzas] = useState([]);
    const [selectedPizzaId, setSelectedPizzaId] = useState('');
    const [checkedItems, setCheckedItems] = useState({});
    const [totalCost, setTotalCost] = useState(0);
    const [loading, setLoading] = useState(true);
    const [building, setBuilding] = useState(false);
    const { fetchCart } = useCart();  // Get refresh function from context
    // const { refreshAuth } = useAuth();

    // Fetch pizzas and ingredients when component loads
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [ingredientsData, pizzasData] = await Promise.all([
                    ingredientAPI.getAll(),
                    pizzaAPI.getAll()
                ]);
                setIngredients(ingredientsData);
                setPizzas(pizzasData);
            } catch (err) {
                console.error('Error fetching data:', err);
                alert('Failed to load data. Please refresh the page.');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // When a pizza is selected, check its default toppings
    useEffect(() => {
        const pizza = pizzas.find(p => (p._id || p.id) === selectedPizzaId);
        if (!pizza) {
            setCheckedItems({});
            setTotalCost(0);
            return;
        }

        // Set checkboxes based on pizza's default toppings
        const mapping = {};
        ingredients.forEach(ing => {
            mapping[ing.tname] = pizza.topping?.includes(ing.tname) || false;
        });
        setCheckedItems(mapping);
        setTotalCost(pizza.price || 0);
    }, [selectedPizzaId, pizzas, ingredients]);

    // Calculate total cost when toppings change
    useEffect(() => {
        const pizza = pizzas.find(p => (p._id || p.id) === selectedPizzaId);
        if (!pizza) return;

        let total = pizza.price || 0;

        // Add/subtract cost based on added/removed toppings
        ingredients.forEach(ing => {
            const isDefault = pizza.topping?.includes(ing.tname);
            const isChecked = checkedItems[ing.tname];

            if (isChecked && !isDefault) total += ing.price;  // Added extra topping
            if (!isChecked && isDefault) total -= ing.price;  // Removed default topping
        });

        setTotalCost(total);
    }, [checkedItems, selectedPizzaId, pizzas, ingredients]);

    // Handle checkbox changes
    const handleCheckbox = (ingredient, event) => {
        setCheckedItems(prev => ({
            ...prev,
            [ingredient.tname]: event.target.checked
        }));
    };

    // Add custom pizza to cart
    const handleBuild = async () => {
        if (!selectedPizzaId) {
            alert('Please select a base pizza first!');
            return;
        }

        try {
            setBuilding(true);
            const pizza = pizzas.find(p => (p._id || p.id) === selectedPizzaId);
            const selectedToppings = Object.keys(checkedItems).filter(key => checkedItems[key]);

            await cartAPI.add({
                name: `${pizza.name} (Custom)`,
                price: totalCost,
                quantity: 1,
                image: pizza.image,
                toppings: selectedToppings
            });
            // refreshCount();  // Update cart count in navbar
            // await refreshAuth();
            fetchCart();

            alert('Custom Pizza added to cart!');
        } catch (err) {
            console.error('Error adding to cart:', err);
            alert('Failed to add pizza to cart.');
        } finally {
            setBuilding(false);
        }
    };

    const selectedPizza = pizzas.find(p => (p._id || p.id) === selectedPizzaId);

    if (loading) {
        return (
            <div className="container mt-4">
                <div className="loading-spinner">
                    <div className="spinner-border text-warning" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-4 text-center">Build Your Own Pizza</h2>
            <p className="text-center mb-4">
                Choose a base pizza, then add or remove toppings as you like!
            </p>

            {/* Pizza Selection */}
            <div className="row mb-4">
                <div className="col-md-6">
                    <label className="form-label">Select Base Pizza</label>
                    <select
                        className="form-select"
                        value={selectedPizzaId}
                        onChange={(e) => setSelectedPizzaId(e.target.value)}
                    >
                        <option value="">-- Choose a pizza --</option>
                        {pizzas.map(p => (
                            <option key={p._id || p.id} value={p._id || p.id}>
                                {p.name} - ₹{p.price}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="col-md-6">
                    {selectedPizza && (
                        <div className="d-flex align-items-center">
                            <img
                                src={selectedPizza.image}
                                alt={selectedPizza.name}
                                className="selected-pizza-image"
                            />
                            <div>
                                <div className="fw-bold">{selectedPizza.name}</div>
                                <div className="text-muted">Base: ₹{selectedPizza.price}</div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Ingredients Table */}
            <div className="table-responsive">
                <table className="table table-bordered align-middle">
                    <tbody>
                        {ingredients.map(ing => (
                            <tr key={ing.id}>
                                <td className="ingredient-image-cell text-center">
                                    <img
                                        src={ing.image.replace('%22', '')}
                                        width="50"
                                        height="50"
                                        alt={ing.tname}
                                        className="ingredient-image"
                                    />
                                </td>
                                <td>
                                    <div className="d-flex justify-content-between px-4">
                                        <span className="fw-bold">{ing.tname}</span>
                                        <span className="text-danger">₹{ing.price}</span>
                                    </div>
                                </td>
                                <td className="checkbox-cell text-center">
                                    <div className="form-check d-flex align-items-center justify-content-center">
                                        <input
                                            type="checkbox"
                                            className="form-check-input border-warning"
                                            onChange={(e) => handleCheckbox(ing, e)}
                                            id={`check-${ing.id}`}
                                            checked={!!checkedItems[ing.tname]}
                                            disabled={!selectedPizzaId}
                                        />
                                        <label
                                            className="form-check-label ms-2 text-warning fw-bold"
                                            htmlFor={`check-${ing.id}`}
                                        >
                                            Add
                                        </label>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Total and Build Button */}
            <div className="mt-4 p-3 border border-dark text-primary fw-bold total-cost">
                Total Cost: ₹{totalCost}
            </div>

            <div className="text-center mt-4">
                <button
                    className="btn btn-dark text-warning border-warning p-3"
                    onClick={handleBuild}
                    disabled={building || !selectedPizzaId}
                >
                    {building ? 'Adding to Cart...' : 'Build Your Pizza'}
                </button>
            </div>
        </div>
    );
}
