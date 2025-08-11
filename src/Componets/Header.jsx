import React from "react";
import { Search } from 'lucide-react';
import { Menu } from 'lucide-react';
import { X } from 'lucide-react';
import { ShoppingBag } from 'lucide-react';
import { useState } from 'react';

const Header = ({ user, onLogin, onLogout, cartCount }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="header">
            <div className="container">
                <div className="header-content">
                    <div className="logo">Dors.</div>

                    <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
                        <a href="#" className="nav-link">Woman</a>
                        <a href="#" className="nav-link">Men</a>
                        <a href="#" className="nav-link">Kids</a>
                        <a href="#" className="nav-link">New</a>
                        <a href="#" className="nav-link sale">Sale</a>
                    </nav>

                    <div className="header-actions">
                        <Search size={20} />
                        <div className="cart-icon">
                            <ShoppingBag size={20} />
                            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                        </div>
                        {user ? (
                            <button onClick={onLogout} className="auth-btn">
                                {user.firstName} - Log out
                            </button>
                        ) : (
                            <button onClick={onLogin} className="auth-btn">
                                Log in
                            </button>
                        )}
                        <button
                            className="menu-toggle"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;