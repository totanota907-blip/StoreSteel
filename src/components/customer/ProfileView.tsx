import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, MapPin, Phone, Mail, ShieldCheck, Heart, Package, Moon, Sun, Globe, Save } from 'lucide-react';

export const ProfileView: React.FC = () => {
  const {
    language,
    setLanguage,
    theme,
    toggleTheme,
    currentUser,
    updateUserProfile,
    orders,
    wishlist,
    setActiveTab
  } = useApp();

  const [name, setName] = useState(currentUser.name || '');
  const [email, setEmail] = useState(currentUser.email || '');
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [address, setAddress] = useState(currentUser.address || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name, email, phone, address });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950 p-6 sm:p-8 rounded-3xl border border-slate-800 text-white shadow-xl flex flex-col sm:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-2xl bg-amber-500 text-slate-950 font-black text-2xl flex items-center justify-center shadow-lg shrink-0">
          {currentUser.name.charAt(0) || 'S'}
        </div>

        <div className="flex-1 text-center sm:text-start space-y-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h1 className="text-2xl font-black text-white">{currentUser.name}</h1>
            <span className="bg-amber-500/20 text-amber-400 text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-500/30">
              {language === 'ar' ? 'عضو مميز' : 'VIP Shopper'}
            </span>
          </div>
          <p className="text-xs text-slate-400">{currentUser.email}</p>
          <p className="text-[11px] text-slate-500">{language === 'ar' ? `تاريخ الانضمام: ${currentUser.createdAt}` : `Member since ${currentUser.createdAt}`}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('tracking')}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs rounded-xl border border-slate-700 flex items-center gap-1.5 transition"
          >
            <Package className="w-4 h-4" />
            <span>{orders.length} {language === 'ar' ? 'طلب' : 'Orders'}</span>
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-rose-400 font-bold text-xs rounded-xl border border-slate-700 flex items-center gap-1.5 transition"
          >
            <Heart className="w-4 h-4" />
            <span>{wishlist.length} {language === 'ar' ? 'مفضلة' : 'Wishlist'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Account Details Form */}
        <div className="md:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <User className="w-4 h-4 text-amber-500" />
            <span>{language === 'ar' ? 'تعديل البيانات الشخصية' : 'Personal Profile Settings'}</span>
          </h2>

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'ar' ? 'الاسم بالكامل:' : 'Full Name:'}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'ar' ? 'البريد الإلكتروني:' : 'Email Address:'}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'ar' ? 'رقم الجوال للتوصيل:' : 'Phone Number:'}
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'ar' ? 'العنوان الافتراضي للتوصيل:' : 'Default Shipping Address:'}
              </label>
              <textarea
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{savedSuccess ? (language === 'ar' ? 'تم حفظ البيانات!' : 'Saved Successfully!') : (language === 'ar' ? 'حفظ التغييرات' : 'Save Changes')}</span>
            </button>
          </form>
        </div>

        {/* Preferences & App Settings */}
        <div className="md:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <Globe className="w-4 h-4 text-amber-500" />
              <span>{language === 'ar' ? 'تفضيلات التطبيق' : 'App Preferences'}</span>
            </h2>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white block">
                    {language === 'ar' ? 'لغة التطبيق' : 'Language'}
                  </span>
                  <span className="text-slate-400 text-[10px]">
                    {language === 'ar' ? 'العربية (RTL)' : 'English (LTR)'}
                  </span>
                </div>

                <button
                  onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                  className="px-3 py-1.5 bg-amber-500 text-slate-950 font-bold rounded-xl"
                >
                  {language === 'ar' ? 'تغيير إلى English' : 'Switch to العربي'}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white block">
                    {language === 'ar' ? 'المظهر والوضع' : 'Theme Mode'}
                  </span>
                  <span className="text-slate-400 text-[10px]">
                    {theme === 'light' ? 'الوضع النهاري' : 'الوضع الليلي'}
                  </span>
                </div>

                <button
                  onClick={toggleTheme}
                  className="p-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl font-bold"
                >
                  {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
