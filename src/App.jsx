import { ThemeProvider } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import ProductCard from "./components/ProductCard";
import React from "react";
import {useState} from "react";


function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="container mx-auto px-4 py-8">
          <header className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Product Showcase
            </h1>
            <ThemeToggle />
          </header>

          <main className="flex justify-center">
            <ProductCard />
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
