import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import {
  applyTempUpdates,
  removeFromCart,
  updateTempQuantity,
} from "../features/ShopCart/cartSlice";

const Cart = () => {
  const {
    items: cartItems,
    tempItems,
    totalPrice,
  } = useSelector((state) => state.cart);
  useSelector((state) => state.cart);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  /// remove Items
  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };

  /// Update Value
  const handleUpdateQuantity = (id, quantity) => {
    dispatch(updateTempQuantity({ id, quantity }));
  };

  ///
  const handleApplyUpdates = (id) => {
    dispatch(applyTempUpdates(id));
  };
  return (
    <>
    <Navbar/>
    <div className="wrapper">
      <div className="cart-page-container">
        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <h3>Your Cart is Empty</h3>
            <button onClick={() => navigate("/")}>Back to Home</button>
          </div>
        ) : (
          <div className="cart-container">
            <h2>Your Cart</h2>
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="cart-item-details">
                  <h3>{item.title}</h3>
                  <p>Price : $ {item.price.toFixed(2)}</p>
                  <div>
                    <input
                      type="number"
                      min="1"
                      value={
                        tempItems.find((tempItem) => tempItem.id === item.id)
                          ?.quantity || item.quantity
                      }
                      onChange={(e) =>
                        handleUpdateQuantity(item.id, parseInt(e.target.value))
                      }
                    />
                    <button onClick={() => handleApplyUpdates(item.id)}>
                      Update
                    </button>
                    <button onClick={() => handleRemoveItem(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <div className="cart-total">
              <p>Total : $ {totalPrice.toFixed(2)}</p>
            </div>
            <button className="back-button" onClick={() => navigate("/")}>
              {" "}
              Back to Shopping page
            </button>
          </div>
        )}
      </div>
    </div>
    </>
  );
};

export default Cart;
