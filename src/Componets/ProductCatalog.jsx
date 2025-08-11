import React from 'react' // Add this line
import { useState, useEffect } from 'react';
import LoadingSpinner from './Spinner';
import ErrorMessage from './ErrorMessage';
import { Filter } from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import ProductCard from './ProductCard';
const ProductCatalog = ({ products, loading, error, onProductClick, onRetry }) => {
    const [sortBy, setSortBy] = useState('default');
    const [filterBy, setFilterBy] = useState('all');
    const [showFilters, setShowFilters] = useState(false);

    const categories = ['all', ...new Set(products.map(p => p.category))];

    const filteredAndSortedProducts = products
        .filter(product => filterBy === 'all' || product.category === filterBy)
        .sort((a, b) => {
            switch (sortBy) {
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                case 'rating':
                    return b.rating.rate - a.rating.rate;
                default:
                    return 0;
            }
        });

    if (loading) {
        return (
            <div className="catalog-loading">
                <LoadingSpinner />
                <p>Loading products...</p>
            </div>
        );
    }

    if (error) {
        return <ErrorMessage message={error} onRetry={onRetry} />;
    }

    return (
        <div className="product-catalog">
            <div className="catalog-header">
                <div className="breadcrumb">
                    <span>Dors</span> → <span>Woman</span> → <span>Shoes</span> → <span>Heels</span>
                </div>

                <div className="catalog-controls">
                    <div className="sort-filter">
                        <button
                            className="filter-btn"
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <Filter size={16} />
                            Filter by <ChevronDown size={16} />
                        </button>

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="sort-select"
                        >
                            <option value="default">Sort by</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Highest Rated</option>
                        </select>
                    </div>
                </div>
            </div>

            {showFilters && (
                <div className="filter-panel">
                    <h3>Categories</h3>
                    <div className="filter-options">
                        {categories.map(category => (
                            <button
                                key={category}
                                className={`filter-option ${filterBy === category ? 'active' : ''}`}
                                onClick={() => setFilterBy(category)}
                            >
                                {category.charAt(0).toUpperCase() + category.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <div className="products-grid">
                {filteredAndSortedProducts.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onClick={() => onProductClick(product)}
                    />
                ))}
            </div>

            {filteredAndSortedProducts.length === 0 && (
                <div className="no-products">
                    <p>No products found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default ProductCatalog