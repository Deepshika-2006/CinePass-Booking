import React, { useState, useMemo } from 'react';
import { INITIAL_SNACKS } from '../data';
import { SnackItem, CartItem } from '../types';

interface SnacksScreenProps {
  totalSeatPrice: number;
  onBack: () => void;
  onConfirmOrder: (cart: CartItem[], totalSnackPrice: number, couponDiscount: number, couponCode: string) => void;
}

export default function SnacksScreen({ totalSeatPrice, onBack, onConfirmOrder }: SnacksScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Popcorn' | 'Beverages' | 'Nachos' | 'Combos' | 'Sides'>('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // Payment Method and Input states
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'gpay' | 'phonepe' | 'cred' | 'upi_qr'>('card');
  const [upiId, setUpiId] = useState('');
  const [credId, setCredId] = useState('');

  // Coupon states
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  // Payment Drawer Modal State
  const [showPayment, setShowPayment] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [paymentLoading, setPaymentLoading] = useState(false);

  const categories: ('All' | 'Popcorn' | 'Beverages' | 'Nachos' | 'Combos' | 'Sides')[] = [
    'All',
    'Popcorn',
    'Beverages',
    'Nachos',
    'Combos',
    'Sides',
  ];

  // Filter snacks
  const filteredSnacks = useMemo(() => {
    if (selectedCategory === 'All') return INITIAL_SNACKS.filter(s => !s.isSpecial);
    return INITIAL_SNACKS.filter((s) => s.category === selectedCategory && !s.isSpecial);
  }, [selectedCategory]);

  const specialCombo = useMemo(() => {
    return INITIAL_SNACKS.find((s) => s.isSpecial);
  }, []);

  const handleAddToCart = (snack: SnackItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.snack.id === snack.id);
      if (existing) {
        return prev.map((item) =>
          item.snack.id === snack.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { snack, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (snackId: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.snack.id === snackId);
      if (!existing) return prev;
      if (existing.quantity === 1) {
        return prev.filter((item) => item.snack.id !== snackId);
      }
      return prev.map((item) =>
        item.snack.id === snackId ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  const cartQuantity = (snackId: string): number => {
    const item = cart.find((i) => i.snack.id === snackId);
    return item ? item.quantity : 0;
  };

  // Totals
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalSnackCost = cart.reduce((sum, item) => sum + item.snack.price * item.quantity, 0);

  const handleCheckoutClick = () => {
    setShowPayment(true);
  };

  const applyCouponCode = (code: string) => {
    const cleanCode = code.toUpperCase().trim();
    if (!cleanCode) return;

    let discount = 0;
    let message = '';
    const baseTotal = totalSnackCost + totalSeatPrice;

    if (cleanCode === 'NEWUSER') {
      discount = 100;
      message = '🎉 NEWUSER coupon applied successfully! Flat ₹100 Off!';
    } else if (cleanCode === 'CINEPASS50') {
      discount = 50;
      message = '🎉 CINEPASS50 applied! Flat ₹50 Off your booking!';
    } else if (cleanCode === 'WELCOME20') {
      discount = Math.round(baseTotal * 0.20);
      if (discount > 150) {
        discount = 150;
        message = '🎉 WELCOME20 applied! 20% Off up to max ₹150!';
      } else {
        message = `🎉 WELCOME20 applied! 20% Off (₹${discount} saved)!`;
      }
    } else if (cleanCode === 'CRED30') {
      discount = 30;
      message = '🎉 CRED30 applied! Special flat ₹30 Off for CRED members!';
    } else {
      setCouponError('Invalid coupon code. Try NEWUSER, WELCOME20 or CINEPASS50.');
      setCouponSuccess('');
      return;
    }

    if (discount > baseTotal) {
      discount = baseTotal;
    }

    setAppliedCoupon({ code: cleanCode, discount });
    setCouponSuccess(message);
    setCouponError('');
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponSuccess('');
    setCouponError('');
    setCouponInput('');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentLoading(true);

    // Simulate Payment Gateway Response
    setTimeout(() => {
      setPaymentLoading(false);
      setShowPayment(false);
      onConfirmOrder(
        cart,
        totalSnackCost,
        appliedCoupon ? appliedCoupon.discount : 0,
        appliedCoupon ? appliedCoupon.code : ''
      );
    }, 1500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-5 pt-4 pb-32">
      {/* Top Bar */}
      <header className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors cursor-pointer text-on-surface"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-display font-extrabold text-lg md:text-xl text-secondary">
            CINEPASS SNACKS
          </h1>
        </div>
        <div className="flex items-center gap-2 bg-surface-container px-3 py-1.5 rounded-full border border-white/5 text-xs text-secondary font-bold">
          <span className="material-symbols-outlined text-sm">shopping_bag</span>
          <span>{totalItemsCount} items</span>
        </div>
      </header>

      {/* Category Chips Selector */}
      <section className="mb-6 overflow-x-auto no-scrollbar py-2">
        <div className="flex gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-150 border cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-secondary border-secondary text-on-secondary-container font-bold shadow-[0_0_10px_rgba(225,29,72,0.25)]'
                  : 'glass-panel border-white/5 text-on-surface-variant hover:bg-white/5'
              }`}
            >
              {cat === 'All' ? '🍿 Show All' : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Bento Featured Special Combo */}
      {specialCombo && (selectedCategory === 'All' || selectedCategory === 'Combos') && (
        <section className="mb-8">
          <div className="relative w-full h-52 rounded-2xl overflow-hidden glass-panel border border-white/10 group shadow-2xl">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-70 group-hover:scale-105 transition-transform duration-700"
              style={{ backgroundImage: `url('${specialCombo.image}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent p-6 flex flex-col justify-center z-10">
              <span className="text-secondary font-bold text-[10px] uppercase tracking-widest mb-1 font-display">
                Weekly Special Combo
              </span>
              <h2 className="font-display font-bold text-xl md:text-2xl text-on-surface max-w-sm mb-1">
                {specialCombo.name}
              </h2>
              <p className="text-xs text-on-surface-variant max-w-xs md:max-w-md line-clamp-2 mb-3">
                {specialCombo.description}
              </p>
              <div className="flex items-center gap-3">
                <p className="text-sm font-bold text-on-surface">
                  ₹{specialCombo.price}{' '}
                  <span className="line-through text-on-surface-variant/50 text-xs font-medium ml-2">
                    ₹{specialCombo.originalPrice}
                  </span>
                </p>
                {cartQuantity(specialCombo.id) > 0 ? (
                  <div className="flex items-center bg-surface-container border border-secondary rounded-lg overflow-hidden">
                    <button
                      onClick={() => handleRemoveFromCart(specialCombo.id)}
                      className="px-2.5 py-1 text-secondary font-bold hover:bg-white/5 cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-3 text-xs text-white font-bold">{cartQuantity(specialCombo.id)}</span>
                    <button
                      onClick={() => handleAddToCart(specialCombo)}
                      className="px-2.5 py-1 text-secondary font-bold hover:bg-white/5 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleAddToCart(specialCombo)}
                    className="px-4 py-1.5 bg-secondary hover:bg-secondary-container text-on-primary font-bold rounded-lg text-xs font-display flex items-center gap-1.5 hover:scale-95 transition-transform cursor-pointer shadow-md"
                  >
                    <span>Add Combo</span>
                    <span className="material-symbols-outlined text-sm font-bold">add</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Menu Grid */}
      <section>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filteredSnacks.map((snack) => {
            const qty = cartQuantity(snack.id);
            return (
              <div
                key={snack.id}
                className="glass-panel rounded-2xl overflow-hidden border border-white/5 flex flex-col group transition-all hover:border-white/10"
              >
                {/* Snack Image */}
                <div className="h-32 relative overflow-hidden bg-surface-container-lowest">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={snack.image}
                    alt={snack.name}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[9px] text-on-surface-variant font-bold uppercase tracking-wider">
                    {snack.category}
                  </div>
                </div>

                {/* Content details */}
                <div className="p-3.5 flex flex-col flex-grow">
                  <h3 className="text-on-surface font-display font-bold text-xs md:text-sm leading-tight line-clamp-1 mb-1">
                    {snack.name}
                  </h3>
                  <p className="text-[10px] text-on-surface-variant line-clamp-2 mb-3 h-7">
                    {snack.description}
                  </p>

                  <div className="mt-auto pt-2 flex justify-between items-center">
                    <span className="text-sm font-extrabold text-on-surface">₹{snack.price}</span>

                    {qty > 0 ? (
                      <div className="flex items-center bg-surface-container-high border border-outline-variant rounded-lg overflow-hidden shadow-sm">
                        <button
                          onClick={() => handleRemoveFromCart(snack.id)}
                          className="w-7 h-7 flex items-center justify-center text-xs text-secondary hover:bg-white/5 font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs text-white font-bold">{qty}</span>
                        <button
                          onClick={() => handleAddToCart(snack)}
                          className="w-7 h-7 flex items-center justify-center text-xs text-secondary hover:bg-white/5 font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleAddToCart(snack)}
                        className="w-8 h-8 rounded-lg bg-secondary text-on-secondary-container flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer shadow-md"
                      >
                        <span className="material-symbols-outlined text-sm font-bold">add</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Floating live total drawer */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 bg-surface-container/90 backdrop-blur-md border-t border-white/5 shadow-[0_-10px_25px_rgba(0,0,0,0.5)] py-4 px-6 max-w-5xl mx-auto rounded-t-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/20">
            <span className="material-symbols-outlined">shopping_basket</span>
          </div>
          <div>
            <p className="text-on-surface font-extrabold text-sm">{totalItemsCount} items | ₹{totalSnackCost}</p>
            <p className="text-on-surface-variant text-[10px] uppercase tracking-wider font-semibold">
              Added to Cart
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => onConfirmOrder([], 0, 0, '')}
            className="px-4 py-2.5 border border-white/10 rounded-xl text-xs font-semibold text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            Skip Snacks
          </button>
          <button
            onClick={handleCheckoutClick}
            className="bg-secondary hover:bg-secondary-container text-on-secondary-container px-6 py-2.5 rounded-xl font-bold font-display text-xs flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer shadow-md"
          >
            <span>Proceed to Payment</span>
            <span className="material-symbols-outlined text-sm font-bold">arrow_forward</span>
          </button>
        </div>
      </footer>

      {/* Interactive payment Gateway Drawer Modal */}
      {showPayment && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm animate-fade-in p-4">
          <div className="w-full max-w-md glass-panel rounded-2xl p-6 border border-white/10 shadow-2xl relative mb-10 transform translate-y-0 transition-transform duration-300">
            {/* Close */}
            <button
              onClick={() => setShowPayment(false)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div className="flex items-center gap-2.5 mb-5">
              <span className="material-symbols-outlined text-secondary text-2xl">shield</span>
              <h3 className="font-display font-extrabold text-lg text-on-surface">Secure Checkout</h3>
            </div>

            <p className="text-xs text-on-surface-variant mb-4">
              Complete your transaction securely. Your payment details are encrypted.
            </p>

            {/* Payment Method Selector Grid */}
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider ml-1 mb-2 block">
              Select Payment Method
            </label>
            <div className="grid grid-cols-3 gap-2 mb-5">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`py-2 px-1 rounded-xl text-[10px] font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer border ${
                  paymentMethod === 'card'
                    ? 'bg-secondary border-secondary text-on-secondary-container shadow-lg scale-102'
                    : 'bg-surface-container border-white/5 text-on-surface-variant hover:bg-white/5 hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-lg">credit_card</span>
                <span>Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('gpay')}
                className={`py-2 px-1 rounded-xl text-[10px] font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer border ${
                  paymentMethod === 'gpay'
                    ? 'bg-[#4285F4]/20 border-[#4285F4]/50 text-white shadow-lg scale-102'
                    : 'bg-surface-container border-white/5 text-on-surface-variant hover:bg-white/5 hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-lg text-[#4285F4]">google</span>
                <span>GPay</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('phonepe')}
                className={`py-2 px-1 rounded-xl text-[10px] font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer border ${
                  paymentMethod === 'phonepe'
                    ? 'bg-[#5f259f]/30 border-[#5f259f]/60 text-white shadow-lg scale-102'
                    : 'bg-surface-container border-white/5 text-on-surface-variant hover:bg-white/5 hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-lg text-[#9b51e0]">account_balance_wallet</span>
                <span>PhonePe</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('cred')}
                className={`py-2 px-1 rounded-xl text-[10px] font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer border ${
                  paymentMethod === 'cred'
                    ? 'bg-white/10 border-white/30 text-white shadow-lg scale-102'
                    : 'bg-surface-container border-white/5 text-on-surface-variant hover:bg-white/5 hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-lg text-secondary">workspace_premium</span>
                <span>CRED Pay</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('upi_qr')}
                className={`col-span-2 py-2 px-1 rounded-xl text-[10px] font-bold transition-all flex items-center justify-center gap-2 cursor-pointer border ${
                  paymentMethod === 'upi_qr'
                    ? 'bg-secondary border-secondary text-on-secondary-container shadow-lg scale-102'
                    : 'bg-surface-container border-white/5 text-on-surface-variant hover:bg-white/5 hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-lg">qr_code_2</span>
                <span>UPI Scan QR</span>
              </button>
            </div>

            {/* Coupons & Offers Section */}
            <div className="bg-surface-container/60 rounded-xl p-3 border border-white/5 mb-5 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-extrabold text-secondary uppercase tracking-wider flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">local_activity</span>
                  Promo Coupons
                </span>
                {appliedCoupon && (
                  <button
                    onClick={removeCoupon}
                    className="text-[9px] font-bold text-error hover:underline cursor-pointer"
                  >
                    Remove Coupon
                  </button>
                )}
              </div>

              {!appliedCoupon ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter Coupon Code (e.g. NEWUSER)"
                    className="flex-grow bg-surface-container-low border border-outline-variant/30 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:border-secondary text-on-surface uppercase font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => applyCouponCode(couponInput)}
                    className="bg-secondary/20 hover:bg-secondary text-secondary hover:text-on-secondary px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              ) : (
                <div className="flex justify-between items-center bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2 text-xs text-emerald-400">
                  <span className="font-semibold">{appliedCoupon.code} Applied</span>
                  <span className="font-extrabold">-₹{appliedCoupon.discount}</span>
                </div>
              )}

              {/* Error / Success states */}
              {couponError && (
                <p className="text-[10px] text-error font-medium mt-1">{couponError}</p>
              )}
              {couponSuccess && (
                <p className="text-[10px] text-emerald-400 font-medium mt-1">{couponSuccess}</p>
              )}

              {/* Quick Coupon Codes */}
              {!appliedCoupon && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setCouponInput('NEWUSER');
                      applyCouponCode('NEWUSER');
                    }}
                    className="bg-white/5 hover:bg-white/10 text-[9px] font-bold py-1 px-2 rounded-md border border-white/5 text-on-surface-variant hover:text-on-surface cursor-pointer"
                  >
                    NEWUSER (₹100)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCouponInput('CINEPASS50');
                      applyCouponCode('CINEPASS50');
                    }}
                    className="bg-white/5 hover:bg-white/10 text-[9px] font-bold py-1 px-2 rounded-md border border-white/5 text-on-surface-variant hover:text-on-surface cursor-pointer"
                  >
                    CINEPASS50 (₹50)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCouponInput('WELCOME20');
                      applyCouponCode('WELCOME20');
                    }}
                    className="bg-white/5 hover:bg-white/10 text-[9px] font-bold py-1 px-2 rounded-md border border-white/5 text-on-surface-variant hover:text-on-surface cursor-pointer"
                  >
                    WELCOME20 (20% Off)
                  </button>
                  {paymentMethod === 'cred' && (
                    <button
                      type="button"
                      onClick={() => {
                        setCouponInput('CRED30');
                        applyCouponCode('CRED30');
                      }}
                      className="bg-[#2e62cd]/20 hover:bg-[#2e62cd]/30 text-[9px] font-bold py-1 px-2 rounded-md border border-[#2e62cd]/40 text-blue-400 cursor-pointer animate-pulse"
                    >
                      CRED30 (₹30 CRED spl)
                    </button>
                  )}
                </div>
              )}
            </div>

            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              {paymentMethod === 'card' && (
                <>
                  {/* Cardholder name */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider ml-1">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      required={paymentMethod === 'card'}
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="e.g. Deepshika Garlapati"
                      className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg py-2px-3 text-sm focus:outline-none focus:border-secondary text-on-surface"
                    />
                  </div>

                  {/* Card Number */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider ml-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      required={paymentMethod === 'card'}
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
                        setCardNumber(val);
                      }}
                      placeholder="4111 2222 3333 4444"
                      className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-secondary text-on-surface font-mono"
                    />
                  </div>

                  {/* Grid exp / cvv */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider ml-1">
                        Expiration Date
                      </label>
                      <input
                        type="text"
                        required={paymentMethod === 'card'}
                        maxLength={5}
                        value={expiry}
                        onChange={(e) => {
                          let val = e.target.value.replace(/\D/g, '');
                          if (val.length > 2) {
                            val = `${val.slice(0, 2)}/${val.slice(2, 4)}`;
                          }
                          setExpiry(val);
                        }}
                        placeholder="MM/YY"
                        className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-secondary text-on-surface font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider ml-1">
                        CVV
                      </label>
                      <input
                        type="password"
                        required={paymentMethod === 'card'}
                        maxLength={3}
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                        placeholder="***"
                        className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-secondary text-on-surface font-mono"
                      />
                    </div>
                  </div>
                </>
              )}

              {paymentMethod === 'gpay' && (
                <div className="space-y-3 bg-[#4285F4]/5 border border-[#4285F4]/15 rounded-xl p-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#34A853] animate-pulse"></span>
                    <span className="text-[11px] font-bold text-[#4285F4]">Google Pay Checkout</span>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                      Google Pay VPA ID
                    </label>
                    <input
                      type="text"
                      required={paymentMethod === 'gpay'}
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="e.g. deepshika@okaxis"
                      className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-secondary text-on-surface font-mono"
                    />
                  </div>
                  <p className="text-[9px] text-on-surface-variant">We will request verification on your Google Pay app on submit.</p>
                </div>
              )}

              {paymentMethod === 'phonepe' && (
                <div className="space-y-3 bg-[#5f259f]/5 border border-[#5f259f]/15 rounded-xl p-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#9b51e0] animate-pulse"></span>
                    <span className="text-[11px] font-bold text-[#9b51e0]">PhonePe UPI Express</span>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                      PhonePe UPI Address
                    </label>
                    <input
                      type="text"
                      required={paymentMethod === 'phonepe'}
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="e.g. deepshika@ybl"
                      className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-secondary text-on-surface font-mono"
                    />
                  </div>
                  <p className="text-[9px] text-on-surface-variant">Enter your PhonePe linked UPI ID to process the automated mandate.</p>
                </div>
              )}

              {paymentMethod === 'cred' && (
                <div className="space-y-3 bg-neutral-900 border border-neutral-800 rounded-xl p-3 shadow-inner">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] font-bold text-white flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-xs text-secondary">workspace_premium</span>
                      CRED Pay Exclusive
                    </span>
                    <span className="text-[9px] bg-secondary/20 text-secondary py-0.5 px-1.5 rounded uppercase font-extrabold tracking-wide">
                      Offers Inside
                    </span>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                      CRED Registered UPI ID / VPA
                    </label>
                    <input
                      type="text"
                      required={paymentMethod === 'cred'}
                      value={credId}
                      onChange={(e) => setCredId(e.target.value)}
                      placeholder="e.g. mobileNumber@cred"
                      className="w-full bg-surface-container-low border border-neutral-800 rounded-lg py-2 px-3 text-sm focus:outline-none focus:border-secondary text-white font-mono"
                    />
                  </div>
                  <p className="text-[9px] text-secondary">🎁 Protip: Try applying coupon <b>CRED30</b> for CRED members flat ₹30 Off!</p>
                </div>
              )}

              {paymentMethod === 'upi_qr' && (
                <div className="space-y-3">
                  <div className="flex flex-col items-center justify-center p-4 bg-surface-container rounded-xl border border-white/5">
                    <span className="text-[10px] font-bold text-outline uppercase tracking-wider mb-2">Scan Dynamic UPI QR Code</span>
                    <div className="p-2.5 bg-white rounded-lg shadow-inner mb-2">
                      <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuC29TvMifHxtfF3CrwDb0u1gXDE61S-cfOuIVIpIhALuDakWfnlUl2HToaSCbY8CfMbhqG4v_n1CDJ9ctA6xEH3pedAMuIrN3jlID4YWhxhAnQvIrs8X-K9EtmSB9DJ6HzVxFyoTFuRf15vM8oWNrIQrEd6ldINl1ENxr33oVRaoKUztn8S0MdFLTUNNAXJaeuWZ1GtFFPtg6YdqqttdyLewLd4cHbU-ECTFmaTR1lW1x5VV-EN2d-WAQ" 
                        alt="UPI QR Code" 
                        className="w-24 h-24"
                      />
                    </div>
                    <span className="text-[9px] text-on-surface-variant font-semibold text-center">
                      Works on GPay, PhonePe, Paytm, CRED Pay, BHIM or any banking app
                    </span>
                  </div>
                </div>
              )}

              {/* Total Summary */}
              <div className="mt-6 p-3 bg-surface-container rounded-xl border border-white/5 space-y-1.5 text-xs">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Subtotal:</span>
                  <span>₹{totalSnackCost + totalSeatPrice}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-400 font-medium">
                    <span>Coupon Discount ({appliedCoupon.code}):</span>
                    <span>-₹{appliedCoupon.discount}</span>
                  </div>
                )}
                <div className="border-t border-dashed border-white/10 pt-2 flex justify-between items-center">
                  <span className="text-on-surface font-extrabold">Grand Total:</span>
                  <span className="text-secondary font-extrabold font-display text-lg">
                    ₹{Math.max(0, totalSnackCost + totalSeatPrice - (appliedCoupon ? appliedCoupon.discount : 0))}
                  </span>
                </div>
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={paymentLoading}
                className="w-full bg-secondary hover:bg-secondary-container text-on-primary font-display font-bold py-3.5 rounded-xl uppercase tracking-wider transition-transform active:scale-[0.98] cursor-pointer mt-4 flex items-center justify-center gap-2"
              >
                {paymentLoading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></span>
                    <span>Processing Secure Gateway...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm font-bold">lock</span>
                    <span>
                      {paymentMethod === 'card' ? 'Pay Securely' : 
                       paymentMethod === 'upi_qr' ? 'I Have Scanned & Paid' : 'Verify & Pay'}
                    </span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
