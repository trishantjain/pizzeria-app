import React, { createContext, useEffect, useState } from 'react'

export const CartContext = createContext();

export function CartProvider({ children }) {
    const [cartCount, setCartCount] = useState(0);

    const refreshCount = async () => {
        const res = await fetch('http://localhost:5000/api/cart');
        const data = await res.json();
        const count = data.reduce((sum, i) => sum + i.quantity, 0);
        setCartCount(count);
    }

    useEffect(() => {
        refreshCount();
    })

    return (
        <CartContext.Provider value={{ cartCount, refreshCount }}>
            {children}
        </CartContext.Provider>
    )
}
