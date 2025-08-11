import React from 'react' // Add this line
import { useState, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X, ChevronDown, Filter, Star, Heart, ArrowLeft, ArrowRight } from 'lucide-react';
import LoginForm from "./Componets/LoginForm.jsx";
import Header from "./Componets/Header.jsx";
import ProductCard from "./Componets/ProductCard.jsx";
import ProductCatalog from "./Componets/ProductCatalog.jsx";
import ProductDetails from "./Componets/ProductDetails.jsx";
import Spinner from "./Componets/Spinner.jsx";
import ErrorMessage from "./Componets/ErrorMessage.jsx";
import './App.css';

const App = () => {
    console.log('App started');
    const [user, setUser] = useState(null);
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showLogin, setShowLogin] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchProducts = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await fetch('https://dummyjson.com/products?limit=20');
            if (!response.ok) {
                throw new Error('Failed to fetch products');
            }

            const data = await response.json();

            // Transform the API data to match our interface
            const transformedProducts = data.products.map((product) => ({
                id: product.id,
                title: product.title,
                price: product.price,
                description: product.description,
                category: product.category,
                image: product.thumbnail,
                images: product.images,
                rating: {
                    rate: product.rating,
                    count: Math.floor(Math.random() * 100) + 10 // Generate random count since API doesn't provide it
                },
                brand: product.brand
            }));

            setProducts(transformedProducts);
        } catch (err) {
            setError('Failed to load products. Please check your internet connection and try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleLogin = (userData) => {
        setUser(userData);
        setShowLogin(false);
    };

    const handleLogout = () => {
        setUser(null);
    };

    const handleAddToCart = () => {
        setCartCount(cartCount + 1);
        setSelectedProduct(null);
    };

    return (
        <div className="app">
            <Header
                user={user}
                onLogin={() => setShowLogin(true)}
                onLogout={handleLogout}
                cartCount={cartCount}
            />

            <main className="main-content">
                <div className="container">
                    <ProductCatalog
                        products={products}
                        loading={loading}
                        error={error}
                        onProductClick={setSelectedProduct}
                        onRetry={fetchProducts}
                    />
                </div>
            </main>

            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-section">
                            <h3>Stay in the know</h3>
                            <p>Design amazing digital experiences that create more happy in the world.</p>
                        </div>
                        <div className="footer-section">
                            <h3>Help</h3>
                            <a href="#">Return policy</a>
                        </div>
                        <div className="footer-section">
                            <h3>Services</h3>
                            <a href="#">Gift Cards</a>
                        </div>
                        <div className="footer-section">
                            <h3>More</h3>
                            <a href="#">Contact</a>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>© 2024 Dors. All rights reserved.</p>
                    </div>
                </div>
            </footer>

            {showLogin && (
                <LoginForm
                    onLogin={handleLogin}
                    onClose={() => setShowLogin(false)}
                />
            )}

            {selectedProduct && (
                <ProductDetails
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    onAddToCart={handleAddToCart}
                />
            )}
        </div>
    )
};
export default App;
