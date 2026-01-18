import React, { createContext, useContext, useEffect, useState } from 'react';
import { cartAPI } from '../services/apiService';

// Create context
export const CartContext = createContext();

// Custom hook to use cart context
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
};

// Cart Provider Component
export function CartProvider({ children }) {
    const [cartCount, setCartCount] = useState(0);
    const [loading, setLoading] = useState(false);

    // Fetch cart count from server
    const refreshCount = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/auth/me', { credentials: 'include' });
            const { userId } = await res.json();
            console.log("Fetched ID: ", userId)

            setLoading(true);
            const data = await cartAPI.getAll(userId);
            const count = data.reduce((sum, item) => sum + item.quantity, 0);
            setCartCount(count);
        } catch (error) {
            console.error('Failed to refresh cart count:', error);
        } finally {
            setLoading(false);
        }
    };

    // Refresh count on mount
    useEffect(() => {
        refreshCount();
    }, []);

    return (
        <CartContext.Provider value={{ cartCount, refreshCount, loading }}>
            {children}
        </CartContext.Provider>
    );
}
