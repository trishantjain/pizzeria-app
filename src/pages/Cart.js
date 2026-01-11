import React, { useState } from 'react'

export default function Cart() {
    const [items, setItems] = useState([]);

    const changeQty = () => {

    }

    const remove = () => {

    }

    const total = [];

    return (
        <div style={{ padding: 20 }}>
            <h2>Shopping Cart</h2>

            {items.map(i => (
                <div
                    key={i._id}
                    style={{
                        background: "white",
                        padding: 15,
                        marginBottom: 10,
                        borderRadius: 6
                    }}
                >
                    <h4>{i.name}</h4>
                    <p>₹{i.price}</p>

                    <button onClick={() => changeQty(i._id, i.quantity - 1)}>
                        -
                    </button>

                    <span style={{ margin: "0 10px" }}>
                        {i.quantity}
                    </span>

                    <button onClick={() => changeQty(i._id, i.quantity + 1)}>
                        +
                    </button>

                    <button
                        onClick={() => remove(i._id)}
                        style={{ marginLeft: 20 }}
                    >
                        Remove
                    </button>
                </div>
            ))}

            <h2 style={{ textAlign: "right" }}>
                Total: ₹{total}
            </h2>
        </div>)
}
