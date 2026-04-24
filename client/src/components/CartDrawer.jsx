import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function CartDrawer({ open, onClose }) {
  const { cart, removeItem, updateQuantity, totalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleCheckout = () => {
    onClose();
    navigate(user ? '/checkout' : '/login');
  };

  return (
    <>
      <div onClick={onClose} className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} />
      <aside className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-[#0f0f0f] border-l border-white/5 flex flex-col transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
          <h2 className="text-lg font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>Your Cart</h2>
          <button onClick={onClose} className="p-2 text-white/40 hover:text-white transition-colors"><X size={20} /></button>
        </div>
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-white/30">
            <ShoppingBag size={48} strokeWidth={1} />
            <p className="text-sm">Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cart.map((item) => (
                <div key={item._id} className="flex gap-4 bg-[#161616] rounded-xl p-3">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white/90 truncate" style={{ fontFamily: 'Syne, sans-serif' }}>{item.name}</p>
                    <p className="text-[#e8c547] font-bold text-sm mt-0.5">${(item.price * item.quantity).toFixed(2)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))} className="w-6 h-6 rounded-md bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"><Minus size={12} /></button>
                      <span className="text-sm w-5 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="w-6 h-6 rounded-md bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"><Plus size={12} /></button>
                      <button onClick={() => removeItem(item._id)} className="ml-auto text-white/20 hover:text-red-400 transition-colors"><Trash2 size={15} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 py-5 border-t border-white/5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-white/50 text-sm">Total</span>
                <span className="text-xl font-bold text-[#e8c547]" style={{ fontFamily: 'Syne, sans-serif' }}>${totalPrice.toFixed(2)}</span>
              </div>
              <button onClick={handleCheckout} className="w-full bg-[#e8c547] text-black font-bold py-3.5 rounded-xl hover:bg-[#f0d060] active:scale-[0.98] transition-all" style={{ fontFamily: 'Syne, sans-serif' }}>
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
