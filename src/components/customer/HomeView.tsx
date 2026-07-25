import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import {
  Sparkles,
  Flame,
  ArrowLeft,
  ArrowRight,
  Star,
  ShoppingBag,
  Heart,
  Globe,
  Video,
  Facebook,
  Gift,
  ExternalLink,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Layers
} from 'lucide-react';

export const HomeView: React.FC = () => {
  const {
    language,
    products,
    categories,
    setSelectedProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setActiveTab,
    setIsAiModalOpen,
    setIsPromotedModalOpen,
    externalLinks
  } = useApp();

  // Flash sales countdown timer
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const featuredProducts = products.filter((p) => p.isFeatured);
  const flashSaleProducts = products.filter((p) => p.isFlashSale);

  return (
    <div className="space-y-10 pb-12 animate-fade-in">
      {/* Top Bento Grid Showcase (Hero + Flash Deals Tile + Promoted Partner Tile + AI Tile) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Bento Cell 1: Main Hero Showcase (Col-Span 12 / LG: 8) */}
        <section className="md:col-span-12 lg:col-span-8 relative rounded-[2rem] overflow-hidden bg-slate-900 text-white p-8 sm:p-12 border border-slate-800 shadow-2xl flex flex-col justify-between">
          {/* Steel Glow Lights */}
          <div className="absolute top-0 end-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 start-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold">
              <Sparkles className="w-4 h-4" />
              <span>
                {language === 'ar'
                  ? 'تشكيلة 2026 الحصرية - فخامة الأثاث الاستيل'
                  : 'Exclusive 2026 Collection - Steel Luxury'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
              {language === 'ar' ? (
                <>
                  أرقى تصاميم <span className="text-amber-400">الأثاث المعدني</span> والديكور العالي الجودة
                </>
              ) : (
                <>
                  Luxury <span className="text-amber-400">Steel & Metal</span> Furniture Craftsmanship
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              {language === 'ar'
                ? 'تصاميم مخصصة من الفولاذ الاستيل المقاوم للصدأ 304 مع طلاء PVD الملكي، طاولات قهوة رخامية، لوحات جدارية ليزر وإضاءة مودرن.'
                : 'Handcrafted stainless steel 304 tables, PVD gold finishes, marble tops, and laser-cut wall decor.'}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setActiveTab('categories')}
                className="px-6 py-3.5 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black rounded-2xl shadow-xl shadow-amber-500/20 flex items-center gap-2 transition transform active:scale-98 cursor-pointer text-sm"
              >
                <span>{language === 'ar' ? 'تصفح جميع المنتجات' : 'Explore All Products'}</span>
                {language === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setIsPromotedModalOpen(true)}
                className="px-5 py-3.5 bg-slate-800/90 hover:bg-slate-700 text-amber-300 border border-amber-500/40 rounded-2xl font-bold text-sm flex items-center gap-2 transition cursor-pointer"
              >
                <Gift className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>{language === 'ar' ? 'عرض خصم الشريك Temu' : 'Temu Partner Bonus'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Bento Cell 2: Flash Sales Live Timer & Featured Tile (Col-Span 12 / MD: 6 / LG: 4) */}
        <section className="md:col-span-6 lg:col-span-4 bg-gradient-to-br from-amber-500/15 via-slate-900 to-slate-950 border border-amber-500/30 rounded-[2rem] p-6 text-white shadow-xl flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 bg-rose-500 text-white rounded-2xl shadow-md animate-pulse">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-white">
                  {language === 'ar' ? 'عروض الفلاش السريعة' : 'Flash Sale'}
                </h3>
                <span className="text-[10px] text-amber-300">
                  {language === 'ar' ? 'خصومات تصل إلى 35%' : 'Up to 35% discount'}
                </span>
              </div>
            </div>

            {/* Countdown Badge */}
            <div className="flex items-center gap-1 font-mono text-xs font-bold bg-slate-900 px-3 py-1.5 rounded-xl border border-amber-500/30">
              <span className="text-amber-400">{String(timeLeft.hours).padStart(2, '0')}</span>
              <span>:</span>
              <span className="text-amber-400">{String(timeLeft.minutes).padStart(2, '0')}</span>
              <span>:</span>
              <span className="text-amber-400">{String(timeLeft.seconds).padStart(2, '0')}</span>
            </div>
          </div>

          {/* Quick Flash Sale Highlight Card */}
          {flashSaleProducts[0] && (
            <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-3">
              <div className="relative aspect-4/3 rounded-xl overflow-hidden">
                <img
                  src={flashSaleProducts[0].images[0]}
                  alt="flash"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 start-2 px-2 py-0.5 bg-rose-500 text-white font-black text-[9px] rounded-full">
                  35% OFF
                </span>
              </div>

              <div>
                <h4 className="text-xs font-bold text-white line-clamp-1">
                  {language === 'ar' ? flashSaleProducts[0].titleAr : flashSaleProducts[0].titleEn}
                </h4>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm font-black text-amber-400">
                    {flashSaleProducts[0].price} SAR
                  </span>
                  <button
                    onClick={() => addToCart(flashSaleProducts[0])}
                    className="px-3 py-1.5 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs hover:bg-amber-400 transition"
                  >
                    {language === 'ar' ? 'إضافة للسلة' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Bento Cell 3: Official Partner Links & Referral Deals Tile (Col-Span 12 / MD: 6 / LG: 4) */}
        <section className="md:col-span-6 lg:col-span-4 bg-indigo-950/80 dark:bg-indigo-950/60 border border-indigo-500/30 rounded-[2rem] p-6 text-white shadow-xl flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-indigo-500/20 pb-3">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-indigo-400" />
              <h3 className="text-base font-bold text-white">
                {language === 'ar' ? 'منصات المتجر الرسمية' : 'Official Channels'}
              </h3>
            </div>
            <a
              href="https://temu.to/k/e9n8ff7hqdr"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 bg-amber-500 text-slate-950 text-[10px] font-black rounded-lg flex items-center gap-1 shadow-sm"
            >
              <Gift className="w-3 h-3" />
              <span>Temu Deal</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <a
              href="https://httpsmatjardecorationcomcomm1.wordpress.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-indigo-500/20 flex flex-col justify-between transition group"
            >
              <Globe className="w-4 h-4 text-blue-400 group-hover:scale-110 transition" />
              <span className="font-bold text-[11px] text-white mt-2 truncate">WordPress Site</span>
            </a>

            <a
              href="https://www.tiktok.com/@dragonne7ui?_r=1&_t=ZS-98Kk6vIPeqH"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-indigo-500/20 flex flex-col justify-between transition group"
            >
              <Video className="w-4 h-4 text-pink-400 group-hover:scale-110 transition" />
              <span className="font-bold text-[11px] text-white mt-2 truncate">TikTok Channel</span>
            </a>

            <a
              href="https://www.facebook.com/marketplace/profile/100001514029264/?ref=permalink&mibextid=dXMIcH"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-indigo-500/20 flex flex-col justify-between transition group"
            >
              <Facebook className="w-4 h-4 text-blue-500 group-hover:scale-110 transition" />
              <span className="font-bold text-[11px] text-white mt-2 truncate">FB Marketplace</span>
            </a>

            <a
              href="https://temu.to/k/e9n8ff7hqdr"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 flex flex-col justify-between transition group"
            >
              <Gift className="w-4 h-4 text-amber-400 group-hover:scale-110 transition" />
              <span className="font-bold text-[11px] text-amber-300 mt-2 truncate">Temu Partner</span>
            </a>
          </div>
        </section>

        {/* Bento Cell 4: AI Decor Advisor Callout Banner (Col-Span 12 / LG: 8) */}
        <section className="md:col-span-12 lg:col-span-8 bg-gradient-to-r from-amber-500 via-amber-600 to-slate-950 text-slate-950 p-6 sm:p-8 rounded-[2rem] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-slate-950 bg-white/30 px-3 py-1 rounded-full w-fit">
              <Sparkles className="w-4 h-4" />
              <span>StoreSteel AI Consultant</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black leading-tight text-slate-950">
              {language === 'ar'
                ? 'محتار في اختيار أبعاد وطاولة الاستيل المناسبة لصالتك؟'
                : 'Unsure which steel table or decor fits your space?'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-900/90 font-medium">
              {language === 'ar'
                ? 'استشر مساعد الذكاء الاصطناعي الخاص بمتجرنا للحصول على نصائح فورية مجانية وتنسيق رائع للألوان!'
                : 'Consult our AI Interior Decor Advisor for instant customized recommendations!'}
            </p>
          </div>

          <button
            onClick={() => setIsAiModalOpen(true)}
            className="px-6 py-3.5 bg-slate-950 hover:bg-slate-900 text-amber-400 font-bold text-sm rounded-2xl shadow-2xl transition transform active:scale-95 shrink-0 cursor-pointer flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin-slow" />
            <span>{language === 'ar' ? 'افتح مستشار الديكور الآن' : 'Launch AI Advisor'}</span>
          </button>
        </section>
      </div>

      {/* Categories Bento Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              {language === 'ar' ? 'تصنيفات المنتجات' : 'Browse Categories'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'ar' ? 'اختر القسم الذي يناسب احتياجات ديكورك' : 'Select category to explore tailored steel products'}
            </p>
          </div>

          <button
            onClick={() => setActiveTab('categories')}
            className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>{language === 'ar' ? 'عرض الكل' : 'View All'}</span>
            {language === 'ar' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => {
            const catName = language === 'ar' ? cat.nameAr : cat.nameEn;
            return (
              <div
                key={cat.id}
                onClick={() => {
                  setActiveTab('categories');
                }}
                className="group relative rounded-[2rem] overflow-hidden aspect-4/3 cursor-pointer border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl transition"
              >
                <img
                  src={cat.image}
                  alt={catName}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent flex flex-col justify-end p-4">
                  <span className="text-xs font-bold text-white group-hover:text-amber-300 transition">
                    {catName}
                  </span>
                  <span className="text-[10px] text-slate-300 font-medium">
                    {cat.itemCount} {language === 'ar' ? 'منتج' : 'items'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Products Bento Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              {language === 'ar' ? 'المنتجات الأكثر مبيعاً وفخامة' : 'Featured Luxury Products'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'ar' ? 'منتجات ممتازة معتمدة بضمان الاستيل المقاوم للصدأ' : 'Top rated steel furniture and interior accents'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((prod) => {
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

                <div className="p-5 flex-1 flex flex-col justify-between">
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
                        className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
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
      </section>
    </div>
  );
};
