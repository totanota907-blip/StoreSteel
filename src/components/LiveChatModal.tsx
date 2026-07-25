import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MessageSquare, Send, User, X, CheckCheck, Store } from 'lucide-react';

export const LiveChatModal: React.FC = () => {
  const { language, isChatModalOpen, setIsChatModalOpen, chatMessages, sendChatMessage } = useApp();
  const [text, setText] = useState('');

  if (!isChatModalOpen) return null;

  const handleSend = () => {
    if (!text.trim()) return;
    sendChatMessage(text.trim(), 'user');
    setText('');

    // Simulate auto response from Seller
    setTimeout(() => {
      sendChatMessage(
        language === 'ar'
          ? 'شكراً لتواصلك معنا! قام مسؤول المبيعات باستلام استفسارك وسيعاود الرد عليك بالتفاصيل.'
          : 'Thank you for messaging! Our sales representative will follow up with you shortly.',
        'seller'
      );
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full h-[550px] flex flex-col text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500 text-slate-950 rounded-2xl font-bold">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-white">
                {language === 'ar' ? 'الدردشة المباشرة مع البائع' : 'Live Seller Chat'}
              </h3>
              <p className="text-[11px] text-amber-400 font-medium">
                StoreSteel Official Support & Sales
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsChatModalOpen(false)}
            className="p-1.5 text-slate-400 hover:text-white rounded-full bg-slate-800 hover:bg-slate-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Log */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 dark:bg-slate-950/50">
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender !== 'user' && (
                <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                  SS
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-tl-none shadow-sm'
                }`}
              >
                <div className="font-bold mb-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                  {msg.senderName}
                </div>
                <p>{msg.text}</p>
                <div className="flex items-center justify-end gap-1 mt-1 text-[9px] opacity-70">
                  <span>{msg.timestamp}</span>
                  <CheckCheck className="w-3 h-3 text-blue-500" />
                </div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Preset quick questions */}
        <div className="p-2 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => sendChatMessage(language === 'ar' ? 'هل تتوفر خدمة الشحن لكافة المدن؟' : 'Is shipping available to all cities?', 'user')}
            className="px-2.5 py-1 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs whitespace-nowrap border border-slate-200 dark:border-slate-700 hover:border-amber-500"
          >
            {language === 'ar' ? 'تكلفة ومواعيد الشحن؟' : 'Shipping time & cost?'}
          </button>
          <button
            onClick={() => sendChatMessage(language === 'ar' ? 'هل الطاولات مصنعة من الاستيل 304؟' : 'Are tables made of 304 steel?', 'user')}
            className="px-2.5 py-1 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs whitespace-nowrap border border-slate-200 dark:border-slate-700 hover:border-amber-500"
          >
            {language === 'ar' ? 'ضمان جودة الاستيل 304؟' : '304 Steel Warranty?'}
          </button>
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={
              language === 'ar'
                ? 'اكتب رسالتك للبائع مباشرة...'
                : 'Type your message to the seller...'
            }
            className="flex-1 px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-xl text-xs border border-slate-200 dark:border-slate-700 focus:outline-none"
          />

          <button
            onClick={handleSend}
            disabled={!text.trim()}
            className="p-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold rounded-xl transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
