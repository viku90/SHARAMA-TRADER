import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink, useNavigate } from 'react-router-dom'
import { asynclogoutuser } from '../store/actions/userAction';
import logo from '../assets/Gemini_Generated_Image_39uab339uab339ua.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(
    (state) => state.userReducer.users
  );
  
  const Logouthandler = () => {
    dispatch(asynclogoutuser());
    navigate("/")
    setIsMenuOpen(false);
  }

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="w-full bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-100 px-4 md:px-8 py-4 flex items-center justify-between shadow-lg shadow-slate-900/20 sticky top-0 z-50">
      
      {/* Logo / Brand */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center">
          <img 
            src={logo} 
            alt="Sharma Traders" 
            className="w-full h-full object-contain"
          />
        </div>
        <span className="text-lg md:text-xl font-bold bg-gradient-to-r from-amber-200 to-amber-500 bg-clip-text text-transparent tracking-tight">
          SHARMA TRADERS
        </span>
      </div>

      {/* Mobile Menu Button */}
      <button 
        onClick={toggleMenu}
        className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-slate-800/50 transition-all duration-300"
        aria-label="Toggle menu"
      >
        <svg className="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isMenuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Navigation Links - Desktop */}
      <div className="hidden md:flex items-center gap-1">
        <NavLink 
          to="/" 
          onClick={closeMenu}
          className={({ isActive }) => 
            `relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
              isActive 
                ? 'text-white bg-slate-800/50' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
            }`
          }
        >
          <span className="relative z-10 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Home
          </span>
          {({ isActive }) => isActive && (
            <span className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg" />
          )}
        </NavLink>

        <NavLink 
          to="/products" 
          onClick={closeMenu}
          className={({ isActive }) => 
            `relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
              isActive 
                ? 'text-white bg-slate-800/50' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
            }`
          }
        >
          <span className="relative z-10 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            Products
          </span>
        </NavLink>

        {user ? (
          <>
            <NavLink 
              to="/admin/create-product" 
              onClick={closeMenu}
              className={({ isActive }) => 
                `relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                  isActive 
                    ? 'text-white bg-slate-800/50' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
                }`
              }
            >
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Create Product
              </span>
            </NavLink>

            <div className="w-px h-6 bg-slate-700 mx-2" />

            <button 
              onClick={Logouthandler}
              className="flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-red-500 to-rose-600 rounded-lg hover:from-red-600 hover:to-rose-700 transition-all duration-300 shadow-lg shadow-red-500/25 hover:shadow-red-500/40 active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </>
        ) : (
          <NavLink 
            to="/login" 
            onClick={closeMenu}
            className={({ isActive }) => 
              `flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-95 ${
                isActive ? 'ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-900' : ''
              }`
            }
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            Login
          </NavLink>
        )}

        {/* User Avatar (if logged in) */}
        {user && (
          <div className="flex items-center gap-3 pl-4 border-l border-slate-700">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-emerald-500/30">
              {user.name?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>
        )}
      </div>

      {/* Navigation Links - Mobile Dropdown */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-lg shadow-slate-900/20 transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="flex flex-col p-4 gap-2">
          <NavLink 
            to="/" 
            onClick={closeMenu}
            className={({ isActive }) => 
              `relative px-4 py-3 text-sm font-medium transition-all duration-300 rounded-lg group ${
                isActive 
                  ? 'text-white bg-slate-800/50' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
              }`
            }
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Home
            </span>
            {({ isActive }) => isActive && (
              <span className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg" />
            )}
          </NavLink>

          <NavLink 
            to="/products" 
            onClick={closeMenu}
            className={({ isActive }) => 
              `relative px-4 py-3 text-sm font-medium transition-all duration-300 rounded-lg group ${
                isActive 
                  ? 'text-white bg-slate-800/50' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
              }`
            }
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Products
            </span>
          </NavLink>

          {user ? (
            <>
              <NavLink 
                to="/admin/create-product" 
                onClick={closeMenu}
                className={({ isActive }) => 
                  `relative px-4 py-3 text-sm font-medium transition-all duration-300 rounded-lg group ${
                    isActive 
                      ? 'text-white bg-slate-800/50' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/30'
                  }`
                }
              >
                <span className="relative z-10 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Create Product
                </span>
              </NavLink>

              <div className="h-px bg-slate-700 my-1" />

              <button 
                onClick={Logouthandler}
                className="flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-red-500 to-rose-600 rounded-lg hover:from-red-600 hover:to-rose-700 transition-all duration-300 shadow-lg shadow-red-500/25 hover:shadow-red-500/40 active:scale-95"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>

              {/* User Avatar in Mobile Menu */}
              <div className="flex items-center gap-3 px-4 py-2 mt-1">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-emerald-500/30">
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="text-sm text-slate-300">{user.name || 'User'}</span>
              </div>
            </>
          ) : (
            <NavLink 
              to="/login" 
              onClick={closeMenu}
              className={({ isActive }) => 
                `flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-95 ${
                  isActive ? 'ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-900' : ''
                }`
              }
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
              Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar