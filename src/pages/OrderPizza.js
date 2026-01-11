import React, { useState } from 'react'



export default function OrderPizza() {
    const addItem = () => {

    }
    const [pizzas, setPizzas] = useState([]);

    

    return (
        <div style={{ padding: 20 }}>
            <h2>Order Pizza</h2>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
                {pizzas.map(p => (
                    <div
                        key={p.id}
                        style={{
                            width: 300,
                            background: "white",
                            padding: 15,
                            borderRadius: 8,
                            boxShadow: "0 0 10px rgba(0,0,0,0.1)"
                        }}
                    >
                        <img src={p.image} alt={p.name} width="100%" height="180" />
                        <h3>
                            {p.name}
                            <span
                                style={{
                                    marginLeft: 10,
                                    color: p.type === "veg" ? "green" : "red"
                                }}
                            >
                                ●
                            </span>
                        </h3>
                        <p>{p.description}</p>
                        <p><b>₹{p.price}</b></p>
                        <button onClick={() => addItem(p)}>
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}
