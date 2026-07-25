import React from 'react';
import { useApp } from '../context/AppContext';
import { ExternalLink, Globe, Video, Facebook, Gift, ShieldCheck, Truck, Headphones, RotateCcw } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, externalLinks, setIsPromotedModalOpen } = useApp();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-12 pb-8 mt-16 transition-colors">
      {/* Guarantees Bar */}
      <div className="max-w-7xl mx-auto px-4 pb-10 border-b border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div className="flex flex-col items-center">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-2xl mb-3">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-bold text-white">
            {language === 'ar' ? 'استيل نقي 304 معتمد' : 'Certified 304 Steel'}
          </h4>
          <p className="text-xs text-slate-400 mt-1">
            {language === 'ar' ? 'ضمان ضد الصدأ والتآكل مدى الحياة' : 'Lifetime anti-rust warranty'}
          </p>
        </div>

        <div className="flex flex-col items-center">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-2xl mb-3">
            <Truck className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-bold text-white">
            {language === 'ar' ? 'شحن وتوصيل آمن' : 'Safe Shipping'}
          </h4>
          <p className="text-xs text-slate-400 mt-1">
            {language === 'ar' ? 'تغليف آمن ضد الكسر وخدمة تتبع' : 'Break-proof packaging & tracking'}
          </p>
        </div>

        <div className="flex flex-col items-center">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-2xl mb-3">
            <RotateCcw className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-bold text-white">
            {language === 'ar' ? 'استرجاع وسلس' : 'Easy Returns'}
          </h4>
          <p className="text-xs text-slate-400 mt-1">
            {language === 'ar' ? 'إمكانية الاستبدال والاسترجاع خلال 14 يوماً' : '14-day easy returns policy'}
          </p>
        </div>

        <div className="flex flex-col items-center">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-2xl mb-3">
            <Headphones className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-bold text-white">
            {language === 'ar' ? 'دعم متواصل 24/7' : '24/7 Support'}
          </h4>
          <p className="text-xs text-slate-400 mt-1">
            {language === 'ar' ? 'خدمة عملاء ودردشة مباشرة مع البائع' : 'Dedicated customer chat support'}
          </p>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-black text-lg">
              SS
            </div>
            <span className="text-2xl font-black text-white tracking-tight">
              Store<span className="text-amber-400">Steel</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {language === 'ar'
              ? 'متجر StoreSteel هو الوجهة الرائدة لأرقى تصاميم الأثاث والديكور المعدني والاستيل، يجمع بين متانة الفولاذ ولمسات الفخامة الحديثة.'
              : 'StoreSteel is the premier destination for luxury steel furniture and modern interior decor.'}
          </p>
          <div className="pt-2">
            <button
              onClick={() => setIsPromotedModalOpen(true)}
              className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-xs font-bold rounded-xl flex items-center gap-2 hover:from-amber-400 hover:to-amber-500 transition cursor-pointer shadow-md"
            >
              <Gift className="w-4 h-4" />
              <span>{language === 'ar' ? 'عروض الشركاء ورابط Temu' : 'Partner Deals & Temu'}</span>
            </button>
          </div>
        </div>

        {/* Official Social & Partner Links (Requested) */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">
            {language === 'ar' ? 'المواقع وصفحات التواصل' : 'Official Channels'}
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <a
                href="https://httpsmatjardecorationcomcomm1.wordpress.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 flex items-center gap-2 transition"
              >
                <Globe className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span className="truncate">
                  {language === 'ar' ? 'الموقع الرسمي (WordPress)' : 'Official Website'}
                </span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </li>
            <li>
              <a
                href="https://www.tiktok.com/@dragonne7ui?_r=1&_t=ZS-98Kk6vIPeqH"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 flex items-center gap-2 transition"
              >
                <Video className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                <span>TikTok (@dragonne7ui)</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/marketplace/profile/100001514029264/?ref=permalink&mibextid=dXMIcH"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 flex items-center gap-2 transition"
              >
                <Facebook className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span>Facebook Marketplace</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </li>
            <li>
              <a
                href="https://temu.to/k/e9n8ff7hqdr"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 flex items-center gap-2 font-bold text-amber-300 transition"
              >
                <Gift className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Temu Promoted Referral Offer</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </li>
          </ul>
        </div>

        {/* Quick Product Categories */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">
            {language === 'ar' ? 'تصنيفات الديكور' : 'Decor Categories'}
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>{language === 'ar' ? 'أثاث معدني وطاولات استيل 304' : 'Metal & Steel Tables'}</li>
            <li>{language === 'ar' ? 'ديكورات جدارية ومرئيات ليزر' : 'Laser Cut Wall Art'}</li>
            <li>{language === 'ar' ? 'إضاءة ودلايات مودرن' : 'Modern Pendant Lights'}</li>
            <li>{language === 'ar' ? 'منظمات ورفوف مكتبية' : 'Steel Shelves & Racks'}</li>
            <li>{language === 'ar' ? 'مرايا وقواعد فاخرة' : 'Arched Steel Mirrors'}</li>
          </ul>
        </div>

        {/* Mobile App Downloads & Payment Options */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">
            {language === 'ar' ? 'حمل تطبيق StoreSteel' : 'Download Mobile App'}
          </h4>
          <p className="text-xs text-slate-400">
            {language === 'ar'
              ? 'تطبيق متوافق مع نظامي Android و iOS لمتابعة طلباتك بلمسة واحدة.'
              : 'Available for Android and iOS devices.'}
          </p>

          <div className="flex flex-col gap-2 pt-1">
            <button
              onClick={() => alert(language === 'ar' ? 'التطبيق جاهز للتحميل عبر Google Play!' : 'App ready on Google Play!')}
              className="px-4 py-2.5 bg-slate-900 border border-slate-700 hover:border-amber-500/50 rounded-xl text-xs font-semibold flex items-center justify-between text-slate-200 cursor-pointer transition"
            >
              <span>Google Play (Android)</span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold">APK Ready</span>
            </button>

            <button
              onClick={() => alert(language === 'ar' ? 'التطبيق جاهز للتحميل عبر App Store!' : 'App ready on App Store!')}
              className="px-4 py-2.5 bg-slate-900 border border-slate-700 hover:border-amber-500/50 rounded-xl text-xs font-semibold flex items-center justify-between text-slate-200 cursor-pointer transition"
            >
              <span>App Store (iPhone)</span>
              <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-bold">iOS Ready</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto px-4 pt-6 border-t border-slate-800/80 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>
          &copy; 2026 StoreSteel. All rights reserved. {language === 'ar' ? 'جميع الحقوق محفوظة لمتجر StoreSteel.' : ''}
        </p>
        <div className="flex items-center gap-4 text-slate-400 text-[11px]">
          <span>{language === 'ar' ? 'الدفع عند الاستلام COD' : 'COD Available'}</span>
          <span>&bull;</span>
          <span>{language === 'ar' ? 'مدى و فيزا وآبل باي' : 'Mada / Visa / ApplePay'}</span>
        </div>
      </div>
    </footer>
  );
};
