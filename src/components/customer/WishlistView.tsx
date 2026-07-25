import React from 'react';
import { useApp } from '../../context/AppContext';
import { Heart, ShoppingBag, Trash2, ArrowLeft, ArrowRight } from 'lucide-react';

export const WishlistView: React.FC = () => {
  const {
    language,
    wishlist,
    products,
    toggleWishlist,
    addToCart,
    setSelectedProduct,
    setActiveTab
  } = useApp();

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  if (savedProducts.length === 0) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4 animate-fade-in">
        <div className="w-20 h-20 bg-rose-500/10 text-rose-500 rounded-3xl flex items-center justify-center mx-auto">
          <Heart className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">
          {language === 'ar' ? 'قائمة المفضلة فارغة' : 'Your Wishlist is Empty'}
        </h2>
        <p className="text-xs text-slate-500">
          {language === 'ar' ? 'قم بحفظ المنتجات والأثاث التي تنال إعجابك للرجوع إليها لاحقاً' : 'Save products you love to view or buy later'}
        </p>
        <button
          onClick={() => setActiveTab('categories')}
          className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-2xl text-xs"
        >
          {language === 'ar' ? 'تصفح المنتجات الآن' : 'Explore Products'}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 animate-fade-in">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Heart className="w-7 h-7 text-rose-500 fill-rose-500" />
            <span>{language === 'ar' ? `المفضلة (${savedProducts.length})` : `Wishlist (${savedProducts.length})`}</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {language === 'ar' ? 'المنتجات المحفوظة في حسابك لتسوق أسرع' : 'Your saved items'}
          </p>
        </div>

        <button
          onClick={() => setActiveTab('categories')}
          className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
        >
          {language === 'ar' ? 'متابعة التصفح' : 'Continue Shopping'}
          {language === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedProducts.map((prod) => {
          const title = language === 'ar' ? prod.titleAr : prod.titleEn;
          return (
            <div
              key={prod.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-md flex flex-col justify-between"
            >
              <div
                onClick={() => setSelectedProduct(prod)}
                className="relative aspect-4/3 cursor-pointer bg-slate-100 dark:bg-slate-950 overflow-hidden"
              >
                <img src={prod.images[0]} alt={title} className="w-full h-full object-cover" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(prod.id);
                  }}
                  className="absolute top-3 end-3 p-2 bg-white/90 dark:bg-slate-900/90 rounded-xl text-rose-500 shadow-sm hover:scale-110 transition"
                  title={language === 'ar' ? 'إزالة من المفضلة' : 'Remove from wishlist'}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold uppercase">
                    {prod.sellerName}
                  </span>
                  <h3
                    onClick={() => setSelectedProduct(prod)}
                    className="text-sm font-bold text-slate-900 dark:text-white mt-1 line-clamp-2 cursor-pointer hover:text-amber-500"
                  >
                    {title}
                  </h3>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-lg font-black text-amber-600 dark:text-amber-400">
                    {prod.price} SAR
                  </span>

                  <button
                    onClick={() => addToCart(prod)}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5 transition"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{language === 'ar' ? 'نقل للسلة' : 'Move To Cart'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
