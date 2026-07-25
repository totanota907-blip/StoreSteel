import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import {
  X,
  Star,
  ShoppingBag,
  Heart,
  ShieldCheck,
  MessageSquare,
  Truck,
  Check,
  Sparkles,
  Ruler,
  Layers,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const {
    language,
    selectedProduct,
    setSelectedProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setIsChatModalOpen,
    products
  } = useApp();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [userComment, setUserComment] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [addedAnimation, setAddedAnimation] = useState(false);

  if (!selectedProduct) return null;

  const title = language === 'ar' ? selectedProduct.titleAr : selectedProduct.titleEn;
  const description = language === 'ar' ? selectedProduct.descriptionAr : selectedProduct.descriptionEn;
  const steelMaterial = language === 'ar' ? selectedProduct.steelMaterialAr : selectedProduct.steelMaterialEn;

  const currentColor = selectedColor || selectedProduct.colors?.[0] || '';

  const handleAddToCart = () => {
    addToCart(selectedProduct, currentColor, quantity);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2000);
  };

  const handleOpenSellerChat = () => {
    setSelectedProduct(null);
    setIsChatModalOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-4xl w-full my-auto text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden relative">
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 end-4 z-10 p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-full bg-slate-100 dark:bg-slate-800/90 shadow-md transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Column: Image Gallery */}
          <div className="p-6 bg-slate-50 dark:bg-slate-950 flex flex-col justify-between border-b md:border-b-0 md:border-e border-slate-200 dark:border-slate-800">
            <div className="relative group rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 aspect-square shadow-inner">
              <img
                src={selectedProduct.images[activeImageIdx] || selectedProduct.images[0]}
                alt={title}
                className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
              />

              {/* Wishlist Heart Badge */}
              <button
                onClick={() => toggleWishlist(selectedProduct.id)}
                className="absolute top-3 start-3 p-2.5 bg-white/90 dark:bg-slate-900/90 rounded-xl text-rose-500 shadow-md hover:scale-110 transition"
              >
                <Heart className={`w-5 h-5 ${isInWishlist(selectedProduct.id) ? 'fill-rose-500' : ''}`} />
              </button>

              {/* Flash Sale Badge */}
              {selectedProduct.isFlashSale && (
                <span className="absolute bottom-3 start-3 px-3 py-1 bg-rose-500 text-white font-bold text-xs rounded-full shadow-md animate-pulse">
                  {language === 'ar' ? 'تخفيض فلاش' : 'FLASH SALE'}
                </span>
              )}
            </div>

            {/* Thumbnail Row */}
            {selectedProduct.images.length > 1 && (
              <div className="flex items-center gap-3 mt-4 overflow-x-auto pb-1">
                {selectedProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition shrink-0 cursor-pointer ${
                      activeImageIdx === idx ? 'border-amber-500 ring-2 ring-amber-500/30' : 'border-slate-200 dark:border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Guarantee Cards */}
            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <ShieldCheck className="w-5 h-5 text-amber-500 shrink-0" />
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{language === 'ar' ? 'استيل نقي 304' : 'Pure Steel 304'}</span>
                  <p className="text-[10px] text-slate-500">{language === 'ar' ? 'مقاوم للصدأ 100%' : '100% Anti-rust'}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <Truck className="w-5 h-5 text-amber-500 shrink-0" />
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{language === 'ar' ? 'تغليف وتوصيل آمن' : 'Safe Delivery'}</span>
                  <p className="text-[10px] text-slate-500">{language === 'ar' ? 'شحن لجميع المناطق' : 'Kingdom-wide delivery'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Product Details & Controls */}
          <div className="p-6 flex flex-col justify-between space-y-5 overflow-y-auto max-h-[500px] md:max-h-[600px] no-scrollbar">
            <div>
              {/* Seller Name & Category */}
              <div className="flex items-center justify-between text-xs text-amber-600 dark:text-amber-400 font-bold mb-1">
                <span>{selectedProduct.sellerName}</span>
                <span className="bg-amber-500/10 px-2 py-0.5 rounded-full text-[11px] border border-amber-500/20">
                  {selectedProduct.category.toUpperCase()}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
                {title}
              </h2>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1 text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span className="font-bold text-xs text-slate-800 dark:text-slate-200">
                    {selectedProduct.rating}
                  </span>
                </div>
                <span className="text-xs text-slate-400">
                  ({selectedProduct.reviewCount} {language === 'ar' ? 'تقييم ممتاز' : 'reviews'})
                </span>
                <span className="text-slate-300 dark:text-slate-700">&bull;</span>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                  {language === 'ar' ? `متوفر بالمخزون (${selectedProduct.stock} قطعة)` : `In Stock (${selectedProduct.stock})`}
                </span>
              </div>

              {/* Price Tag */}
              <div className="flex items-baseline gap-3 mt-4 p-3 bg-amber-500/10 dark:bg-amber-500/5 rounded-2xl border border-amber-500/20">
                <span className="text-3xl font-black text-amber-600 dark:text-amber-400">
                  {selectedProduct.price} <span className="text-sm font-bold">SAR</span>
                </span>
                {selectedProduct.originalPrice && (
                  <span className="text-sm line-through text-slate-400 font-medium">
                    {selectedProduct.originalPrice} SAR
                  </span>
                )}
                {selectedProduct.originalPrice && (
                  <span className="ms-auto text-xs font-bold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded-full">
                    {language === 'ar'
                      ? `وفّر ${selectedProduct.originalPrice - selectedProduct.price} ريال`
                      : `Save ${selectedProduct.originalPrice - selectedProduct.price} SAR`}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
                {description}
              </p>

              {/* Steel Specs */}
              <div className="mt-4 space-y-2 bg-slate-100 dark:bg-slate-800/60 p-3 rounded-2xl text-xs">
                {steelMaterial && (
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <Layers className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="font-bold">{language === 'ar' ? 'خامة الفولاذ:' : 'Steel Specs:'}</span>
                    <span className="text-slate-600 dark:text-slate-400">{steelMaterial}</span>
                  </div>
                )}
                {selectedProduct.dimensions && (
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <Ruler className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="font-bold">{language === 'ar' ? 'الأبعاد والقياسات:' : 'Dimensions:'}</span>
                    <span className="text-slate-600 dark:text-slate-400">{selectedProduct.dimensions}</span>
                  </div>
                )}
              </div>

              {/* Color Selector */}
              {selectedProduct.colors && selectedProduct.colors.length > 0 && (
                <div className="mt-4">
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
                    {language === 'ar' ? 'اختر اللون واللمسة النهائية:' : 'Select Color Finish:'}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.colors.map((clr, cIdx) => (
                      <button
                        key={cIdx}
                        onClick={() => setSelectedColor(clr)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          currentColor === clr
                            ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md'
                            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500'
                        }`}
                      >
                        {clr}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="mt-4 flex items-center gap-4">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {language === 'ar' ? 'الكمية:' : 'Quantity:'}
                </span>
                <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-white dark:bg-slate-800">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-1 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-extrabold text-slate-900 dark:text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(selectedProduct.stock, q + 1))}
                    className="px-3 py-1 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex gap-2">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 px-4 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-sm rounded-2xl shadow-xl shadow-amber-500/20 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  {addedAnimation ? (
                    <>
                      <Check className="w-5 h-5 text-slate-950" />
                      <span>{language === 'ar' ? 'تمت الإضافة للسلة!' : 'Added To Cart!'}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      <span>{language === 'ar' ? 'إضافة إلى سلة المشتريات' : 'Add To Shopping Cart'}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleOpenSellerChat}
                  className="p-3.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-2xl border border-slate-200 dark:border-slate-700 transition cursor-pointer"
                  title={language === 'ar' ? 'استفسار مباشر مع البائع' : 'Inquire Seller'}
                >
                  <MessageSquare className="w-5 h-5 text-amber-500" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
