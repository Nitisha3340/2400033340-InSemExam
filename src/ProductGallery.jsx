import React, { useState } from 'react';
import { FaLaptop, FaPenFancy, FaShoppingBag, FaThLarge, FaBook, FaBolt } from 'react-icons/fa';
import './ProductGallery.css';

const products = [
  { name: 'Premium Notebook', price: 120, category: 'Stationery', icon: <FaBook /> },
  { name: 'Designer Backpack', price: 850, category: 'Bags', icon: <FaShoppingBag /> },
  { name: 'Luxury Pen Set', price: 320, category: 'Stationery', icon: <FaPenFancy /> },
  { name: 'Gaming Laptop', price: 55000, category: 'Electronics', icon: <FaLaptop /> },
  { name: 'Fast Charger', price: 1200, category: 'Electronics', icon: <FaBolt /> },
];

const categories = [
  { label: 'All', icon: <FaThLarge /> },
  { label: 'Stationery', icon: <FaPenFancy /> },
  { label: 'Bags', icon: <FaShoppingBag /> },
  { label: 'Electronics', icon: <FaLaptop /> },
];

export default function ProductGallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="gallery-container">
      <div className="gallery-wrapper">
        <header className="gallery-header">
          <h1 className="gallery-title">✨ Product Gallery</h1>
          <p className="gallery-subtitle">Discover amazing products across categories</p>
        </header>

        <div className="filter-container">
          {categories.map(({ label, icon }) => (
            <button
              key={label}
              onClick={() => setSelectedCategory(label)}
              className={`filter-button ${selectedCategory === label ? 'active' : ''}`}
            >
              <span className="filter-button-icon">{icon}</span>
              <span className="filter-button-text">{label}</span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>No products found in this category.</p>
          </div>
        ) : (
          <div className="products-grid">
            {filtered.map((product, idx) => (
              <div key={idx} className="product-card">
                <div className="product-icon">{product.icon}</div>
                <h2 className="product-name">{product.name}</h2>
                <div className="product-divider"></div>
                <p className="product-price">₹{product.price.toLocaleString()}</p>
                <span className="product-category">{product.category}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}