import React from 'react';
import { useApp } from '../context/AppContext';
import { Gift, ExternalLink, Globe, Video, Facebook, Sparkles, X, Copy, Check } from 'lucide-react';

export const PromotedPartnerBanner: React.FC = () => {
  const {
    language,
    isPromotedModalOpen,
    setIsPromotedModalOpen,
    externalLinks,
    storeSettings
  } = useApp();

  const [copied, setCopied] = React.useState(false);
  const temuLink = externalLinks.find((l) => l.type === 'temu') || externalLinks[0];

  const handleCopyCode = () => {
    if (temuLink) {
      navigator.clipboard.writeText(temuLink.url);
    } else {
      navigator.clipboard.writeText('TEMUSPECIAL');
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getLinkIcon = (type: string) => {
    switch (type) {
      case 'wordpress':
        return <Globe className="w-5 h-5 text-blue-400" />;
      case 'tiktok':
        return <Video className="w-5 h-5 text-pink-400" />;
      case 'facebook':
        return <Facebook className="w-5 h-5 text-blue-500" />;
      case 'temu':
        return <Gift className="w-5 h-5 text-amber-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <>
      {/* Top Banner Strip */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 text-slate-950 px-4 py-2 text-xs sm:text-sm font-semibold flex items-center justify-between shadow-md">
        <div className="max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-slate-950 text-amber-400 text-xs px-2 py-0.5 rounded-full font-bold uppercase animate-pulse">
              {language === 'ar' ? 'عرض خاص' : 'SPECIAL DEAL'}
            </span>
            <span className="truncate">
              {language === 'ar' ? storeSettings.announcementAr : storeSettings.announcementEn}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPromotedModalOpen(true)}
              className="bg-slate-950 hover:bg-slate-900 text-amber-300 hover:text-amber-200 px-3 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Gift className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'ar' ? 'روابط العروض والشركاء' : 'Partner Deals & Links'}</span>
            </button>

            {temuLink && (
              <a
                href={temuLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-amber-50 text-slate-950 px-3 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
              >
                <span>{language === 'ar' ? 'افتح العرض المباشر' : 'Open Deal'}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Promoted Partner Modal */}
      {isPromotedModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 text-slate-100 shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto">
            {/* Ambient Lighting */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-amber-500/20 rounded-full blur-2xl pointer-events-none"></div>

            <button
              onClick={() => setIsPromotedModalOpen(false)}
              className="absolute top-4 left-4 text-slate-400 hover:text-white p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-amber-400">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  {language === 'ar' ? 'العروض الحصرية وروابط التواصل' : 'Exclusive Deals & Official Links'}
                </h3>
                <p className="text-xs text-slate-400">
                  {language === 'ar' ? 'روابط المتجر الرسمية والشركاء المعتمدين' : 'Official store pages and partner offer links'}
                </p>
              </div>
            </div>

            {/* Featured Promoted Link (Temu or First Link) */}
            {temuLink && (
              <div className="bg-gradient-to-br from-amber-500/15 via-slate-800 to-slate-900 p-5 rounded-2xl border border-amber-500/40 mb-6 shadow-inner">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 bg-amber-400 text-slate-950 font-bold text-xs rounded-full mb-1">
                      {language === 'ar' ? (temuLink.badgeAr || 'رابط ترويجي مميز') : (temuLink.badgeEn || 'Promoted Deal')}
                    </span>
                    <h4 className="text-lg font-extrabold text-amber-300">
                      {language === 'ar' ? temuLink.titleAr : temuLink.titleEn}
                    </h4>
                  </div>
                  <Gift className="w-8 h-8 text-amber-400 shrink-0" />
                </div>

                <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                  {language === 'ar'
                    ? 'استخدم هذا الرابط المباشر للاستفادة من أقوى العروض الحصرية والهدايا الإضافية المخصصة لعملاء StoreSteel.'
                    : 'Use this direct link to enjoy exclusive bonuses, discount gifts, and partner perks for StoreSteel shoppers.'}
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-2">
                  <div className="w-full sm:w-auto flex-1 bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-700 flex items-center justify-between text-xs text-slate-300 font-mono">
                    <span className="truncate">{temuLink.url}</span>
                    <button
                      onClick={handleCopyCode}
                      className="ms-2 text-amber-400 hover:text-amber-300 text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? (language === 'ar' ? 'تم النسخ' : 'Copied') : (language === 'ar' ? 'نسخ الرابط' : 'Copy Link')}</span>
                    </button>
                  </div>

                  <a
                    href={temuLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                  >
                    <span>{language === 'ar' ? 'الانتقال للرابط الآن' : 'Go To Offer'}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {/* Dynamic List of Official Platform Links */}
            <div className="space-y-2.5">
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {language === 'ar' ? 'منصات المتجر والروابط الخارجية' : 'Store Channels & External Links'}
              </h5>

              {externalLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 transition group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-700/50 rounded-lg">
                      {getLinkIcon(link.type)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white group-hover:text-amber-300 transition">
                          {language === 'ar' ? link.titleAr : link.titleEn}
                        </span>
                        {(link.badgeAr || link.badgeEn) && (
                          <span className="text-[10px] bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded font-bold">
                            {language === 'ar' ? link.badgeAr : link.badgeEn}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 truncate max-w-xs">{link.url}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white" />
                </a>
              ))}
            </div>

            <div className="mt-6 text-center">
              <button
                onClick={() => setIsPromotedModalOpen(false)}
                className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
              >
                {language === 'ar' ? 'إغلاق النافذة' : 'Close Window'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
