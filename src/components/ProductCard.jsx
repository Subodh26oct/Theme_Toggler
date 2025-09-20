import React from "react";
import { useTheme } from "../context/ThemeContext";

const ProductCard = () => {
  return (
    <div className="bg-gray-800 dark:bg-gray-700 rounded-xl p-6 w-80 shadow-lg">
      <div className="mb-4">
        <img
          src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=300&fit=crop"
          alt="Apple Watch"
          className="w-full h-48 object-cover rounded-lg"
        />
      </div>

      <h3 className="text-white text-lg font-semibold mb-3">
        Apple Watch Series 7 GPS, Aluminium Case, Starlight Sport
      </h3>

      <div className="flex items-center mb-4">
        <div className="flex text-yellow-400">
          <span>★</span>
          <span>★</span>
          <span>★</span>
          <span>★</span>
          <span className="text-gray-400">★</span>
        </div>
        <span className="ml-2 bg-blue-600 text-white px-2 py-1 rounded text-sm">
          4.0
        </span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-white text-2xl font-bold">$599</span>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
