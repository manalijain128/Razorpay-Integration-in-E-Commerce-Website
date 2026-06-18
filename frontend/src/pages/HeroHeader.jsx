import React from "react";

const HeroHeader = () => {
  return (
    <header className="relative bg-slate-950 text-white overflow-hidden border-b border-slate-900">
      {/* Structural Ambient Glow Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/15 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-emerald-500/10 rounded-full filter blur-[100px] pointer-events-none" />

      {/* Main Core Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-28 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Direct Conversion Hook Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6 max-w-2xl mx-auto lg:mx-0">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-inner">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              ✨ Premium Hardware Catalog
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              Tomorrow's Tech. <br className="hidden sm:inline" />
              Delivered <span className="text-indigo-500">Today.</span>
            </h1>
            
            <p className="text-base sm:text-lg text-slate-400 font-normal leading-relaxed">
              Explore our handpicked ecosystem of elite devices. Secure direct ledger checkouts powered instantly by automated Razorpay API token rails.
            </p>

            {/* Micro-Features Row */}
            <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-y-3 gap-x-6 text-xs font-semibold text-slate-300">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 text-sm">✓</span> Free Express Dispatch
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 text-sm">✓</span> Instant Callback Receipts
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 text-sm">✓</span> Official Warranty Seals
              </div>
            </div>

            {/* Call to Actions */}
        
          </div>

          {/* Right Column: Hero Showcase Media Split Grid */}
          <div className="lg:col-span-5 relative w-full max-w-md mx-auto lg:max-w-none">
            <div className="relative aspect-square rounded-3xl border border-slate-800 bg-slate-900/40 p-4 backdrop-blur-sm overflow-hidden group shadow-2xl">
              <div className="absolute top-6 left-6 z-20 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-bold text-indigo-400 tracking-wider uppercase border border-slate-800">
                Weekly Spotlight
              </div>
              
              <div className="w-full h-full rounded-2xl overflow-hidden relative bg-slate-950">
                <img 
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80" 
                  alt="AeroSound Max Premium Spotlight Display" 
                  className="w-full h-full object-cover opacity-85 transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                {/* Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
              </div>

              {/* Dynamic Overlay Spec Tag Floating Card */}
              <div className="absolute bottom-8 left-8 right-8 z-20 bg-slate-950/90 backdrop-blur-md p-4 rounded-2xl border border-slate-800/80 shadow-xl flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">AeroSound Max</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Hybrid Active Noise Cancelling</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] block uppercase font-bold tracking-wider text-slate-500">Starting at</span>
                  <span className="text-base font-black text-emerald-400">₹1,999</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};

export default HeroHeader;