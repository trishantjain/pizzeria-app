import React, { useEffect, useState } from 'react'
import './BuildPizza.css'

export default function BuildPizza() {
    const [selected, setSelected] = useState([]);
    // const [selectedP, setSelectedPrice] = useState([]);
    const [ingredients, setIngredients] = useState([]);
    const [total, setTotal] = useState(0)


    const buildPizza = () => {
        if (selected.length === 0) {
            alert("Please select at least one ingredient!");
            return;
        }

        console.log("Pizza created with ingredients:", selected);
    }

    useEffect(() => {
        const fetchIngredients = async () => {
            const result = await fetch('http://localhost:5000/api/ingredients');
            const ingd = await result.json();
            setIngredients(ingd);
        }

        fetchIngredients();

    }, [])

    const toggleIngredient = (item, isChecked) => {
        if (isChecked) {
            setSelected(prev => [...prev, item]);
            setTotal(prev => prev + item.price);
        } else {
            setSelected(prev => prev.filter(i => i._id !== item._id));
            setTotal(prev => prev - item.price);
        }
    }

    return (
        <div className="build-container">
            <p className="build-note">
                Pizzeria now gives you options to build your own pizza.
                Customize your pizza by choosing ingredients from the list given below
            </p>

            <table className="build-table">
                <tbody>
                    {ingredients.map(item => (
                        <tr key={item._id}>
                            <td>
                                <img className='ingd-image' src={item.image} alt={item.name} />
                            </td>
                            <td className="name">{item.name}</td>
                            <td className="price">₹{item.price}.00</td>
                            <td className="add">
                                <input
                                    type="checkbox"
                                    checked={selected.some(i => i._id === item._id)}
                                    onChange={(e) => toggleIngredient(item, e.target.checked)}
                                />
                                <span>Add</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* <h3 className="total">Total Cost :</h3> */}
            <h3 className="total">Total Cost : ₹{total}</h3>

            <button className="build-btn" onClick={buildPizza}>
                Build Ur Pizza
            </button>
        </div>)
}
