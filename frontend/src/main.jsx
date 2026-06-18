import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
export const SERVER_URL = import.meta.env.VITE_SERVER_URL;
import { CartProvider } from "./context/CartContext";

console.log("SERVER_URL:", SERVER_URL);createRoot(document.getElementById('root')).render(
  
    <CartProvider>
      <App />
    </CartProvider>
  
)
