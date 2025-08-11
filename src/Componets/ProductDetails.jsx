import React from "react";

import { X } from 'lucide-react';
import { Star } from 'lucide-react';
import { useState } from 'react';
const ProductDetail = ({ product, onClose, onAddToCart }) => {
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedColor, setSelectedColor] = useState(0);
    const [quantity, setQuantity] = useState(1);

    const colors = ['Brown', 'Black', 'Tan'];

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="product-detail" onClick={e => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>
                    <X size={20} />
                </button>

                <div className="product-detail-content">
                    <div className="product-gallery">
                        <div className="main-image">
                            <img src={product.images?.[selectedImage] || product.image} alt={product.title} />
                        </div>
                        <div className="thumbnail-images">
                            {(product.images || [product.image]).map((image, index) => (
                                <img
                                    key={index}
                                    src={image}
                                    alt={`${product.title} ${index + 1}`}
                                    className={selectedImage === index ? 'active' : ''}
                                    onClick={() => setSelectedImage(index)}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="product-details">
                        <h1 className="product-title">{product.title}</h1>
                        <div className="product-price">${product.price}</div>

                        <div className="product-rating">
                            <div className="stars">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        fill={i < Math.floor(product.rating.rate) ? '#000' : 'none'}
                                    />
                                ))}
                            </div>
                            <span className="rating-count">({product.rating.count} reviews)</span>
                        </div>

                        <div className="color-selection">
                            <h3>Color: {colors[selectedColor]}</h3>
                            <div className="color-options">
                                {colors.map((color, index) => (
                                    <button
                                        key={color}
                                        className={`color-option ${selectedColor === index ? 'selected' : ''}`}
                                        onClick={() => setSelectedColor(index)}
                                        style={{ backgroundColor: color.toLowerCase() }}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="quantity-selection">
                            <h3>Quantity</h3>
                            <div className="quantity-controls">
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                                <span>{quantity}</span>
                                <button onClick={() => setQuantity(quantity + 1)}>+</button>
                            </div>
                        </div>

                        <button className="add-to-cart-btn" onClick={onAddToCart}>
                            Place in Cart
                        </button>

                        <button className="find-in-store-btn">
                            Find in Store
                        </button>

                        <div className="product-description">
                            <h3>Description</h3>
                            <p>{product.description}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;