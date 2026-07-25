import React from 'react';
import { useApp } from '../context/AppContext';
import { Bell, X, ExternalLink, Check, Gift, PackageCheck, Info } from 'lucide-react';

export const NotificationsModal: React.FC = () => {
  const {
    language,
    isNotificationModalOpen,
    setIsNotificationModalOpen,
    notifications,
    markNotificationAsRead
  } = useApp();

  if (!isNotificationModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full max-h-[500px] flex flex-col text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-500 text-slate-950 rounded-xl">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">
                {language === 'ar' ? 'مركز الإشعارات' : 'Notifications'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'ar' ? 'تحديثات الطلبات والعروض الحصرية' : 'Order updates & promotional alerts'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsNotificationModalOpen(false)}
            className="p-1.5 text-slate-400 hover:text-white rounded-full bg-slate-800 hover:bg-slate-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {notifications.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <Bell className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p className="text-xs">{language === 'ar' ? 'لا توجد إشعارات حالياً' : 'No notifications yet'}</p>
            </div>
          ) : (
            notifications.map((item) => (
              <div
                key={item.id}
                onClick={() => markNotificationAsRead(item.id)}
                className={`p-3.5 rounded-2xl border transition relative cursor-pointer ${
                  !item.isRead
                    ? 'bg-amber-500/10 border-amber-500/30 dark:bg-amber-500/5'
                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800'
                }`}
              >
                {!item.isRead && (
                  <span className="absolute top-3 end-3 w-2 h-2 bg-amber-500 rounded-full"></span>
                )}

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-amber-500 shrink-0">
                    {item.type === 'order' ? (
                      <PackageCheck className="w-4 h-4" />
                    ) : item.type === 'promo' ? (
                      <Gift className="w-4 h-4" />
                    ) : (
                      <Info className="w-4 h-4" />
                    )}
                  </div>

                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                      {language === 'ar' ? item.titleAr : item.titleEn}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                      {language === 'ar' ? item.messageAr : item.messageEn}
                    </p>

                    <div className="flex items-center justify-between mt-2 text-[10px] text-slate-400">
                      <span>{item.timestamp}</span>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-amber-500 font-bold flex items-center gap-1 hover:underline"
                        >
                          <span>{language === 'ar' ? 'فتح العرض' : 'Open Link'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-3 bg-slate-100 dark:bg-slate-950 text-center border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setIsNotificationModalOpen(false)}
            className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
          >
            {language === 'ar' ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
