import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  return (
    <div className="group relative bg-[#111] border border-white/5 rounded-2xl overflow-hidden hover:border-[#e8c547]/30 transition-all duration-300 hover:-translate-y-1">
      <Link to={`/product/${product._id}`} className="block overflow-hidden aspect-square">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <Link to={`/product/${product._id}`}>
            <h3 className="font-semibold text-sm text-white/90 hover:text-[#e8c547] transition-colors line-clamp-2" style={{ fontFamily: 'Syne, sans-serif' }}>
              {product.name}
            </h3>
          </Link>
        </div>
        <span className="inline-block text-[11px] text-white/30 uppercase tracking-wider mb-3">{product.category}</span>
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={12} className={i < Math.round(product.rating) ? 'text-[#e8c547] fill-[#e8c547]' : 'text-white/20'} />
          ))}
          <span className="text-[11px] text-white/30 ml-1">({product.numReviews})</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[#e8c547]" style={{ fontFamily: 'Syne, sans-serif' }}>${product.price.toFixed(2)}</span>
          <button onClick={() => addItem(product)} className="flex items-center gap-1.5 bg-[#e8c547] text-black text-xs font-bold px-3 py-2 rounded-xl hover:bg-[#f0d060] active:scale-95 transition-all">
            <ShoppingCart size={13} /> Add
          </button>
        </div>
      </div>
    </div>
  );
}
