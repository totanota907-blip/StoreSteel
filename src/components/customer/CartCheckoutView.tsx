import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShoppingBag,
  Trash2,
  Tag,
  CreditCard,
  Truck,
  ShieldCheck,
  Check,
  ArrowLeft,
  ArrowRight,
  Gift,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CartCheckoutView: React.FC = () => {
  const {
    language,
    cart,
    removeFromCart,
    updateCartQuantity,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    placeOrder,
    setActiveTab,
    currentUser
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ success: boolean; text: string } | null>(null);

  const [userName, setUserName] = useState(currentUser.name || '');
  const [userPhone, setUserPhone] = useState(currentUser.phone || '');
  const [userAddress, setUserAddress] = useState(currentUser.address || '');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'applepay'>('cod');

  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = appliedCoupon
    ? Math.round((subtotal * appliedCoupon.discountPercentage) / 100)
    : 0;
  const shippingFee = subtotal > 800 ? 0 : 50;
  const totalAmount = subtotal - discountAmount + shippingFee;

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput.trim());
    setCouponMsg({ success: res.success, text: res.message });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || isSubmitting) return;

    if (!userAddress.trim() || !userPhone.trim()) {
      alert(
        language === 'ar'
          ? 'يرجى إدخال عنوان الشحن ورقم الجوال للتوصيل.'
          : 'Please enter shipping address and phone number.'
      );
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const order = placeOrder(paymentMethod, userAddress, userPhone, userName);

      // Launch celebration confetti!
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });

      setIsSubmitting(false);
      setActiveTab('tracking');
    }, 1200);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-lg mx-auto py-16 text-center space-y-4 animate-fade-in">
        <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-3xl flex items-center justify-center mx-auto">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">
          {language === 'ar' ? 'سلة المشتريات فارغة' : 'Your Shopping Cart is Empty'}
        </h2>
        <p className="text-xs text-slate-500">
          {language === 'ar' ? 'تصفح منتجاتنا المميزة وأضف أفضل قطع الديكور لسلتك' : 'Explore luxury steel products and add items to your cart'}
        </p>
        <button
          onClick={() => setActiveTab('categories')}
          className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-2xl shadow-lg text-xs"
        >
          {language === 'ar' ? 'تصفح الكتالوج الآن' : 'Browse Store Catalog'}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 animate-fade-in">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {language === 'ar' ? 'سلة المشتريات والدفع' : 'Cart & Checkout'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {language === 'ar' ? 'راجع منتجاتك وأدخل تفاصيل الشحن لإتمام الطلب' : 'Review items and specify delivery address'}
          </p>
        </div>

        <button
          onClick={() => setActiveTab('categories')}
          className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
        >
          {language === 'ar' ? 'متابعة التسوق' : 'Continue Shopping'}
          {language === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-amber-500" />
            <span>{language === 'ar' ? `المنتجات في السلة (${cart.length})` : `Cart Items (${cart.length})`}</span>
          </h2>

          <div className="space-y-3">
            {cart.map((item, idx) => {
              const title = language === 'ar' ? item.product.titleAr : item.product.titleEn;
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4"
                >
                  <img
                    src={item.product.images[0]}
                    alt={title}
                    className="w-20 h-20 rounded-xl object-cover bg-slate-100 dark:bg-slate-800 shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                      {title}
                    </h3>

                    {item.selectedColor && (
                      <span className="text-[10px] text-amber-600 dark:text-amber-400 font-medium block mt-0.5">
                        {language === 'ar' ? 'اللون:' : 'Color:'} {item.selectedColor}
                      </span>
                    )}

                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-black text-amber-600 dark:text-amber-400">
                        {item.product.price} SAR
                      </span>

                      {/* Quantity buttons */}
                      <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-800">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-bold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-2 text-slate-400 hover:text-rose-500 rounded-lg transition"
                    title={language === 'ar' ? 'حذف من السلة' : 'Remove item'}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Coupon Input Box */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <label className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-amber-500" />
              <span>{language === 'ar' ? 'هل لديك كوبون خصم؟' : 'Have a coupon code?'}</span>
              <span className="text-[10px] text-amber-500 font-normal ms-auto">
                (جرب: STEEL10 أو DECOR20 أو TEMUSPECIAL)
              </span>
            </label>

            <div className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="STEEL10"
                className="flex-1 px-3 py-2 bg-slate-100 dark:bg-slate-800 text-xs rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none uppercase font-mono font-bold"
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="px-4 py-2 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-amber-400 text-xs font-bold rounded-xl transition cursor-pointer"
              >
                {language === 'ar' ? 'تطبيق' : 'Apply'}
              </button>
            </div>

            {appliedCoupon && (
              <div className="flex items-center justify-between p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                <span>
                  {language === 'ar' ? `كوبون مُفعل: ${appliedCoupon.code} (${appliedCoupon.discountPercentage}% خصم)` : `Active: ${appliedCoupon.code}`}
                </span>
                <button onClick={removeCoupon} className="text-rose-500 hover:underline text-[11px]">
                  {language === 'ar' ? 'إزالة' : 'Remove'}
                </button>
              </div>
            )}

            {couponMsg && !appliedCoupon && (
              <p className={`text-xs font-semibold ${couponMsg.success ? 'text-emerald-500' : 'text-rose-500'}`}>
                {couponMsg.text}
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Checkout Form & Summary */}
        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handlePlaceOrder} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <Truck className="w-4 h-4 text-amber-500" />
              <span>{language === 'ar' ? 'بيانات الشحن والعنوان' : 'Shipping & Address'}</span>
            </h2>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'ar' ? 'الاسم الكامل:' : 'Full Name:'}
                </label>
                <input
                  type="text"
                  required
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder={language === 'ar' ? 'أدخل اسم المستقبل' : 'Full recipient name'}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'ar' ? 'رقم الجوال للتواصل والتوصيل:' : 'Phone Number:'}
                </label>
                <input
                  type="tel"
                  required
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  placeholder="+966 50 000 0000"
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'ar' ? 'عنوان الشحن بالتفصيل (المدينة، الحي، الشارع):' : 'Detailed Delivery Address:'}
                </label>
                <textarea
                  required
                  rows={2}
                  value={userAddress}
                  onChange={(e) => setUserAddress(e.target.value)}
                  placeholder={language === 'ar' ? 'الرياض، حي النرجس، الشارع الرئيسي' : 'City, District, Street name'}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs focus:outline-none"
                />
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
                {language === 'ar' ? 'طريقة الدفع الفضلى:' : 'Payment Method:'}
              </label>

              <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3 rounded-xl border text-center transition cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Truck className="w-4 h-4 mx-auto mb-1" />
                  <span className="block text-[11px]">{language === 'ar' ? 'الدفع عند الاستلام (COD)' : 'Cash On Delivery'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-xl border text-center transition cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <CreditCard className="w-4 h-4 mx-auto mb-1" />
                  <span className="block text-[11px]">{language === 'ar' ? 'بطاقة مدى / فيزا' : 'Card / Mada'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('applepay')}
                  className={`p-3 rounded-xl border text-center transition cursor-pointer ${
                    paymentMethod === 'applepay'
                      ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 mx-auto mb-1" />
                  <span className="block text-[11px]">Apple Pay</span>
                </button>
              </div>
            </div>

            {/* Price Calculations Breakdown */}
            <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>{language === 'ar' ? 'المجموع الفرعي:' : 'Subtotal:'}</span>
                <span className="font-bold text-slate-900 dark:text-white">{subtotal} SAR</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                  <span>{language === 'ar' ? 'خصم الكوبون:' : 'Discount:'}</span>
                  <span>-{discountAmount} SAR</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>{language === 'ar' ? 'رسوم الشحن والتوصيل:' : 'Shipping Fee:'}</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {shippingFee === 0 ? (
                    <span className="text-emerald-500 font-bold">{language === 'ar' ? 'مجاني' : 'FREE'}</span>
                  ) : (
                    `${shippingFee} SAR`
                  )}
                </span>
              </div>

              <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-slate-800 text-base font-black text-amber-600 dark:text-amber-400">
                <span>{language === 'ar' ? 'الإجمالي النهائي:' : 'Total Amount:'}</span>
                <span>{totalAmount} SAR</span>
              </div>
            </div>

            {/* Submit Order Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-sm rounded-2xl shadow-xl shadow-amber-500/20 transition transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>{language === 'ar' ? 'جارٍ تأكيد واستلام الطلب...' : 'Processing Order...'}</span>
              ) : (
                <>
                  <Check className="w-5 h-5" />
                  <span>{language === 'ar' ? 'تأكيد ودفع الطلب الآن' : 'Confirm & Place Order'}</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
