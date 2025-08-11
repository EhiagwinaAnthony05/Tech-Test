import React from "react";
import { useState } from 'react';
import LoadingSpinner from './Spinner';
import { Heart } from 'lucide-react';
import { Star } from 'lucide-react';

const ProductCard = ({ product, onClick }) => {
    const [isLiked, setIsLiked] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    return (
        <div className="product-card" onClick={onClick}>
            <div className="product-image">
                {!imageLoaded && <div className="image-placeholder"><LoadingSpinner /></div>}
                <img
                    src={product.image}
                    alt={product.title}
                    onLoad={() => setImageLoaded(true)}
                    style={{ display: imageLoaded ? 'block' : 'none' }}
                />
                <button
                    className={`like-btn ${isLiked ? 'liked' : ''}`}
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsLiked(!isLiked);
                    }}
                >
                    <Heart size={16} fill={isLiked ? 'red' : 'none'} />
                </button>
            </div>

            <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <div className="product-price">${product.price}</div>
                <div className="product-rating">
                    <div className="stars">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={12}
                                fill={i < Math.floor(product.rating.rate) ? '#000' : 'none'}
                            />
                        ))}
                    </div>
                    <span className="rating-count">({product.rating.count})</span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;