import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css'; // Імпортуємо стилі для Header

const Header: React.FC = () => {
    return (
        <header className="header-container">
            <div className="header-content">
                <h1 className="logo">Book Store</h1>
                <nav>
                    <a href="/" className="nav-link">Головна</a>
                    <a href="/categories" className="nav-link">Категорії</a>
                    <a href="/login" className="nav-link">Вхід/Реєстрація</a>
                </nav>
            </div>
        </header>
    );
};

export default Header;