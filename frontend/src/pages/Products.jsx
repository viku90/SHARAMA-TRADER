import React from 'react'
import { useSelector } from "react-redux";
import { Link } from 'react-router-dom';

const Products = () => {

  const products = useSelector((state) => state.productReducer.products)

  const renderproduct = products.map((product, index) => {
    return (
      <div
        key={product.id}
        className="group relative bg-[#141414] border border-[#2a2a2a] rounded-2xl overflow-hidden shadow-lg hover:shadow-emerald-500/10 hover:-translate-y-2 transition-all duration-500 ease-out"
        style={{
          animation: `darkReveal 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.1}s both`
        }}
      >
        {/* Top glow line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative bg-[#0f0f0f] p-8 flex items-center justify-center h-72 overflow-hidden">
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }} />

          <img
            src={product.image}
            alt=""
            className="h-56 object-contain group-hover:scale-110 transition-transform duration-700 ease-out relative z-10"
          />
          
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
          
          {/* Quick add button */}
          <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 z-20">
            <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-semibold py-3 rounded-xl shadow-lg shadow-emerald-500/20 transition-colors duration-300 flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Quick Add
            </button>
          </div>
        </div>

        <div className="relative p-6 bg-[#141414]">
          <div className="flex items-center justify-between mb-3">
            <span className="bg-[#1a1a1a] border border-[#2a2a2a] text-emerald-400 text-[10px] font-bold px-3 py-1.5 rounded-md uppercase tracking-[0.15em]">
              {product.category}
            </span>
            
            <div className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-xs text-[#666]">4.8</span>
            </div>
          </div>

          <h1 className="text-base font-semibold text-white leading-snug line-clamp-2 group-hover:text-emerald-300 transition-colors duration-300">
            {product.title}
          </h1>

          <p className="text-[#666] text-sm mt-2 leading-relaxed line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-end justify-between mt-5 pt-5 border-t border-[#2a2a2a]">
            <div>
              <span className="text-[10px] text-[#555] uppercase tracking-widest">Price</span>
              <h2 className="text-2xl font-bold text-white">
                ₹{product.price}
              </h2>
            </div>

            <Link
              to={`/products/${product.id}`}
              className="group/link flex items-center gap-2 text-[#888] hover:text-emerald-400 font-medium text-sm transition-colors duration-300"
            >
              <span className="border-b border-transparent group-hover/link:border-emerald-400 transition-colors duration-300">
                View Details
              </span>
              <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    )
  })

  return products.length > 0 ? (
    <div className="min-h-screen bg-[#0a0a0a] relative">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-emerald-900/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-emerald-800/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-16 lg:px-12 lg:py-20">
        <div className="mb-16 lg:mb-20">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-emerald-500/50" />
            <span className="text-emerald-500 text-xs font-bold uppercase tracking-[0.3em]">Collection</span>
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-light text-white tracking-tight leading-[1.1]">
            Curated <span className="font-serif italic text-emerald-400">Products</span>
          </h1>
          
          <p className="text-[#666] mt-4 text-lg max-w-lg leading-relaxed">
            Handpicked essentials for the modern lifestyle. Quality meets sophistication.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {renderproduct}
        </div>

        <div className="mt-20 flex items-center justify-center gap-4">
          <div className="h-px w-24 bg-[#2a2a2a]" />
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <div className="h-px w-24 bg-[#2a2a2a]" />
        </div>
      </div>

      <style>{`
        @keyframes darkReveal {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  ) : (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-8">
      <div className="relative">
        <div className="w-16 h-16 border-2 border-[#2a2a2a] rounded-full" />
        <div className="absolute inset-0 w-16 h-16 border-2 border-t-emerald-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
      </div>
      <div className="text-center">
        <h2 className="text-xl font-light text-white tracking-wide">Loading</h2>
        <p className="text-[#555] text-sm mt-1">Please wait a moment</p>
      </div>
    </div>
  )
}

export default Products