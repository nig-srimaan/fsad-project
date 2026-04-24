import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import axios from 'axios';
import { useCart } from '../context/CartContext.jsx';
import { Lock, ShoppingBag } from 'lucide-react';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function CheckoutForm({ totalPrice, onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setProcessing(true);
    setError('');
    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    });
    if (stripeError) {
      setError(stripeError.message);
      setProcessing(false);
      return;
    }
    if (paymentIntent?.status === 'succeeded') {
      onSuccess(paymentIntent.id);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <PaymentElement options={{ layout: 'tabs', appearance: { theme: 'night', variables: { colorPrimary: '#e8c547', colorBackground: '#111111', colorText: '#f0ede8', colorDanger: '#f87171', borderRadius: '12px', fontFamily: 'DM Sans, sans-serif' } } }} />
      {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl">{error}</div>}
      <button type="submit" disabled={!stripe || processing} className="w-full bg-[#e8c547] text-black font-bold py-4 rounded-xl hover:bg-[#f0d060] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2" style={{ fontFamily: 'Syne, sans-serif' }}>
        <Lock size={16} />
        {processing ? 'Processing...' : `Pay $${totalPrice.toFixed(2)}`}
      </button>
    </form>
  );
}

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [clientSecret, setClientSecret] = useState('');
  const [step, setStep] = useState('review');
  const [shippingAddress, setShippingAddress] = useState({ line1: '', city: '', state: '', postalCode: '', country: 'US' });

  const initializePayment = async () => {
    try {
      const { data } = await axios.post('/api/payment/create-payment-intent', { items: cart });
      setClientSecret(data.clientSecret);
      setStep('payment');
    } catch (err) {
      console.error(err);
    }
  };

  const handleSuccess = async (paymentIntentId) => {
    try {
      await axios.post('/api/payment/confirm-order', {
        paymentIntentId,
        items: cart.map(({ _id, name, price, quantity }) => ({ product: _id, name, price, quantity })),
        shippingAddress,
      });
      clearCart();
      navigate('/', { state: { orderSuccess: true } });
    } catch (err) {
      console.error(err);
    }
  };

  if (cart.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-white/30">
      <ShoppingBag size={48} strokeWidth={1} />
      <p>Your cart is empty</p>
    </div>
  );

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold tracking-tight mb-8" style={{ fontFamily: 'Syne, sans-serif' }}>Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-6">
          {step === 'review' && (
            <div className="bg-[#111] border border-white/5 rounded-2xl p-6 space-y-4">
              <h2 className="font-bold text-lg" style={{ fontFamily: 'Syne, sans-serif' }}>Shipping Address</h2>
              <div className="grid grid-cols-1 gap-3">
                {[{ name: 'line1', label: 'Address Line', placeholder: '123 Main St' }, { name: 'city', label: 'City', placeholder: 'New York' }, { name: 'state', label: 'State', placeholder: 'NY' }, { name: 'postalCode', label: 'Postal Code', placeholder: '10001' }, { name: 'country', label: 'Country', placeholder: 'US' }].map(({ name, label, placeholder }) => (
                  <div key={name}>
                    <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">{label}</label>
                    <input type="text" value={shippingAddress[name]} onChange={(e) => setShippingAddress({ ...shippingAddress, [name]: e.target.value })} placeholder={placeholder} className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#e8c547]/50 transition-colors" />
                  </div>
                ))}
              </div>
              <button onClick={initializePayment} className="w-full bg-[#e8c547] text-black font-bold py-3.5 rounded-xl hover:bg-[#f0d060] active:scale-[0.98] transition-all mt-2" style={{ fontFamily: 'Syne, sans-serif' }}>Continue to Payment</button>
            </div>
          )}
          {step === 'payment' && clientSecret && (
            <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
              <h2 className="font-bold text-lg mb-5" style={{ fontFamily: 'Syne, sans-serif' }}>Payment Details</h2>
              <Elements stripe={stripePromise} options={{ clientSecret }}>
                <CheckoutForm totalPrice={totalPrice} onSuccess={handleSuccess} />
              </Elements>
            </div>
          )}
        </div>
        <div className="lg:col-span-2">
          <div className="bg-[#111] border border-white/5 rounded-2xl p-5 sticky top-24">
            <h2 className="font-bold text-sm uppercase tracking-wider text-white/40 mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {cart.map((item) => (
                <div key={item._id} className="flex justify-between items-start gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <img src={item.image} alt={item.name} className="w-9 h-9 rounded-lg object-cover flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs text-white/70 truncate">{item.name}</p>
                      <p className="text-xs text-white/30">x{item.quantity}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold flex-shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/5 pt-4 flex justify-between">
              <span className="text-white/50 text-sm">Total</span>
              <span className="text-xl font-extrabold text-[#e8c547]" style={{ fontFamily: 'Syne, sans-serif' }}>${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
