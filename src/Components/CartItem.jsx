import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, removeitem } from "../utils/cartSlice";

export default function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector((store) => store.cart.item);

  const handleClear = () => {
    dispatch(clearCart());
  };

  const handleRemove = (index) => {
    dispatch(removeitem(index)); 
  };

  return (
    <div className="p-6 mt-24">
      <h1 className="text-3xl font-bold mb-4">Your Cart</h1>

      {cartItems.length === 0 && (
        <h2 className="text-xl text-gray-600">Your cart is empty.</h2>
      )}

      {cartItems.length > 0 && (
        <button
          className="bg-red-600 text-white px-4 py-2 mb-4 rounded-lg"
          onClick={handleClear}
        >
          Clear Cart
        </button>
      )}

      <div className="space-y-4">
        {cartItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-4 bg-gray-200 p-4 rounded-xl shadow-md"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 rounded-lg object-cover"
            />

            <div className="flex-1">
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <p className="text-gray-700">
                Rating: ⭐ {item.rating ? item.rating : "N/A"}
              </p>
            </div>

            <button
              className="bg-black text-white px-4 py-2 rounded-lg"
              onClick={() => handleRemove(index)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
