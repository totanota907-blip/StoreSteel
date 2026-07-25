import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Search,
  ShoppingBag,
  Heart,
  Bell,
  Sparkles,
  Sun,
  Moon,
  Globe,
  UserCheck,
  Store,
  ShieldAlert,
  MapPin,
  Flame,
  LayoutGrid,
  Home,
  User as UserIcon,
  MessageSquare
} from 'lucide-react';
import { PromotedPartnerBanner } from './PromotedPartnerBanner';

export const Header: React.FC = () => {
  const {
    language,
    setLanguage,
    theme,
    toggleTheme,
    role,
    setRole,
    activeTab,
    setActiveTab,
    cart,
    wishlist,
    notifications,
    searchQuery,
    setSearchQuery,
    setIsAiModalOpen,
    setIsNotificationModalOpen,
    setIsChatModalOpen,
    setIsPromotedModalOpen
  } = useApp();

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const unreadNotifs = notifications.filter((n) => !n.isRead).length;

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      {/* Top Promoted Deals Strip */}
      <PromotedPartnerBanner />

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <button
            onClick={() => {
              setActiveTab('home');
              setRole('customer');
            }}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-slate-900 flex items-center justify-center text-slate-950 font-black text-xl shadow-md shadow-amber-500/20 group-hover:scale-105 transition transform">
              SS
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                  Store<span className="text-amber-500">Steel</span>
                </span>
                <span className="text-[10px] bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold px-1.5 py-0.5 rounded border border-amber-500/20">
                  304
                </span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                {language === 'ar' ? 'متجر الديكور والأثاث الفاخر' : 'Luxury Decor & Furniture'}
              </p>
            </div>
          </button>

          {/* Role Switcher Selector (Customer / Seller / Admin) */}
          <div className="hidden md:flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs font-bold">
            <button
              onClick={() => {
                setRole('customer');
                setActiveTab('home');
              }}
              className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer ${
                role === 'customer'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'متجر العميل' : 'Customer Store'}</span>
            </button>

            <button
              onClick={() => {
                setRole('seller');
                setActiveTab('seller-dashboard');
              }}
              className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer ${
                role === 'seller'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'لوحة البائع' : 'Seller Portal'}</span>
            </button>

            <button
              onClick={() => {
                setRole('admin');
                setActiveTab('admin-dashboard');
              }}
              className={`px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer ${
                role === 'admin'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'لوحة الإدارة' : 'Admin Panel'}</span>
            </button>
          </div>

          {/* Search Bar (Centered on Large screens) */}
          {role === 'customer' && (
            <div className="hidden sm:flex flex-1 max-w-md mx-2 relative">
              <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'categories') setActiveTab('categories');
                }}
                placeholder={
                  language === 'ar'
                    ? 'ابحث عن طاولات استيل، أرفف، إضاءة، ديكور جداري...'
                    : 'Search steel tables, shelves, wall decor...'
                }
                className="w-full ps-9 pe-4 py-2 text-xs sm:text-sm bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>
          )}

          {/* Actions & Utilities */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* AI Advisor Launcher Button */}
            <button
              onClick={() => setIsAiModalOpen(true)}
              className="px-3 py-2 bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30 rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-amber-500/30 transition cursor-pointer shadow-sm"
              title={language === 'ar' ? 'مساعد الذكاء الاصطناعي للديكور' : 'AI Interior Advisor'}
            >
              <Sparkles className="w-4 h-4 text-amber-500 animate-spin-slow" />
              <span className="hidden lg:inline">
                {language === 'ar' ? 'مستشار الديكور AI' : 'AI Advisor'}
              </span>
            </button>

            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer"
              title={language === 'ar' ? 'Switch to English' : 'التحويل للعربية'}
            >
              <Globe className="w-4 h-4 text-amber-500" />
              <span className="uppercase">{language === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition cursor-pointer"
              title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            >
              {theme === 'light' ? <Moon className="w-4 h-4 text-slate-700" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>

            {role === 'customer' && (
              <>
                {/* Chat Modal Trigger */}
                <button
                  onClick={() => setIsChatModalOpen(true)}
                  className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative transition cursor-pointer"
                  title={language === 'ar' ? 'الدردشة المباشرة مع البائع' : 'Live Seller Chat'}
                >
                  <MessageSquare className="w-4 h-4" />
                </button>

                {/* Notifications Bell */}
                <button
                  onClick={() => setIsNotificationModalOpen(true)}
                  className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative transition cursor-pointer"
                  title={language === 'ar' ? 'الإشعارات' : 'Notifications'}
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotifs > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full ring-2 ring-white dark:ring-slate-900 animate-ping"></span>
                  )}
                </button>

                {/* Wishlist */}
                <button
                  onClick={() => setActiveTab('wishlist')}
                  className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative transition cursor-pointer"
                  title={language === 'ar' ? 'المفضلة' : 'Wishlist'}
                >
                  <Heart className="w-4 h-4" />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {wishlist.length}
                    </span>
                  )}
                </button>

                {/* Shopping Cart Drawer Trigger */}
                <button
                  onClick={() => setActiveTab('cart')}
                  className="px-3 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-amber-500/20 transition cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{language === 'ar' ? 'السلة' : 'Cart'}</span>
                  {cartCount > 0 && (
                    <span className="bg-slate-950 text-amber-400 px-1.5 py-0.2 text-[10px] rounded-full font-bold ms-1">
                      {cartCount}
                    </span>
                  )}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Mobile Search input */}
        {role === 'customer' && (
          <div className="mt-3 sm:hidden relative">
            <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== 'categories') setActiveTab('categories');
              }}
              placeholder={
                language === 'ar'
                  ? 'ابحث في منتجات StoreSteel...'
                  : 'Search StoreSteel products...'
              }
              className="w-full ps-9 pe-4 py-2 text-xs bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none"
            />
          </div>
        )}

        {/* Mobile Role Switcher */}
        <div className="mt-2.5 flex md:hidden items-center justify-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold">
          <button
            onClick={() => {
              setRole('customer');
              setActiveTab('home');
            }}
            className={`flex-1 py-1 rounded-lg text-center transition ${
              role === 'customer' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-500'
            }`}
          >
            {language === 'ar' ? 'المتجر' : 'Store'}
          </button>
          <button
            onClick={() => {
              setRole('seller');
              setActiveTab('seller-dashboard');
            }}
            className={`flex-1 py-1 rounded-lg text-center transition ${
              role === 'seller' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-500'
            }`}
          >
            {language === 'ar' ? 'لوحة البائع' : 'Seller'}
          </button>
          <button
            onClick={() => {
              setRole('admin');
              setActiveTab('admin-dashboard');
            }}
            className={`flex-1 py-1 rounded-lg text-center transition ${
              role === 'admin' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-500'
            }`}
          >
            {language === 'ar' ? 'الإدارة' : 'Admin'}
          </button>
        </div>
      </div>

      {/* Navigation Links Row (Customer Role) */}
      {role === 'customer' && (
        <div className="border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50 text-xs font-semibold overflow-x-auto no-scrollbar">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 py-2 whitespace-nowrap">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex items-center gap-1.5 transition cursor-pointer ${
                activeTab === 'home'
                  ? 'text-amber-600 dark:text-amber-400 font-bold border-b-2 border-amber-500 pb-0.5'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'الرئيسية' : 'Home'}</span>
            </button>

            <button
              onClick={() => setActiveTab('categories')}
              className={`flex items-center gap-1.5 transition cursor-pointer ${
                activeTab === 'categories'
                  ? 'text-amber-600 dark:text-amber-400 font-bold border-b-2 border-amber-500 pb-0.5'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'جميع التصنيفات' : 'Categories'}</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('categories');
                setSearchQuery('flash');
              }}
              className="flex items-center gap-1 text-rose-500 hover:text-rose-600 font-bold transition cursor-pointer"
            >
              <Flame className="w-3.5 h-3.5 animate-bounce" />
              <span>{language === 'ar' ? 'عروض الفلاش' : 'Flash Deals'}</span>
            </button>

            <button
              onClick={() => setActiveTab('tracking')}
              className={`flex items-center gap-1.5 transition cursor-pointer ${
                activeTab === 'tracking'
                  ? 'text-amber-600 dark:text-amber-400 font-bold border-b-2 border-amber-500 pb-0.5'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'تتبع الطلبات' : 'Track Order'}</span>
            </button>

            <button
              onClick={() => setIsPromotedModalOpen(true)}
              className="text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 font-bold cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'روابط المتجر والشركاء' : 'Store & Partner Links'}</span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-1.5 transition cursor-pointer ${
                activeTab === 'profile'
                  ? 'text-amber-600 dark:text-amber-400 font-bold border-b-2 border-amber-500 pb-0.5'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <UserIcon className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'الملف الشخصي' : 'Profile'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
