import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import HeroHeader from "./HeroHeader";
import logo from "../assets/logo.png";

// Unique, high-quality tech & lifestyle products curated for a modern look
const products = [
  {
    id: 1,
    name: "AeroSound Max",
    tagline: "Hybrid ANC Headphones",
    price: 1999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    category: "Audio",
  },
  {
    id: 2,
    name: "Chronos Watch v2",
    tagline: "Always-on AMOLED Display",
    price: 2999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
    category: "Wearables",
  },
  {
    id: 3,
    name: "AuraBlast Mini",
    tagline: "360° Omnidirectional Speaker",
    price: 1499,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=600&auto=format&fit=crop&q=80",
    category: "Audio",
  },
  {
    id: 4,
    name: "Viper M-1",
    tagline: "Ultra-Lightweight Wireless Mouse",
    price: 999,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&auto=format&fit=crop&q=80",
    category: "Gaming",
  },
];

const Products = () => {
  const { addToCart, cart } = useCart();
  const navigate = useNavigate();

  // Total quantity of items currently sitting in the cart
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 font-sans antialiased">
      {/* Premium Sticky Navbar */}
      <nav className="bg-blue-800 backdrop-blur-md  sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          {/* Logo Brand */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate("/")}>
            <img src={logo} alt="RazorPay Store" className="h-10 w-10" />
          </div>

          {/* Interactive Modern Cart Trigger */}
          <button
            onClick={() => navigate("/cart")}
            className="group relative flex items-center space-x-2 bg-slate-900 hover:bg-indigo-600 text-white px-5 py-2.5 rounded-full font-medium transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-indigo-100 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 transition-transform group-hover:-translate-y-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>


            {cartItemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-indigo-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce shadow-md border border-white">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Hero / Header Showcase */}
      <HeroHeader />

      {/* Main Grid Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">Our Collection</p>
            <h3 className="text-3xl font-extrabold text-slate-900">Featured Releases</h3>
          </div>

        </div>

        {/* Dynamic Card Architecture */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Product Media Box */}
              <div className="relative overflow-hidden md:aspect-square bg-slate-50">
                <div className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-slate-600 tracking-wider uppercase border border-slate-100">
                  {product.category}
                </div>
                <Link to={`/product/${product.id}`} onClick={() => window.scrollTo(0, 0)}>
                
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>
              </div>

              {/* Product Metadata & Action Info */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h4 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                    {product.name}
                  </h4>
                  <p className="text-xs text-slate-400 font-medium mt-0.5 line-clamp-1">
                    {product.tagline}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Price</span>
                    <span className="text-2xl font-black text-slate-900">₹{product.price}</span>
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    className="h-11 w-11 rounded-xl bg-slate-50 text-slate-800 hover:bg-indigo-600 hover:text-white flex items-center justify-center transition-all duration-300 border border-slate-100 hover:border-indigo-600 cursor-pointer shadow-sm hover:shadow-md active:scale-95"
                    title="Add to Cart"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Products;