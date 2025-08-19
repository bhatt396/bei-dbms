import React, { useEffect, useState } from "react";
import axios from "axios";
import { getBaseURL } from "../apiConfig";
import "./ShoppingCart.scss"; // Import the CSS file

const ShoppingCart = (props) => {
  const [cartProducts, setCartProducts] = useState(props.cartProducts);
  const customerId = sessionStorage.getItem("customerId");

  useEffect(() => {
    axios
      .get(`${getBaseURL()}api/cart/${customerId}`)
      .then((res) => {
        let productsInCart = res.data;
        setCartProducts(productsInCart);
      })
      .catch((err) => console.log("Error occurred"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.cartProducts]);

  const buyProducts = () => {
    props.buyProducts();
  };

  const calculateTotal = () => {
    return cartProducts.reduce((total, product) => {
      return total + (product.price * product.quantity);
    }, 0);
  };

  const getTotalItems = () => {
    return cartProducts.reduce((total, product) => {
      return total + product.quantity;
    }, 0);
  };

  if (!cartProducts || cartProducts.length === 0) {
    return null;
  }

  return (
    <div className="shopping-cart-container">
      <div className="cart-header">
        <div className="cart-title-section">
          <h2 className="cart-title">🛒 Shopping Cart</h2>
          <p className="cart-subtitle">
            {getTotalItems()} item{getTotalItems() !== 1 ? 's' : ''} in your cart
          </p>
        </div>
        <div className="cart-summary">
          <div className="total-amount">
            <span className="total-label">Total:</span>
            <span className="total-value">${calculateTotal().toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {cartProducts.map((product) => (
            <div key={product.productId} className="cart-item">
              <div className="item-image">
                <div className="item-placeholder">
                  <span className="item-icon">📦</span>
                </div>
              </div>
              
              <div className="item-details">
                <h3 className="item-name">{product.name}</h3>
                <div className="item-price">${product.price}</div>
              </div>
              
              <div className="item-quantity">
                <span className="quantity-label">Qty:</span>
                <span className="quantity-value">{product.quantity}</span>
              </div>
              
              <div className="item-total">
                <span className="total-label">Total:</span>
                <span className="total-value">${(product.price * product.quantity).toFixed(2)}</span>
              </div>
              
              <div className="item-actions">
                <button
                  className="remove-btn"
                  onClick={() => props.removeProduct(product.productId)}
                  title="Remove item"
                >
                  <svg className="remove-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-checkout">
          <div className="checkout-summary">
            <div className="summary-row">
              <span className="summary-label">Items:</span>
              <span className="summary-value">{getTotalItems()}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Subtotal:</span>
              <span className="summary-value">${calculateTotal().toFixed(2)}</span>
            </div>
            <div className="summary-row total-row">
              <span className="summary-label">Total:</span>
              <span className="summary-value">${calculateTotal().toFixed(2)}</span>
            </div>
          </div>

          <div className="checkout-form">
            <div className="address-section">
              <label htmlFor="delivery-address" className="address-label">
                📍 Delivery Address
              </label>
              <textarea
                id="delivery-address"
                className="address-input"
                placeholder="Enter your complete delivery address..."
                value={props.address}
                onChange={(e) => props.updateAddress(e.target.value)}
                rows="3"
              />
            </div>

            <button 
              className="checkout-btn"
              onClick={buyProducts}
              disabled={!props.address || props.address.trim() === ''}
            >
              <svg className="checkout-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m6 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
              Place Order - ${calculateTotal().toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
