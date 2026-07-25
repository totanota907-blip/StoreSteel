import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import { Search, Star, ShoppingBag, Heart, Filter, Layers, SlidersHorizontal, Check } from 'lucide-react';

export const CategoriesView: React.FC = () => {
  const {
    language,
    products,
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    setSelectedProduct,
    addToCart,
    toggleWishlist,
    isInWishlist
  } = useApp();

  const [selectedMaterial, setSelectedMaterial] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(2000);

  // Filter products based on search, category, material, and price
  const filteredProducts = products.filter((prod) => {
    const title = (language === 'ar' ? prod.titleAr : prod.titleEn).toLowerCase();
    const desc = (language === 'ar' ? prod.descriptionAr : prod.descriptionEn).toLowerCase();
    const query = searchQuery.toLowerCase();

    const matchesSearch = !query || title.includes(query) || desc.includes(query) || prod.category.includes(query);
    const matchesCategory = !selectedCategory || selectedCategory === 'all' || prod.category === selectedCategory;
    const matchesPrice = prod.price <= maxPrice;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header & Filter Bar Bento Container */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">
              {language === 'ar' ? 'تصنيفات ومنتجات StoreSteel' : 'StoreSteel Products Catalog'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'ar' ? 'تصفح أحدث تصاميم الديكور والاستيل بحسب الفئة والأبعاد والأسعار' : 'Browse luxury decor & steel furniture by category and budget'}
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'ar' ? 'بحث سريح...' : 'Quick search...'}
                className="w-full ps-9 pe-3 py-2 bg-slate-100 dark:bg-slate-800 text-xs rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
              !selectedCategory || selectedCategory === 'all'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {language === 'ar' ? 'جميع المنتجات' : 'All Products'}
          </button>

          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const name = language === 'ar' ? cat.nameAr : cat.nameEn;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        {/* Price Slider */}
        <div className="flex items-center gap-4 text-xs pt-2">
          <span className="font-bold text-slate-700 dark:text-slate-300">
            {language === 'ar' ? 'الحد الأقصى للسعر:' : 'Max Price:'} {maxPrice} SAR
          </span>
          <input
            type="range"
            min="100"
            max="3000"
            step="50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-48 accent-amber-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 p-12 rounded-3xl border border-slate-200 dark:border-slate-800 text-center text-slate-400 space-y-3">
          <Search className="w-10 h-10 mx-auto opacity-30" />
          <p className="text-sm font-bold">
            {language === 'ar' ? 'لم نجد منتجات تطابق شروط البحث' : 'No products found matching your search'}
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
              setMaxPrice(3000);
            }}
            className="px-4 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs"
          >
            {language === 'ar' ? 'إعادة ضبط الفلاتر' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((prod) => {
            const title = language === 'ar' ? prod.titleAr : prod.titleEn;
            return (
              <div
                key={prod.id}
                className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-md hover:shadow-xl transition duration-300 flex flex-col group"
              >
                <div
                  onClick={() => setSelectedProduct(prod)}
                  className="relative aspect-4/3 overflow-hidden cursor-pointer bg-slate-100 dark:bg-slate-950"
                >
                  <img
                    src={prod.images[0]}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(prod.id);
                    }}
                    className="absolute top-3 end-3 p-2 bg-white/90 dark:bg-slate-900/90 rounded-xl text-rose-500 shadow-sm hover:scale-110 transition"
                  >
                    <Heart className={`w-4 h-4 ${isInWishlist(prod.id) ? 'fill-rose-500' : ''}`} />
                  </button>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[10px] text-amber-600 dark:text-amber-400 font-bold mb-1">
                      <span>{prod.sellerName}</span>
                      <div className="flex items-center gap-1 text-amber-400">
                        <Star className="w-3 h-3 fill-amber-400" />
                        <span>{prod.rating}</span>
                      </div>
                    </div>

                    <h3
                      onClick={() => setSelectedProduct(prod)}
                      className="text-sm font-bold text-slate-900 dark:text-white mt-1 line-clamp-2 hover:text-amber-500 transition cursor-pointer"
                    >
                      {title}
                    </h3>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-lg font-black text-amber-600 dark:text-amber-400">
                        {prod.price} <span className="text-xs">SAR</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedProduct(prod)}
                        className="px-3 py-2 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
                      >
                        {language === 'ar' ? 'التفاصيل' : 'Details'}
                      </button>

                      <button
                        onClick={() => addToCart(prod)}
                        className="p-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-md transition cursor-pointer"
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
