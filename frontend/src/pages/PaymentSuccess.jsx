import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const PaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Destructure the properties carried inside the router memory pipeline
  const { orderId, paymentId, amount, items } = location.state || {};

  // Safeguard step if a user forces direct address bar traversal manually
  if (!orderId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="bg-white p-8 rounded-2xl max-w-sm text-center shadow-sm">
          <p className="text-slate-500 font-medium mb-4">No direct active order signature found.</p>
          <button onClick={() => navigate("/")} className="bg-indigo-600 text-white px-4 py-2 rounded-xl">Go Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-200 py-16 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
        {/* Success Header Notification Bar */}
        <div className="bg-emerald-600 px-6 py-10 text-center text-white relative">
          <div className="h-16 w-16 bg-white/10 rounded-full flex items-center justify-center text-3xl mx-auto mb-3 border border-white/20 animate-pulse">
            ✓
          </div>
          <h2 className="text-2xl font-black tracking-tight">Payment Completed Successfully!</h2>
          <p className="text-emerald-100 text-sm mt-1">Thank you for ordering with us.</p>
        </div>

        {/* Detailed Receipt Information Body Block */}
        <div className="p-8">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Transaction Meta-Receipt</h3>
          
          <div className="bg-slate-50 rounded-2xl p-5 space-y-3 border border-slate-100 mb-8 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Razorpay Order ID</span>
              <span className="font-mono font-bold text-slate-800 break-all pl-4 text-right">{orderId}</span>
            </div>
            <div className="flex justify-between items-center border-t border-slate-200/60 pt-3">
              <span className="text-slate-500">Razorpay Payment ID</span>
              <span className="font-mono font-bold text-slate-800 break-all pl-4 text-right">{paymentId}</span>
            </div>
            <div className="flex justify-between items-center border-t border-slate-200/60 pt-3 text-base">
              <span className="font-bold text-slate-900">Total Paid Amount</span>
              <span className="font-black text-emerald-600">₹{amount}</span>
            </div>
          </div>

          {/* Itemized Order Breakdown */}
          {items && items.length > 0 && (
            <div className="mb-8">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Itemized Breakdown</h4>
              <div className="divide-y divide-slate-100 border border-slate-100 rounded-2xl overflow-hidden">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center p-4 bg-white hover:bg-slate-50/50">
                    <div className="flex items-center space-x-3">
                      <img src={item.image} alt={item.name} className="h-10 w-10 object-cover rounded-lg border border-slate-100" />
                      <div>
                        <p className="text-sm font-bold text-slate-800">{item.name}</p>
                        <p className="text-xs text-slate-400">Quantity: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-slate-900">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Trigger Options */}
          <button 
            onClick={() => navigate("/")}
            className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-bold py-4 rounded-xl shadow-lg transition active:scale-98 cursor-pointer text-center block"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;