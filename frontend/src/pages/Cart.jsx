import React, { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import axios from "axios";
import { SERVER_URL } from "../main.jsx";
import { useNavigate } from "react-router-dom";

const Cart = () => {
    const { cart, removeFromCart, getCartTotal,updateQuantity, clearCart } = useCart();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);

    const totalAmount = getCartTotal();

    const handlePayment = async () => {
        if (cart.length === 0 || isProcessing) return;
        setIsProcessing(true);

        try {
            const { data: keyData } = await axios.get(`${SERVER_URL}/api/payment/getkey`);

            const { data: orderData } = await axios.post(`${SERVER_URL}/api/payment/process`, {
                amount: totalAmount,
                items: cart,
            });

            const order = orderData.order;

            const options = {
                key: keyData.key,
                amount: order.amount,
                currency: order.currency,
                name: "RazorPay MegaStore",
                description: "Premium Digital Goods Checkout",
                order_id: order.id,
                handler: async function (response) {
                    try {
                        // Send the response signature parameters to your backend verification route
                        const { data } = await axios.post(`${SERVER_URL}/api/paymentVerification`, response);

                        if (data.success) {
                            const checkedOutItems = [...cart]; // Keep a quick snapshot of items before wiping state
                            clearCart();

                            // Route to success page, carrying full rich details over inside state
                            navigate("/payment-success", {
                                state: {
                                    orderId: data.orderId,
                                    paymentId: data.paymentId,
                                    amount: totalAmount,
                                    items: checkedOutItems
                                }
                            });
                        } else {
                            navigate("/payment-failed");
                        }
                    } catch (err) {
                        console.error("Verification step failed", err);
                        navigate("/payment-failed");
                    }
                },
                prefill: {
                    name: "Alex Mercer",
                    email: "alex.mercer@uxdesign.com",
                    contact: "9876543210",
                },
                theme: { color: "#4f46e5" }, // Match custom Indigo Brand token identity
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (error) {
            console.error("Payment initialization failed", error);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-200 text-slate-800 font-sans antialiased pb-24">
            {/* Mini Breadcrumb Header Navigation */}
            <header className="bg-white border-b border-slate-100 py-6 mb-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <button
                        onClick={() => navigate("/")}
                        className="group flex items-center space-x-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 transition"
                    >
                        <span className="inline-block transition-transform group-hover:-translate-x-1">←</span>
                        <span>Back to Collection</span>
                    </button>
                    
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-8">Review Your Cart</h2>

                {cart.length === 0 ? (
                    <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center max-w-xl mx-auto shadow-sm">
                        <div className="text-5xl mb-4">🛒</div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Your cart is currently empty</h3>
                        <p className="text-slate-400 text-sm mb-6">Looks like you haven't added any premium releases to your bag yet.</p>
                        <button
                            onClick={() => navigate("/")}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium shadow-md shadow-indigo-100 transition active:scale-98 cursor-pointer"
                        >
                            Start Exploring Products
                        </button>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-10 items-start">
                        {/* Left Hand: Items Stack Column List */}
                        <div className="lg:col-span-2 space-y-4">
                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-2xl border border-slate-100 p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:shadow-md transition duration-300"
                                >
                                    <div className="flex items-center gap-5">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-20 h-20 object-cover rounded-xl bg-slate-50 border border-slate-100 flex-shrink-0"
                                        />
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-base mb-0.5">{item.name}</h4>
                                            <p className="text-xs text-slate-400 font-medium mb-2">{item.tagline || "Premium Selection"}</p>
                                           <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50/50 p-0.5 w-fit">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="h-7 w-7 rounded-lg bg-white flex items-center justify-center font-bold border border-slate-100 shadow-sm text-slate-500 hover:text-indigo-600 active:scale-95 cursor-pointer transition-all"
                          title="Decrease Quantity"
                        >
                          -
                        </button>
                        <span className="w-9 text-center text-xs font-bold text-slate-800">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="h-7 w-7 rounded-lg bg-white flex items-center justify-center font-bold border border-slate-100 shadow-sm text-slate-500 hover:text-indigo-600 active:scale-95 cursor-pointer transition-all"
                          title="Increase Quantity"
                        >
                          +
                        </button>
                      </div>
                                        </div>
                                    </div>

                                    <div className="flex  justify-between items-end gap-1 border-t sm:border-0 pt-3 sm:pt-0 border-slate-50">
                                        <span className="text-lg font-black text-slate-900">₹{item.price * item.quantity}</span>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-xs font-bold tracking-wide text-red-500 hover:text-red-600 transition p-1 rounded-lg hover:bg-red-50/50 cursor-pointer"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-6 w-6"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Right Hand: Interactive Billing Cards Widget */}
                        <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm sticky top-28">
                            <h3 className="text-lg font-bold text-slate-900 mb-4">Summary</h3>

                            <div className="space-y-3 pb-4 border-b border-slate-100">
                                <div className="flex justify-between text-sm text-slate-500">
                                    <span>Subtotal</span>
                                    <span className="font-semibold text-slate-800">₹{totalAmount}</span>
                                </div>
                                <div className="flex justify-between text-sm text-slate-500">
                                    <span>Shipping</span>
                                    <span className="text-emerald-600 font-bold tracking-wide uppercase text-[11px] bg-emerald-50 px-2 py-0.5 rounded">FREE</span>
                                </div>
                            </div>

                            <div className="pt-4 mb-6 flex justify-between items-baseline">
                                <span className="text-base font-bold text-slate-900">Total Due</span>
                                <span className="text-3xl font-black text-slate-900 tracking-tight">₹{totalAmount}</span>
                            </div>

                            <button
                                onClick={handlePayment}
                                disabled={isProcessing}
                                className="w-full bg-slate-900 hover:bg-indigo-600 text-white py-4 rounded-xl font-bold transition shadow-md shadow-slate-100 cursor-pointer disabled:bg-slate-300 disabled:cursor-not-allowed flex items-center justify-center space-x-2 active:scale-98"
                            >
                                {isProcessing ? (
                                    <span>Verifying Transaction Secured Setup...</span>
                                ) : (
                                    <>
                                        <span> Checkout</span>
                                        <span className="text-xs opacity-60">→</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Cart;