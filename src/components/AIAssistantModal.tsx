import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Send, Bot, User, X, Loader2, Lightbulb, Image } from 'lucide-react';

export const AIAssistantModal: React.FC = () => {
  const { language, isAiModalOpen, setIsAiModalOpen, products } = useApp();
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<
    { sender: 'ai' | 'user'; text: string; time: string }[]
  >([
    {
      sender: 'ai',
      text:
        language === 'ar'
          ? 'أهلاً بك! أنا مستشار StoreSteel الذكي للتصميم والديكور. كيف يمكنني مساعدتك في تنسيق الأثاث الاستيل والديكورات لمنزلك اليوم؟'
          : 'Welcome! I am the StoreSteel AI Decor & Interior Design Advisor. How can I assist with your furniture & metal styling today?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  if (!isAiModalOpen) return null;

  const handleSend = async () => {
    if (!prompt.trim() || loading) return;

    const userText = prompt.trim();
    const userTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages((prev) => [...prev, { sender: 'user', text: userText, time: userTime }]);
    setPrompt('');
    setLoading(true);

    try {
      // Simplified product context summary to send to AI server
      const productContext = products.map((p) => ({
        title: language === 'ar' ? p.titleAr : p.titleEn,
        price: `${p.price} SAR`,
        category: p.category,
        material: p.steelMaterialAr || p.steelMaterialEn
      }));

      const response = await fetch('/api/ai/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userText, language, productContext })
      });

      const data = await response.json();
      const aiReply =
        data.reply ||
        (language === 'ar'
          ? 'شكراً لاستفسارك! ننصح باختيار طاولات الاستيل الذهبي ذات الرخام الأبيض لإضفاء اتساع وفخامة على صالتك.'
          : 'Thanks for asking! We recommend golden steel tables with white marble for a spacious luxury feel.');

      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: aiReply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text:
            language === 'ar'
              ? 'تعتبر طاولات الاستيل المقاوم للصدأ 304 من أحدث صيحات الديكور المودرن وتتناسق بامتياز مع الألوان المحايدة والإضاءة الدافئة.'
              : 'Stainless steel 304 tables match modern neutral palettes and warm lighting perfectly.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    language === 'ar' ? 'ما هي أفضل طاولة ستيل لصالة صغيرة؟' : 'Best steel table for small living room?',
    language === 'ar' ? 'كيف أختار إضاءة تناسب اللوحات الجدارية؟' : 'How to match lighting with wall decor?',
    language === 'ar' ? 'ما فائدة الفولاذ الاستيل 304 في الأثاث؟' : 'Benefits of 304 Stainless Steel?'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full h-[600px] flex flex-col text-slate-100 shadow-2xl overflow-hidden relative">
        {/* Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-amber-500 to-amber-700 text-slate-950 rounded-2xl shadow-md">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white text-base">
                  {language === 'ar' ? 'مستشار StoreSteel الذكي' : 'StoreSteel AI Advisor'}
                </h3>
                <span className="text-[10px] bg-amber-500/20 text-amber-400 font-bold px-2 py-0.5 rounded-full border border-amber-500/30">
                  Gemini AI
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {language === 'ar' ? 'مساعدك الشخصي لتنسيق وتصميم الديكور' : 'Your personal interior design consultant'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAiModalOpen(false)}
            className="p-2 text-slate-400 hover:text-white rounded-full bg-slate-800 hover:bg-slate-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-900/60 no-scrollbar">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none'
                    : 'bg-slate-800 text-slate-200 border border-slate-700/80 rounded-tl-none whitespace-pre-line'
                }`}
              >
                <p>{msg.text}</p>
                <span
                  className={`block text-[10px] mt-1.5 ${
                    msg.sender === 'user' ? 'text-slate-900/70 text-end' : 'text-slate-400'
                  }`}
                >
                  {msg.time}
                </span>
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center shrink-0 border border-slate-700">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-amber-400 text-xs bg-slate-800/80 p-3 rounded-2xl w-fit border border-slate-700">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{language === 'ar' ? 'جارٍ تحليل الديكور والمنتجات المناسبة...' : 'Analyzing decor recommendations...'}</span>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 bg-slate-950/80 border-t border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
          {quickPrompts.map((qp, i) => (
            <button
              key={i}
              onClick={() => {
                setPrompt(qp);
              }}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-300 rounded-lg text-xs whitespace-nowrap transition cursor-pointer border border-slate-700"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={
              language === 'ar'
                ? 'اكتب سؤالك عن الديكور أو ابحث عن نصيحة أثاث...'
                : 'Ask AI about interior styling or steel decor...'
            }
            className="flex-1 px-4 py-2.5 bg-slate-900 text-slate-100 rounded-xl text-xs sm:text-sm border border-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500"
          />

          <button
            onClick={handleSend}
            disabled={!prompt.trim() || loading}
            className="p-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold rounded-xl transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
