import React, { useState } from 'react';
import '../styles/Sales.css';

const Sales = () => {
  const [cart, setCart] = useState([]);
  const [products] = useState([
    { id: 1, name: "Laptop", price: 999.99 },
    { id: 2, name: "Smartphone", price: 699.99 },
    { id: 3, name: "Coffee Maker", price: 89.99 },
    { id: 4, name: "Desk Chair", price: 149.99 },
    { id: 5, name: "Wireless Headphones", price: 199.99 },
    { id: 6, name: "Office Desk", price: 299.99 }
  ]);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    
    setCart(cart.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const processPayment = () => {
    alert(`Payment processed! Total: $${getTotal().toFixed(2)}`);
    setCart([]);
  };

  return (
    <div className="sales">
      <h1>Sales</h1>
      
      <div className="sales-container">
        <div className="products-panel">
          <h2>Products</h2>
          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card" onClick={() => addToCart(product)}>
                <h3>{product.name}</h3>
                <p>M{product.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="cart-panel">
          <h2>Cart</h2>
          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty</p>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="item-info">
                      <h4>{item.name}</h4>
                      <p>M{item.price.toFixed(2)}</p>
                    </div>
                    <div className="quantity-controls">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <div className="item-total">
                      M{(item.price * item.quantity).toFixed(2)}
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="cart-total">
                <h3>Total: M{getTotal().toFixed(2)}</h3>
                <button className="checkout-btn" onClick={processPayment}>
                  Process Payment
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sales;