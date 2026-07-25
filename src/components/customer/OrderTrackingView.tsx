import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Order } from '../../types';
import {
  PackageCheck,
  Truck,
  MapPin,
  Clock,
  Phone,
  CheckCircle2,
  AlertCircle,
  Navigation,
  RefreshCw,
  ShoppingBag
} from 'lucide-react';

export const OrderTrackingView: React.FC = () => {
  const { language, orders, setActiveTab } = useApp();
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0]?.id || '');
  
  // Simulated driver position progression animation
  const [driverProgress, setDriverProgress] = useState(0.65);

  useEffect(() => {
    const interval = setInterval(() => {
      setDriverProgress((prev) => (prev >= 0.95 ? 0.35 : prev + 0.01));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const activeOrder = orders.find((o) => o.id === selectedOrderId) || orders[0];

  if (!activeOrder) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4 animate-fade-in">
        <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-3xl flex items-center justify-center mx-auto">
          <PackageCheck className="w-10 h-10" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {language === 'ar' ? 'لا توجد طلبات سابقة للتتبع' : 'No Active Orders To Track'}
        </h2>
        <p className="text-xs text-slate-500">
          {language === 'ar' ? 'قم بإجراء طلبك الأول لمتابعة حالة الشحن والموقع على الخريطة' : 'Place an order to track delivery route live'}
        </p>
        <button
          onClick={() => setActiveTab('categories')}
          className="px-5 py-2.5 bg-amber-500 text-slate-950 font-bold rounded-2xl text-xs"
        >
          {language === 'ar' ? 'ابدأ التسوق الآن' : 'Start Shopping'}
        </button>
      </div>
    );
  }

  const statusSteps = [
    { key: 'pending', labelAr: 'تم استلام الطلب', labelEn: 'Order Received' },
    { key: 'processing', labelAr: 'قيد التجهيز والتغليف', labelEn: 'Processing & Packing' },
    { key: 'shipped', labelAr: 'تم الشحن مع الناقل', labelEn: 'Shipped' },
    { key: 'delivered', labelAr: 'تم التسليم بنجاح', labelEn: 'Delivered' }
  ];

  const getStepIndex = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 0;
      case 'processing':
        return 1;
      case 'shipped':
        return 2;
      case 'delivered':
        return 3;
      default:
        return 1;
    }
  };

  const currentStepIdx = getStepIndex(activeOrder.status);

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Truck className="w-7 h-7 text-amber-500" />
            <span>{language === 'ar' ? 'تتبع الشحنة والوصول الفعلي' : 'Live Delivery Tracking'}</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {language === 'ar' ? 'متابعة حية لموقع سائق الشحن والتوصيل للمنازل' : 'Real-time GPS dispatch route simulation'}
          </p>
        </div>

        {/* Order Selector Dropdown if multiple orders exist */}
        {orders.length > 1 && (
          <select
            value={selectedOrderId}
            onChange={(e) => setSelectedOrderId(e.target.value)}
            className="px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold rounded-xl text-slate-900 dark:text-slate-100"
          >
            {orders.map((o) => (
              <option key={o.id} value={o.id}>
                #{o.id} - {o.totalAmount} SAR ({o.status})
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Timeline & Order Details */}
        <div className="lg:col-span-5 space-y-6">
          {/* Order Header Card */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                  {language === 'ar' ? 'رقم الطلب' : 'ORDER ID'}
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">#{activeOrder.id}</h3>
              </div>
              <span className="bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/20">
                {activeOrder.trackingNumber}
              </span>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>{language === 'ar' ? 'موعد التوصيل المتوقع:' : 'Est. Delivery:'}</span>
                <span className="font-bold text-slate-900 dark:text-white">{activeOrder.estimatedDelivery}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>{language === 'ar' ? 'العنوان:' : 'Address:'}</span>
                <span className="font-bold text-slate-900 dark:text-white truncate max-w-[180px]">{activeOrder.userAddress}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>{language === 'ar' ? 'إجمالي الفاتورة:' : 'Total Paid:'}</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">{activeOrder.totalAmount} SAR</span>
              </div>
            </div>
          </div>

          {/* Status Step Indicator Timeline */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              {language === 'ar' ? 'مراحل التجهيز والشحن' : 'Status Progression'}
            </h3>

            <div className="relative ps-6 space-y-6 border-s-2 border-slate-200 dark:border-slate-800 ms-3">
              {statusSteps.map((step, sIdx) => {
                const isCompleted = sIdx <= currentStepIdx;
                const isCurrent = sIdx === currentStepIdx;
                return (
                  <div key={step.key} className="relative">
                    <span
                      className={`absolute -start-[31px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 transition ${
                        isCompleted
                          ? 'bg-amber-500 border-amber-500 text-slate-950 shadow-md'
                          : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-400'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : sIdx + 1}
                    </span>

                    <div>
                      <h4
                        className={`text-xs font-bold ${
                          isCurrent
                            ? 'text-amber-600 dark:text-amber-400'
                            : isCompleted
                            ? 'text-slate-900 dark:text-white'
                            : 'text-slate-400'
                        }`}
                      >
                        {language === 'ar' ? step.labelAr : step.labelEn}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {isCompleted
                          ? language === 'ar'
                            ? 'تمت هذه المرحلة بنجاح'
                            : 'Completed'
                          : language === 'ar'
                          ? 'بانتظار التحديث'
                          : 'Pending'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Courier Driver Info */}
          <div className="bg-gradient-to-r from-slate-900 to-slate-950 text-white p-5 rounded-3xl border border-slate-800 shadow-xl flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 font-black text-lg flex items-center justify-center">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-amber-400 font-bold uppercase block">
                  {language === 'ar' ? 'سائق الشحنة المعتمد' : 'Courier Agent'}
                </span>
                <h4 className="text-sm font-bold text-white">خالد العتيبي - StoreSteel Express</h4>
                <p className="text-[11px] text-slate-400">{language === 'ar' ? 'سيارة شحن مجهزة بنظام تثبيت الأثاث' : 'Equipped furniture delivery vehicle'}</p>
              </div>
            </div>

            <a
              href={`tel:${activeOrder.userPhone}`}
              className="p-3 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-2xl font-bold transition shadow-md shrink-0"
              title={language === 'ar' ? 'الاتصال بالسائق' : 'Call Driver'}
            >
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Simulated GPS Route Map */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Navigation className="w-5 h-5 text-amber-500 animate-pulse" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {language === 'ar' ? 'الخريطة التفاعلية لتتبع المسار الحي' : 'Live Interactive Route Map'}
              </h3>
            </div>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2.5 py-0.5 rounded-full font-bold border border-emerald-500/20">
              {language === 'ar' ? 'موقع الخريطة نشط' : 'GPS Active'}
            </span>
          </div>

          {/* SVG Simulated Interactive Map Container */}
          <div className="relative w-full h-[360px] bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-inner group">
            {/* Map Background Grid */}
            <svg className="w-full h-full text-slate-800" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                </pattern>
                <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>

              <rect width="100%" height="100%" fill="#090d16" />
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* City Road Network Lines */}
              <path d="M 40 100 Q 180 80 320 200 T 500 280" fill="none" stroke="#1e293b" strokeWidth="16" />
              <path d="M 80 320 Q 220 280 380 120 T 520 60" fill="none" stroke="#1e293b" strokeWidth="12" />

              {/* Delivery Active Route Path */}
              <path
                id="deliveryPath"
                d="M 60 80 Q 200 120 340 220 T 480 300"
                fill="none"
                stroke="url(#routeGrad)"
                strokeWidth="6"
                strokeDasharray="8 6"
                className="animate-pulse"
              />

              {/* Start Warehouse Pin */}
              <g transform="translate(60, 80)">
                <circle r="12" fill="#334155" />
                <circle r="6" fill="#f59e0b" />
                <text x="16" y="4" fill="#94a3b8" fontSize="10" fontWeight="bold">
                  {language === 'ar' ? 'المستودع الرئيسي' : 'StoreSteel Warehouse'}
                </text>
              </g>

              {/* Destination Customer Pin */}
              <g transform="translate(480, 300)">
                <circle r="16" fill="#10b981" opacity="0.3" className="animate-ping" />
                <circle r="12" fill="#10b981" />
                <circle r="6" fill="#ffffff" />
                <text x="-40" y="28" fill="#10b981" fontSize="11" fontWeight="bold">
                  {language === 'ar' ? 'موقع الاستلام (منزلك)' : 'Destination (Home)'}
                </text>
              </g>

              {/* Moving Driver Marker */}
              {(() => {
                // Approximate parametric bezier coordinate for truck based on driverProgress
                const x = 60 + (480 - 60) * driverProgress;
                const y = 80 + (300 - 80) * driverProgress + Math.sin(driverProgress * Math.PI) * 30;
                return (
                  <g transform={`translate(${x}, ${y})`}>
                    <circle r="20" fill="#f59e0b" opacity="0.25" className="animate-ping" />
                    <circle r="14" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
                    <text x="-6" y="4" fill="#020617" fontSize="11" fontWeight="900">
                      🚚
                    </text>
                  </g>
                );
              })()}
            </svg>

            {/* Floating Live Overlay Card */}
            <div className="absolute bottom-4 start-4 end-4 bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-xs text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <div>
                  <span className="font-bold block text-slate-200">
                    {language === 'ar' ? 'السائق على بعد 1.2 كم من موقعك' : '1.2 km away from address'}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {language === 'ar' ? 'منطقة الرياض - شارع الملك سلمان' : 'Riyadh Region Delivery'}
                  </span>
                </div>
              </div>

              <div className="text-end">
                <span className="text-[10px] text-amber-400 font-bold block">{language === 'ar' ? 'الوصول المتوقع' : 'ETA'}</span>
                <span className="font-mono font-bold text-white">15 {language === 'ar' ? 'دقيقة' : 'mins'}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
            <span>{language === 'ar' ? 'تحديث تلقائي لموقع الشحنة كل ثانيتين' : 'Auto-refreshing GPS position every 2 seconds'}</span>
            <button
              onClick={() => setDriverProgress((p) => Math.min(0.9, p + 0.1))}
              className="text-amber-500 font-bold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'تحديث الموقع' : 'Refresh GPS'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
