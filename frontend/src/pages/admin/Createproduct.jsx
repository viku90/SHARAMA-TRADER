import React from 'react'
import { useForm } from "react-hook-form";
import { nanoid } from 'nanoid';
import { asynccreateproduct } from '../../store/actions/productAction';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Createproduct = () => {
  const navigate = useNavigate();
  const { register, reset, handleSubmit } = useForm();
  const dispatch = useDispatch();
  
  const createproductHandler = (product) => {
    product.id = nanoid();
    dispatch(asynccreateproduct(product));
    navigate("/products")
    reset();
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden flex items-center justify-center px-4">
      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-fuchsia-600/10 rounded-full blur-[100px] animate-pulse-slow-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[150px]" />
      </div>

      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float-particle"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${6 + i * 2}s`
            }}
          />
        ))}
      </div>

      <div 
        className="relative z-10 w-full max-w-lg"
        style={{ animation: 'formReveal 0.8s cubic-bezier(0.22, 1, 0.36, 1) both' }}
      >
        {/* Card glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 rounded-[2rem] blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
        
        <form
          onSubmit={handleSubmit(createproductHandler)}
          className="relative w-full bg-[#111118]/80 backdrop-blur-2xl p-10 rounded-[1.5rem] shadow-2xl shadow-black/50 border border-white/[0.08] space-y-6 overflow-hidden"
        >
          {/* Top shimmer line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-20 h-20 overflow-hidden rounded-tl-[1.5rem]">
            <div className="absolute top-[-30px] left-[-30px] w-16 h-16 bg-violet-500/10 rounded-full blur-xl" />
          </div>
          <div className="absolute bottom-0 right-0 w-20 h-20 overflow-hidden rounded-br-[1.5rem]">
            <div className="absolute bottom-[-30px] right-[-30px] w-16 h-16 bg-fuchsia-500/10 rounded-full blur-xl" />
          </div>

          {/* Header */}
          <div className="text-center mb-8 relative">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-2xl shadow-lg shadow-violet-500/25 mb-4 animate-icon-float">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Product</span>
            </h1>
            <p className="text-[#666] text-sm mt-2">Fill in the details to add a new item</p>
          </div>

          {/* Input fields with animations */}
          <div className="space-y-5">
            <div className="group relative" style={{ animation: 'inputSlide 0.5s ease 0.1s both' }}>
              <label className="block text-[11px] font-semibold text-[#888] uppercase tracking-[0.15em] mb-2 ml-1">
                Image URL
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555] group-focus-within:text-violet-400 transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <input
                  {...register("image")}
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  className="w-full bg-[#0a0a12] text-white border border-[#2a2a35] rounded-xl pl-12 pr-4 py-3.5 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 transition-all duration-300 placeholder:text-[#444]"
                />
              </div>
            </div>

            <div className="group relative" style={{ animation: 'inputSlide 0.5s ease 0.2s both' }}>
              <label className="block text-[11px] font-semibold text-[#888] uppercase tracking-[0.15em] mb-2 ml-1">
                Title
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555] group-focus-within:text-violet-400 transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <input
                  {...register("title")}
                  type="text"
                  placeholder="Product name"
                  className="w-full bg-[#0a0a12] text-white border border-[#2a2a35] rounded-xl pl-12 pr-4 py-3.5 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 transition-all duration-300 placeholder:text-[#444]"
                />
              </div>
            </div>

            <div className="group relative" style={{ animation: 'inputSlide 0.5s ease 0.3s both' }}>
              <label className="block text-[11px] font-semibold text-[#888] uppercase tracking-[0.15em] mb-2 ml-1">
                Price
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555] group-focus-within:text-violet-400 transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <input
                  {...register("price")}
                  type="number"
                  placeholder="0.00"
                  className="w-full bg-[#0a0a12] text-white border border-[#2a2a35] rounded-xl pl-12 pr-4 py-3.5 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 transition-all duration-300 placeholder:text-[#444]"
                />
              </div>
            </div>

            <div className="group relative" style={{ animation: 'inputSlide 0.5s ease 0.4s both' }}>
              <label className="block text-[11px] font-semibold text-[#888] uppercase tracking-[0.15em] mb-2 ml-1">
                Description
              </label>
              <div className="relative">
                <div className="absolute left-4 top-4 text-[#555] group-focus-within:text-violet-400 transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h7" />
                  </svg>
                </div>
                <textarea
                  {...register("description")}
                  placeholder="Describe your product..."
                  rows="4"
                  className="w-full bg-[#0a0a12] text-white border border-[#2a2a35] rounded-xl pl-12 pr-4 py-3.5 outline-none resize-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 transition-all duration-300 placeholder:text-[#444]"
                />
              </div>
            </div>

            <div className="group relative" style={{ animation: 'inputSlide 0.5s ease 0.5s both' }}>
              <label className="block text-[11px] font-semibold text-[#888] uppercase tracking-[0.15em] mb-2 ml-1">
                Category
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555] group-focus-within:text-violet-400 transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                </div>
                <input
                  {...register("category")}
                  type="text"
                  placeholder="e.g. Electronics, Fashion"
                  className="w-full bg-[#0a0a12] text-white border border-[#2a2a35] rounded-xl pl-12 pr-4 py-3.5 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 transition-all duration-300 placeholder:text-[#444]"
                />
              </div>
            </div>
          </div>

          {/* Submit button */}
          <div className="pt-2" style={{ animation: 'inputSlide 0.5s ease 0.6s both' }}>
            <button
              type="submit"
              className="group relative w-full overflow-hidden bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 hover:from-violet-500 hover:via-fuchsia-500 hover:to-indigo-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all duration-500 active:scale-[0.98]"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <span>Create Product</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </button>
          </div>

          {/* Bottom decorative line */}
          <div className="flex items-center justify-center gap-3 pt-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#2a2a35]" />
            <div className="w-1.5 h-1.5 rounded-full bg-violet-500/50" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#2a2a35]" />
          </div>
        </form>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes formReveal {
          0% { opacity: 0; transform: translateY(30px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes inputSlide {
          0% { opacity: 0; transform: translateX(-20px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes iconFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes floatParticle {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
          33% { transform: translateY(-30px) translateX(10px); opacity: 0.5; }
          66% { transform: translateY(15px) translateX(-5px); opacity: 0.3; }
        }
        @keyframes pulseSlow {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.2; transform: scale(1.05); }
        }
        @keyframes pulseSlowDelayed {
          0%, 100% { opacity: 0.08; transform: scale(1); }
          50% { opacity: 0.15; transform: scale(1.1); }
        }
        .animate-pulse-slow { animation: pulseSlow 6s ease-in-out infinite; }
        .animate-pulse-slow-delayed { animation: pulseSlowDelayed 8s ease-in-out infinite; }
        .animate-icon-float { animation: iconFloat 3s ease-in-out infinite; }
        .animate-float-particle { animation: floatParticle ease-in-out infinite; }
      `}</style>
    </div>
  )
}

export default Createproduct