import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css'; // Assuming you have a CSS file for styling

const Header = () => {
    return (
        <header>
            <nav>
                <ul>
                    <li><Link to="/home" className="nav-btn">Home</Link></li>
                    <li><Link to="/about" className="nav-btn">About</Link></li>
                    <li><Link to="/register" className="nav-btn">Register</Link></li>
                    <li><Link to="/login" className="nav-btn">Login</Link></li>
                </ul>
            </nav>
            <h1>"Life is a journey, enjoy the ride."</h1>
        </header>
    );
};

export default Header;