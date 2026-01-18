import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpeg'
import './Navbar.css'
import { useCart } from '../context/CartContext';

export default function Navbar() {
    const { cartCount } = useCart();

    return (
        <nav className="navbar">
            <div className="nav-left">
                <Link to="/" className="brand">
                    <img src={logo} alt="logo" className="logo" />
                    <span className="brand-text">Pizzeria</span>
                </Link>

                <Link to="/order">Order Pizza</Link>
                <Link to="/build">Build Ur Pizza</Link>
            </div>

            <div className='nav-right'>
                <Link to="/signup" className="login-btn">
                    Sign Up
                </Link>
                <Link to="/login" className="login-btn">
                    Login
                </Link>
                <Link to="/cart" className="cart-btn">
                    🛒 Shopping cart ({cartCount})
                </Link>
            </div>
        </nav>)
}
