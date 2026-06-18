import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

// Local dummy database matching your main collection
const products = [
  {
    id: 1,
    name: "AeroSound Max",
    tagline: "Hybrid ANC Headphones",
    price: 1999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    category: "Audio",
    description: "Experience pure audio bliss with industry-leading hybrid Active Noise Cancellation. Engineered with high-fidelity custom drivers, these headphones deliver an ultra-wide soundstage, deep bass, and crystal-clear highs for up to 45 hours on a single charge.",
    specs: ["45dB Hybrid Active Noise Cancellation", "Up to 45-Hour Battery Life", "Bluetooth 5.3 with Multipoint Connect", "Hi-Res Audio Certified"],
  },
  {
    id: 2,
    name: "Chronos Watch v2",
    tagline: "Always-on AMOLED Display",
    price: 2999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
    category: "Wearables",
    description: "A premium smartwatch engineered for the modern lifestyle. Featuring an ultra-bright always-on AMOLED sapphire crystal display, advanced metabolic health tracking, and integrated dual-frequency GPS wrapped in an aerospace-grade titanium casing.",
    specs: ["1.43\" Always-on AMOLED Display", "Aerospace Titanium & Sapphire Glass", "Advanced Heart & SpO2 Monitoring", "Up to 14 Days Battery Reserve"],
  },
  {
    id: 3,
    name: "AuraBlast Mini",
    tagline: "360° Omnidirectional Speaker",
    price: 1499,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=600&auto=format&fit=crop&q=80",
    category: "Audio",
    description: "Compact size, monumental performance. The AuraBlast Mini radiates rich acoustic energy evenly in every direction. Outfitted with dual passive radiators for unexpected bass depth and a fully waterproof construction built to survive any environment.",
    specs: ["360° True Omnidirectional Acoustics", "IP67 Dust & Waterproof Casing", "Wireless Stereo Pair Modification", "12-Hour Continuous Playback"],
  },
  {
    id: 4,
    name: "Viper M-1",
    tagline: "Ultra-Lightweight Wireless Mouse",
    price: 999,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&auto=format&fit=crop&q=80",
    category: "Gaming",
    description: "Engineered down to the pixel for elite competitive gaming mechanics. Stripping away unnecessary mass to achieve an ultra-light framework, it features sub-millisecond optical actuation switches and a flawless tracking sensor.",
    specs: ["58g Ultra-Lightweight Blueprint", "26,000 DPI Optical Precision Sensor", "Gen-3 Optical Acceleration Switches", "HyperSpeed Low-Latency Wireless"],
  },
];

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cart } = useCart();
  const [quantity, setQuantity] = useState(1);

  // Find targeted item based on URL parameters
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-center p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-2">Product Not Found</h3>
        <p className="text-slate-500 text-sm mb-6">The page you are looking for doesn't exist or has been moved.</p>
        <button onClick={() => navigate("/")} className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium">
          Return to Store
        </button>
      </div>
    );
  }

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Handle multi-quantity structural item inject updates
  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <div className="min-h-screen bg-slate-200 text-slate-800 font-sans antialiased pb-24">
      {/* Premium Navbar Synchronization */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate("/")}>
            <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md shadow-indigo-200">
              R
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              RazorPay<span className="text-indigo-600">.</span>store
            </span>
          </div>

          <button
            onClick={() => navigate("/cart")}
            className="relative flex items-center space-x-2 bg-slate-900 hover:bg-indigo-600 text-white px-5 py-2.5 rounded-full font-medium transition-all cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            
            {cartItemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-indigo-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border border-white">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Main Container Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {/* Back Link Row */}
        <button onClick={() => navigate("/")} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 mb-8 flex items-center gap-2 transition">
          <span>←</span> Back to Catalog
        </button>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column: Premium Photo Container Box */}
          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm aspect-square">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>

          {/* Right Column: Spec Sheet Data Content */}
          <div className="flex flex-col justify-between h-full">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
                {product.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-4 mb-2">
                {product.name}
              </h1>
              <p className="text-lg font-medium text-slate-400 mb-6">{product.tagline}</p>
              
              <div className="text-3xl font-black text-slate-900 mb-8">₹{product.price}</div>
              
              <hr className="border-slate-100 mb-6" />
              
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">Overview Description</h3>
              <p className="text-slate-600 text-sm leading-relaxed font-light mb-8">{product.description}</p>
              
              {/* Product Specifications Loop List */}
              {product.specs && (
                <div className="mb-8">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">Specifications</h3>
                  <ul className="space-y-2.5">
                    {product.specs.map((spec, index) => (
                      <li key={index} className="flex items-center text-sm text-slate-600">
                        <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full mr-2.5 flex-shrink-0" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Purchase Action Panel Card */}
            <div className="bg-white border border-slate-100 p-12 rounded-2xl shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-500">Select Quantity</span>
                <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50/50 p-1">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-8 w-8 rounded-lg bg-white flex items-center justify-center font-bold border border-slate-100 shadow-sm text-slate-600 active:scale-95 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-sm font-bold text-slate-800">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-8 w-8 rounded-lg bg-white flex items-center justify-center font-bold border border-slate-100 shadow-sm text-slate-600 active:scale-95 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full bg-slate-900 hover:bg-indigo-600 text-white py-4 rounded-xl font-bold transition shadow-sm cursor-pointer text-center block active:scale-98"
              >
                Add to Cart
              </button>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;