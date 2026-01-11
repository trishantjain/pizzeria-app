import React from 'react';
import {Link} from 'react-router-dom';
import logo from '../assets/logo.jpeg'
import './Navbar.css'

export default function Navbar() {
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

            <Link to="/cart" className="cart-btn">
                {/* 🛒 Shopping cart ({cartCount}) */}
                🛒 Shopping cart
            </Link>
        </nav>)
}
