import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'
import { useForm } from "react-hook-form";
import { asynccreateproduct, asyncdeleteproduct, asyncupdateproduct } from '../../store/actions/productAction';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const updateproduct = () => {
  const {id} = useParams();
  const products = useSelector(
    (state) => state.productReducer.products
  );

  const users = useSelector(
    (state) => state.userReducer.users
  );
  
  const item = products?.find((item) => item.id == id)

  const navigate = useNavigate();
  const { register, reset, handleSubmit } = useForm({
    defaultValues:{ 
      image:item?.image,
      title:item?.title,
      price:item?.price,
      description:item?.description,
      category:item?.category
    },
  });
  
  const dispatch = useDispatch();
  
  const createproductHandler = (product) => {
    product.id = item.id
    dispatch(asyncupdateproduct(product));
    reset();
  }

  const deletehandler = () =>{
    dispatch(asyncdeleteproduct(id));
    navigate("/products")
  }

  return item ? (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden px-6 py-10">
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-emerald-900/20 rounded-full blur-[150px] animate-pulse-slow" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-teal-900/15 rounded-full blur-[120px] animate-pulse-slow-delayed" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-start relative z-10">
        {/* PRODUCT PREVIEW */}
        <div 
          className="group relative bg-[#111118]/80 backdrop-blur-xl border border-white/[0.06] rounded-[2rem] p-6 shadow-2xl hover:shadow-emerald-500/10 transition-all duration-700"
          style={{ animation: 'slideInLeft 0.8s cubic-bezier(0.22, 1, 0.36, 1) both' }}
        >
          {/* Glow border on hover */}
          <div className="absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
            <div className="absolute inset-[-1px] rounded-[2rem] bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-emerald-500/20" />
          </div>

          <div className="relative bg-white rounded-3xl overflow-hidden p-8 group/image">
            {/* Image shimmer overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover/image:translate-x-[100%] transition-transform duration-1000 z-10" />
            
            <img
              src={item.image}
              alt=""
              className="w-full h-[420px] object-contain transition-all duration-700 group-hover/image:scale-110 group-hover/image:rotate-1"
            />
            
            {/* Floating particles */}
            <div className="absolute top-4 left-4 w-2 h-2 bg-emerald-400/30 rounded-full animate-float" />
            <div className="absolute bottom-8 right-8 w-3 h-3 bg-teal-400/20 rounded-full animate-float-delayed" />
          </div>

          <div className="mt-8 space-y-5 relative">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-sm font-semibold backdrop-blur-sm">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                {item.category}
              </span>
              
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight group-hover:text-emerald-100 transition-colors duration-500">
              {item.title}
            </h1>

            <div className="flex items-baseline gap-2">
              <span className="text-sm text-[#666] font-medium">Price</span>
              <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                ₹{item.price}
              </h2>
            </div>

            <p className="text-[#888] text-lg leading-relaxed border-l-2 border-emerald-500/30 pl-4">
              {item.description}
            </p>

            {/* Decorative line */}
            <div className="flex items-center gap-3 pt-4">
              <div className="h-px flex-1 bg-gradient-to-r from-emerald-500/30 to-transparent" />
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
              <div className="h-px flex-1 bg-gradient-to-l from-emerald-500/30 to-transparent" />
            </div>
          </div>
        </div>

        {/* UPDATE FORM */}
        {users?.isAdmin && (
          <div 
            className="relative"
            style={{ animation: 'slideInRight 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both' }}
          >
            {/* Animated glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600/20 via-teal-600/20 to-emerald-600/20 rounded-[2.5rem] blur-xl opacity-60 animate-pulse-slow" />

            <form
              onSubmit={handleSubmit(createproductHandler)}
              className="relative bg-[#111118]/90 backdrop-blur-2xl border border-white/[0.08] rounded-[2rem] p-8 md:p-10 shadow-2xl space-y-6 overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
              
              {/* Corner decorations */}
              <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden rounded-tr-[2rem]">
                <div className="absolute top-[-20px] right-[-20px] w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl" />
              </div>

              <div className="text-center space-y-3 relative">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl shadow-lg shadow-emerald-500/20 mb-2 animate-icon-bounce">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>

                <h1 className="text-4xl font-black text-white">
                  Update <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Product</span>
                </h1>

                <p className="text-[#666] text-sm">
                  Refine your product details with precision
                </p>
              </div>

              {/* Form fields with staggered animations */}
              {[
                { label: 'Product Image', name: 'image', type: 'url', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', placeholder: 'Enter image URL' },
                { label: 'Product Title', name: 'title', type: 'text', icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z', placeholder: 'Enter title' },
                { label: 'Product Price', name: 'price', type: 'number', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', placeholder: 'Enter price' },
                { label: 'Product Category', name: 'category', type: 'text', icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z', placeholder: 'Enter category' }
              ].map((field, index) => (
                <div 
                  key={field.name}
                  className="group space-y-2"
                  style={{ animation: `inputReveal 0.5s ease ${0.3 + index * 0.1}s both` }}
                >
                  <label className="text-[11px] font-bold text-[#888] uppercase tracking-[0.2em] flex items-center gap-2">
                    <span className="w-1 h-1 bg-emerald-500/50 rounded-full" />
                    {field.label}
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555] group-focus-within:text-emerald-400 transition-colors duration-300">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={field.icon} />
                      </svg>
                    </div>
                    <input
                      {...register(field.name)}
                      type={field.type}
                      placeholder={field.placeholder}
                      className="w-full bg-[#0a0a12] text-white border border-[#2a2a35] rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300 placeholder:text-[#444] hover:border-[#3a3a45]"
                    />
                  </div>
                </div>
              ))}

              {/* Description textarea */}
              <div 
                className="group space-y-2"
                style={{ animation: 'inputReveal 0.5s ease 0.7s both' }}
              >
                <label className="text-[11px] font-bold text-[#888] uppercase tracking-[0.2em] flex items-center gap-2">
                  <span className="w-1 h-1 bg-emerald-500/50 rounded-full" />
                  Product Description
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-4 text-[#555] group-focus-within:text-emerald-400 transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h7" />
                    </svg>
                  </div>
                  <textarea
                    {...register("description")}
                    placeholder="Enter description"
                    rows="5"
                    className="w-full bg-[#0a0a12] text-white border border-[#2a2a35] rounded-2xl pl-12 pr-4 py-4 outline-none resize-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300 placeholder:text-[#444] hover:border-[#3a3a45]"
                  />
                </div>
              </div>

              {/* Update button */}
              <div style={{ animation: 'inputReveal 0.5s ease 0.8s both' }}>
                <button
                  type="submit"
                  className="group/btn relative w-full overflow-hidden bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:via-teal-500 hover:to-emerald-500 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all duration-500 active:scale-[0.98]"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <span>Update Product</span>
                    <svg className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                </button>
              </div>

              {/* Delete button */}
              <div style={{ animation: 'inputReveal 0.5s ease 0.9s both' }}>
                <button 
                  onClick={deletehandler}
                  type="button"
                  className="group/del w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-red-500/20 text-red-400 hover:bg-red-500/10 hover:border-red-500/40 transition-all duration-300"
                >
                  <svg className="w-4 h-4 group-hover/del:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  <span className="font-medium text-sm">Delete Product</span>
                </button>
              </div>

              {/* Bottom decoration */}
              <div className="flex items-center justify-center gap-3 pt-2">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#2a2a35]" />
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/30" />
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#2a2a35]" />
              </div>
            </form>
          </div>
        )}
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes slideInLeft {
          0% { opacity: 0; transform: translateX(-40px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          0% { opacity: 0; transform: translateX(40px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes inputReveal {
          0% { opacity: 0; transform: translateY(15px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes iconBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(-15px) translateX(5px); }
          66% { transform: translateY(8px) translateX(-3px); }
        }
        @keyframes floatDelayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(12px) translateX(-8px); }
          66% { transform: translateY(-10px) translateX(4px); }
        }
        @keyframes pulseSlow {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.02); }
        }
        @keyframes pulseSlowDelayed {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }
        .animate-pulse-slow { animation: pulseSlow 6s ease-in-out infinite; }
        .animate-pulse-slow-delayed { animation: pulseSlowDelayed 8s ease-in-out infinite; }
        .animate-icon-bounce { animation: iconBounce 3s ease-in-out infinite; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: floatDelayed 8s ease-in-out infinite; }
      `}</style>
    </div>
  ) : (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0f] gap-6">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 border-2 border-[#2a2a35] rounded-full" />
        <div className="absolute inset-0 border-2 border-t-emerald-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
        <div className="absolute inset-2 border-2 border-t-teal-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin-reverse" />
      </div>
      <div className="text-center">
        <h2 className="text-2xl font-light text-white tracking-wide">Loading</h2>
        <p className="text-[#555] text-sm mt-1">Fetching product details...</p>
      </div>
    </div>
  )
}

export default updateproduct