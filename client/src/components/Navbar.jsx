import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import CartDrawer from './CartDrawer.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <>
      <nav className="sticky top-0 z-40 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="text-xl font-800 tracking-tight text-[#e8c547]" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>SHOPMVP</Link>
            <div className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-sm text-white/60 hover:text-white transition-colors duration-200">Catalog</Link>
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm text-white/40">{user.name}</span>
                  <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors">
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link to="/login" className="text-sm text-white/60 hover:text-white transition-colors">Login</Link>
                  <Link to="/register" className="text-sm bg-[#e8c547] text-black font-semibold px-4 py-1.5 rounded-full hover:bg-[#f0d060] transition-colors">Sign Up</Link>
                </div>
              )}
              <button onClick={() => setCartOpen(true)} className="relative p-2 text-white/70 hover:text-white transition-colors">
                <ShoppingBag size={20} />
                {totalItems > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#e8c547] text-black text-[10px] font-bold rounded-full flex items-center justify-center">{totalItems}</span>}
              </button>
            </div>
            <div className="md:hidden flex items-center gap-3">
              <button onClick={() => setCartOpen(true)} className="relative p-2 text-white/70">
                <ShoppingBag size={20} />
                {totalItems > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#e8c547] text-black text-[10px] font-bold rounded-full flex items-center justify-center">{totalItems}</span>}
              </button>
              <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 text-white/70">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
            </div>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-white/5 bg-[#111] px-4 py-4 flex flex-col gap-3">
            <Link to="/" onClick={() => setMenuOpen(false)} className="text-sm text-white/70">Catalog</Link>
            {user ? (
              <button onClick={handleLogout} className="text-sm text-left text-white/70">Logout</button>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="text-sm text-white/70">Login</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="text-sm text-white/70">Sign Up</Link>
              </>
            )}
          </div>
        )}
      </nav>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
