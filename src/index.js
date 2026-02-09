import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from './context/CartContext'; // 👈 DODAJ
import { FavouritesProvider } from "./context/FavouritesContext";
import { AuthProvider } from "./context/AuthContext";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider>
        <FavouritesProvider>
          <AuthProvider>
            <App />
          </AuthProvider>
        </FavouritesProvider>
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
);
