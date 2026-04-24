import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, ArrowLeft, Star, Package } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    axios.get(`/api/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => navigate('/'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-2 border-[#e8c547] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!product) return null;

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white/40 hover:text-white text-sm mb-8 transition-colors">
        <ArrowLeft size={16} /> Back
      </button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="rounded-2xl overflow-hidden bg-[#111] aspect-square">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-white/30 uppercase tracking-widest mb-2">{product.category}</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className={i < Math.round(product.rating) ? 'text-[#e8c547] fill-[#e8c547]' : 'text-white/20'} />
              ))}
            </div>
            <span className="text-sm text-white/30">{product.numReviews} reviews</span>
          </div>
          <p className="text-white/50 text-sm leading-relaxed mb-6">{product.description}</p>
          <div className="flex items-center gap-2 text-sm text-white/30 mb-6">
            <Package size={14} />
            <span>{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</span>
          </div>
          <div className="mt-auto">
            <p className="text-4xl font-extrabold text-[#e8c547] mb-5" style={{ fontFamily: 'Syne, sans-serif' }}>${product.price.toFixed(2)}</p>
            <button onClick={handleAdd} disabled={product.stock === 0} className={`w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-base transition-all active:scale-[0.98] ${added ? 'bg-green-500 text-white' : product.stock === 0 ? 'bg-white/5 text-white/20 cursor-not-allowed' : 'bg-[#e8c547] text-black hover:bg-[#f0d060]'}`} style={{ fontFamily: 'Syne, sans-serif' }}>
              <ShoppingCart size={18} />
              {added ? 'Added to Cart!' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
