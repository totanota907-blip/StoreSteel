import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Sparkles, ArrowRight, ArrowLeft, ShoppingBag, Layers, ExternalLink } from 'lucide-react';

export const SplashScreen: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  const { language, setLanguage } = useApp();

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white p-6 overflow-hidden">
      {/* Background Animated Gradient Mesh */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500 via-slate-800 to-slate-950"></div>
      
      {/* Steel Texture Dots */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

      <div className="relative z-10 max-w-lg w-full text-center space-y-8 animate-fade-in">
        {/* Brand Steel Emblem */}
        <div className="inline-flex items-center justify-center p-4 bg-gradient-to-br from-slate-800 via-slate-900 to-amber-950 rounded-3xl border border-amber-500/30 shadow-2xl shadow-amber-500/10">
          <div className="w-20 h-20 bg-gradient-to-br from-amber-400 via-amber-600 to-slate-800 rounded-2xl flex items-center justify-center shadow-inner relative overflow-hidden">
            <span className="text-4xl font-extrabold tracking-widest text-slate-950">SS</span>
            <div className="absolute -inset-x-full top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 animate-pulse"></div>
          </div>
        </div>

        <div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
            Store<span className="text-amber-400">Steel</span>
          </h1>
          <p className="mt-3 text-lg text-slate-300 font-medium">
            {language === 'ar'
              ? 'المنصة الأولى لديكورات الأثاث المعدني والفولاذ العصري والمنتجات الفاخرة'
              : 'The Premier Platform for Modern Metal Decor & Steel Crafts'}
          </p>
        </div>

        {/* Feature Badges */}
        <div className="grid grid-cols-3 gap-3 py-4 border-y border-slate-800">
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col items-center">
            <ShieldCheck className="w-6 h-6 text-amber-400 mb-1" />
            <span className="text-xs text-slate-300 font-medium">
              {language === 'ar' ? 'استيل 304 أصلي' : 'Pure Steel 304'}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col items-center">
            <Sparkles className="w-6 h-6 text-amber-400 mb-1" />
            <span className="text-xs text-slate-300 font-medium">
              {language === 'ar' ? 'تصاميم حصريّة' : 'Exclusive Designs'}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col items-center">
            <ShoppingBag className="w-6 h-6 text-amber-400 mb-1" />
            <span className="text-xs text-slate-300 font-medium">
              {language === 'ar' ? 'توصيل وتتبع' : 'Fast Shipping'}
            </span>
          </div>
        </div>

        {/* Language Selection Toggle */}
        <div className="flex justify-center items-center gap-3">
          <button
            onClick={() => setLanguage('ar')}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
              language === 'ar'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            العربية (RTL)
          </button>
          <button
            onClick={() => setLanguage('en')}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
              language === 'en'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            English (LTR)
          </button>
        </div>

        {/* Start Shopping CTA */}
        <button
          onClick={onStart}
          className="w-full py-4 px-6 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-lg font-bold rounded-2xl shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 transform transition active:scale-98 cursor-pointer"
        >
          <span>{language === 'ar' ? 'دخول المتجر واستكشاف المنتجات' : 'Enter Store & Explore'}</span>
          {language === 'ar' ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
        </button>

        <p className="text-xs text-slate-500">
          StoreSteel &copy; 2026 - Official Decor & Furniture App
        </p>
      </div>
    </div>
  );
};
