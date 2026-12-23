import React from 'react';
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import {
  incrementQuantity,
  decrementQuantity,
  removeItem
} from './CartSlice';

const CartItem = ({ onContinueShopping }) => {

  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // Convert price into a number
  const getPrice = (cost) => {
    return Number(String(cost).replace(/[$,]/g, '')) || 0;
  };

  // Calculate subtotal for one plant
  const calculateTotalCost = (item) => {
    return getPrice(item.cost) * item.quantity;
  };

  // Calculate total amount for all plants
  const calculateTotalAmount = () => {
    return cart.reduce((total, item) => {
      return total + calculateTotalCost(item);
    }, 0);
  };

  // Increase quantity
  const handleIncrement = (item) => {
    dispatch(incrementQuantity(item.name));
  };

  // Decrease quantity
  const handleDecrement = (item) => {
    dispatch(decrementQuantity(item.name));
  };

  // Remove plant completely
  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  // Return to shopping page
  const handleContinueShopping = (e) => {
    e.preventDefault();

    if (onContinueShopping) {
      onContinueShopping();
    }
  };

  return (
    <div className="cart-container">

      <h2 style={{ color: 'black' }}>
        Total Cart Amount: ${calculateTotalAmount().toFixed(2)}
      </h2>

      <div>
        {cart.map((item) => (
          <div className="cart-item" key={item.name}>

            <img
              className="cart-item-image"
              src={item.image}
              alt={item.name}
            />

            <div className="cart-item-details">

              <div className="cart-item-name">
                {item.name}
              </div>

              <div className="cart-item-cost">
                {item.cost}
              </div>

              <div className="cart-item-quantity">

                <button
                  type="button"
                  className="cart-item-button cart-item-button-dec"
                  onClick={() => handleDecrement(item)}
                >
                  -
                </button>

                <span className="cart-item-quantity-value">
                  {item.quantity}
                </span>

                <button
                  type="button"
                  className="cart-item-button cart-item-button-inc"
                  onClick={() => handleIncrement(item)}
                >
                  +
                </button>

              </div>

              <div className="cart-item-total">
                Total: ${calculateTotalCost(item).toFixed(2)}
              </div>

              <button
                type="button"
                className="cart-item-delete"
                onClick={() => handleRemove(item)}
              >
                Delete
              </button>

            </div>
          </div>
        ))}
      </div>

      <div className="continue_shopping_btn">

        <button
          type="button"
          className="get-started-button"
          onClick={handleContinueShopping}
        >
          Continue Shopping
        </button>

        <br />

        <button
          type="button"
          className="get-started-button1"
          onClick={() => alert('Checkout coming soon!')}
        >
          Checkout
        </button>

      </div>

    </div>
  );
};

export default CartItem;
