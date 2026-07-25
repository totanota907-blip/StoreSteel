import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Coupon, Category, ExternalLink as ExternalLinkType, Product } from '../../types';
import {
  ShieldAlert,
  Users,
  Store,
  Tag,
  BarChart3,
  ExternalLink,
  Plus,
  Trash2,
  DollarSign,
  TrendingUp,
  Gift,
  Globe,
  Video,
  Facebook,
  Settings,
  Flame,
  Star,
  CheckCircle2,
  XCircle,
  Edit3,
  Save,
  Grid,
  Sparkles,
  PhoneCall,
  Truck
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';

export const AdminDashboard: React.FC = () => {
  const {
    language,
    products,
    categories,
    coupons,
    addCoupon,
    deleteCoupon,
    toggleCouponStatus,
    orders,
    externalLinks,
    addExternalLink,
    deleteExternalLink,
    addCategory,
    deleteCategory,
    deleteProduct,
    toggleFlashSale,
    toggleFeatured,
    storeSettings,
    updateStoreSettings
  } = useApp();

  const [activeTab, setActiveTab] = useState<'analytics' | 'coupons' | 'promotions' | 'categories' | 'products' | 'settings'>('analytics');

  // Coupon form state
  const [newCode, setNewCode] = useState('');
  const [newDiscount, setNewDiscount] = useState(15);
  const [newDescAr, setNewDescAr] = useState('');

  // External Link form state
  const [linkTitleAr, setLinkTitleAr] = useState('');
  const [linkTitleEn, setLinkTitleEn] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkType, setLinkType] = useState<'temu' | 'wordpress' | 'tiktok' | 'facebook' | 'custom'>('temu');
  const [linkBadgeAr, setLinkBadgeAr] = useState('');

  // Category form state
  const [catNameAr, setCatNameAr] = useState('');
  const [catNameEn, setCatNameEn] = useState('');
  const [catImage, setCatImage] = useState('');

  // Store Settings form state
  const [settingsAnnounceAr, setSettingsAnnounceAr] = useState(storeSettings.announcementAr);
  const [settingsAnnounceEn, setSettingsAnnounceEn] = useState(storeSettings.announcementEn);
  const [settingsPhone, setSettingsPhone] = useState(storeSettings.supportPhone);
  const [settingsFreeShip, setSettingsFreeShip] = useState(storeSettings.freeShippingMin);
  const [savedSuccessMsg, setSavedSuccessMsg] = useState(false);

  const totalSales = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  // Chart data
  const salesChartData = [
    { day: 'السبت', sales: 2400 },
    { day: 'الأحد', sales: 1398 },
    { day: 'الإثنين', sales: 3800 },
    { day: 'الثلاثاء', sales: 4300 },
    { day: 'الأربعاء', sales: 2900 },
    { day: 'الخميس', sales: 5800 },
    { day: 'الجمعة', sales: 7200 }
  ];

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim()) return;

    addCoupon({
      code: newCode.trim().toUpperCase(),
      discountPercentage: Number(newDiscount),
      descriptionAr: newDescAr || `خصم بقيمة ${newDiscount}% على منتجات StoreSteel`,
      descriptionEn: `${newDiscount}% OFF StoreSteel items`,
      validUntil: '2026-12-31',
      isActive: true
    });

    setNewCode('');
    setNewDescAr('');
  };

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkTitleAr.trim() || !linkUrl.trim()) return;

    addExternalLink({
      id: `link-${Date.now()}`,
      titleAr: linkTitleAr,
      titleEn: linkTitleEn || linkTitleAr,
      url: linkUrl.startsWith('http') ? linkUrl : `https://${linkUrl}`,
      type: linkType,
      badgeAr: linkBadgeAr || 'رابط شركاء',
      badgeEn: 'Partner Offer',
      iconName: linkType === 'tiktok' ? 'Video' : linkType === 'facebook' ? 'Facebook' : linkType === 'wordpress' ? 'Globe' : 'Gift'
    });

    setLinkTitleAr('');
    setLinkTitleEn('');
    setLinkUrl('');
    setLinkBadgeAr('');
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catNameAr.trim()) return;

    addCategory({
      id: `cat-${Date.now()}`,
      nameAr: catNameAr,
      nameEn: catNameEn || catNameAr,
      icon: 'Sparkles',
      image: catImage || 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80',
      itemCount: 0
    });

    setCatNameAr('');
    setCatNameEn('');
    setCatImage('');
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateStoreSettings({
      announcementAr: settingsAnnounceAr,
      announcementEn: settingsAnnounceEn,
      supportPhone: settingsPhone,
      freeShippingMin: Number(settingsFreeShip)
    });
    setSavedSuccessMsg(true);
    setTimeout(() => setSavedSuccessMsg(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950 p-6 sm:p-8 rounded-[2rem] border border-slate-800 text-white shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-500 text-slate-950 font-black text-2xl flex items-center justify-center shadow-lg">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-white">
                {language === 'ar' ? 'لوحة التحكم والإدارة (المسؤول)' : 'Super Admin Master Console'}
              </h1>
              <span className="bg-amber-500/20 text-amber-400 text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-500/30">
                Super Admin
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {language === 'ar'
                ? 'تحكم كامل وبسهولة في الكوبونات، الروابط الترويجية (Temu)، الأقسام، إعدادات المتجر، والمنتجات'
                : 'Fully editable store management: coupons, promoted partner links, categories, settings, and products'}
            </p>
          </div>
        </div>
      </div>

      {/* Analytics KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 block">{language === 'ar' ? 'إجمالي المبيعات' : 'Total Revenue'}</span>
          <span className="text-2xl font-black text-amber-600 dark:text-amber-400">{totalSales + 12500} SAR</span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 block">{language === 'ar' ? 'عدد الطلبات' : 'Total Orders'}</span>
          <span className="text-2xl font-black text-slate-900 dark:text-white">{orders.length + 34}</span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 block">{language === 'ar' ? 'الكوبونات الفعالة' : 'Active Coupons'}</span>
          <span className="text-2xl font-black text-slate-900 dark:text-white">{coupons.filter(c => c.isActive).length}</span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs text-slate-400 block">{language === 'ar' ? 'الروابط الترويجية' : 'Promoted Links'}</span>
          <span className="text-2xl font-black text-slate-900 dark:text-white">{externalLinks.length}</span>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 text-xs font-bold overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'analytics'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>{language === 'ar' ? 'الإحصائيات' : 'Analytics'}</span>
        </button>

        <button
          onClick={() => setActiveTab('promotions')}
          className={`px-4 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'promotions'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
          }`}
        >
          <Gift className="w-4 h-4" />
          <span>{language === 'ar' ? 'الروابط الترويجية (Temu)' : 'Promoted Links'}</span>
        </button>

        <button
          onClick={() => setActiveTab('categories')}
          className={`px-4 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'categories'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
          }`}
        >
          <Grid className="w-4 h-4" />
          <span>{language === 'ar' ? 'أقسام المتجر' : 'Categories'}</span>
        </button>

        <button
          onClick={() => setActiveTab('coupons')}
          className={`px-4 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'coupons'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>{language === 'ar' ? 'كوبونات الخصم' : 'Discount Coupons'}</span>
        </button>

        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'products'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
          }`}
        >
          <Store className="w-4 h-4" />
          <span>{language === 'ar' ? 'المنتجات والعروض' : 'Products Oversight'}</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`px-4 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'settings'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>{language === 'ar' ? 'إعدادات البانر والعروض' : 'Store Settings'}</span>
        </button>
      </div>

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-amber-500" />
            <span>{language === 'ar' ? 'أداء المبيعات الأسبوعي (SAR)' : 'Weekly Sales Performance'}</span>
          </h3>

          <div className="h-[300px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesChartData}>
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="sales" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.2} strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Promoted Referral & Partner Links Tab */}
      {activeTab === 'promotions' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Add New Link Form */}
          <div className="md:col-span-5 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-amber-500" />
              <span>{language === 'ar' ? 'إضافة رابط ترويجي / خارجي جديد' : 'Add New Promoted Link'}</span>
            </h3>

            <form onSubmit={handleAddLink} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">{language === 'ar' ? 'عنوان الرابط (بالعربية):' : 'Title (Arabic):'}</label>
                <input
                  type="text"
                  required
                  value={linkTitleAr}
                  onChange={(e) => setLinkTitleAr(e.target.value)}
                  placeholder="عرض حصري عبر Temu Partner"
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">{language === 'ar' ? 'عنوان الرابط (بالإنكليزية):' : 'Title (English):'}</label>
                <input
                  type="text"
                  value={linkTitleEn}
                  onChange={(e) => setLinkTitleEn(e.target.value)}
                  placeholder="Temu Partner Offer"
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">{language === 'ar' ? 'رابط الموقع (URL):' : 'URL:'}</label>
                <input
                  type="text"
                  required
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://temu.to/k/e9n8ff7hqdr"
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 font-mono text-[11px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold mb-1">{language === 'ar' ? 'نوع المنصة:' : 'Platform Type:'}</label>
                  <select
                    value={linkType}
                    onChange={(e) => setLinkType(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                  >
                    <option value="temu">Temu Partner</option>
                    <option value="wordpress">WordPress Website</option>
                    <option value="tiktok">TikTok Profile</option>
                    <option value="facebook">Facebook Marketplace</option>
                    <option value="custom">Custom Link</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold mb-1">{language === 'ar' ? 'شارة الرابط:' : 'Badge Text:'}</label>
                  <input
                    type="text"
                    value={linkBadgeAr}
                    onChange={(e) => setLinkBadgeAr(e.target.value)}
                    placeholder="خصم مميز"
                    className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs shadow-md transition cursor-pointer"
              >
                {language === 'ar' ? 'حفظ وإضافة الرابط' : 'Add Promoted Link'}
              </button>
            </form>
          </div>

          {/* List & Manage Existing Links */}
          <div className="md:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between">
              <span>{language === 'ar' ? 'الروابط المفعلة حالياً بالمتجر' : 'Active Promoted Links'}</span>
              <span className="text-xs bg-amber-500/10 text-amber-500 px-2.5 py-0.5 rounded-full font-bold">
                {externalLinks.length} {language === 'ar' ? 'روابط' : 'links'}
              </span>
            </h3>

            <div className="space-y-3">
              {externalLinks.map((link) => (
                <div
                  key={link.id}
                  className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-slate-900 dark:text-white">
                        {language === 'ar' ? link.titleAr : link.titleEn}
                      </span>
                      <span className="text-[10px] bg-amber-500/10 text-amber-500 font-bold px-2 py-0.5 rounded">
                        {link.type.toUpperCase()}
                      </span>
                    </div>

                    <div className="p-2 bg-slate-950 text-slate-300 rounded-lg text-xs font-mono break-all flex items-center justify-between gap-2">
                      <span className="truncate">{link.url}</span>
                      <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-amber-400 shrink-0">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteExternalLink(link.id)}
                    className="p-2.5 text-rose-500 hover:bg-rose-500/10 rounded-xl transition self-end sm:self-center cursor-pointer"
                    title={language === 'ar' ? 'حذف الرابط' : 'Delete link'}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Categories Manager Tab */}
      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Create Category Form */}
          <div className="md:col-span-5 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-amber-500" />
              <span>{language === 'ar' ? 'إضافة قسم جديد للمتجر' : 'Add Store Category'}</span>
            </h3>

            <form onSubmit={handleAddCategory} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">{language === 'ar' ? 'اسم القسم (بالعربية):' : 'Category Name (Arabic):'}</label>
                <input
                  type="text"
                  required
                  value={catNameAr}
                  onChange={(e) => setCatNameAr(e.target.value)}
                  placeholder="طاولات ستيل فاخرة"
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">{language === 'ar' ? 'اسم القسم (بالإنكليزية):' : 'Category Name (English):'}</label>
                <input
                  type="text"
                  value={catNameEn}
                  onChange={(e) => setCatNameEn(e.target.value)}
                  placeholder="Luxury Steel Tables"
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">{language === 'ar' ? 'رابط صورة القسم (Unsplash):' : 'Image URL:'}</label>
                <input
                  type="text"
                  value={catImage}
                  onChange={(e) => setCatImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs shadow-md transition cursor-pointer"
              >
                {language === 'ar' ? 'إضافة القسم' : 'Add Category'}
              </button>
            </form>
          </div>

          {/* Categories List */}
          <div className="md:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              {language === 'ar' ? 'أقسام المتجر المتاحة' : 'Active Categories'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
                >
                  <img src={cat.image} alt={cat.nameAr} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {language === 'ar' ? cat.nameAr : cat.nameEn}
                    </h4>
                    <span className="text-[10px] text-slate-400">
                      {cat.itemCount || 0} {language === 'ar' ? 'منتج' : 'items'}
                    </span>
                  </div>
                  <button
                    onClick={() => deleteCategory(cat.id)}
                    className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg cursor-pointer"
                    title={language === 'ar' ? 'حذف القسم' : 'Delete category'}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Coupons Tab */}
      {activeTab === 'coupons' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-amber-500" />
              <span>{language === 'ar' ? 'إنشاء كوبون خصم جديد' : 'Create New Coupon'}</span>
            </h3>

            <form onSubmit={handleCreateCoupon} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">{language === 'ar' ? 'كود الخصم (Coupon Code):' : 'Code:'}</label>
                <input
                  type="text"
                  required
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  placeholder="STEEL15"
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 uppercase font-mono font-bold"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">{language === 'ar' ? 'نسبة الخصم (%):' : 'Discount Percentage (%):'}</label>
                <input
                  type="number"
                  required
                  min="5"
                  max="70"
                  value={newDiscount}
                  onChange={(e) => setNewDiscount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">{language === 'ar' ? 'وصف الكوبون:' : 'Description:'}</label>
                <input
                  type="text"
                  value={newDescAr}
                  onChange={(e) => setNewDescAr(e.target.value)}
                  placeholder="خصم خاص لموسم الديكور 2026"
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs shadow-md transition cursor-pointer"
              >
                {language === 'ar' ? 'إضافة الكوبون' : 'Add Coupon'}
              </button>
            </form>
          </div>

          <div className="md:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              {language === 'ar' ? 'الكوبونات المتاحة' : 'Active Coupons'}
            </h3>

            <div className="space-y-3">
              {coupons.map((c) => (
                <div
                  key={c.code}
                  className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-amber-500 text-sm">{c.code}</span>
                      <span className="text-xs bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded font-bold">
                        {c.discountPercentage}% OFF
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{c.descriptionAr}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleCouponStatus(c.code)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                        c.isActive
                          ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                      }`}
                    >
                      {c.isActive ? (language === 'ar' ? 'مفعل' : 'Active') : (language === 'ar' ? 'معطل' : 'Disabled')}
                    </button>

                    <button
                      onClick={() => deleteCoupon(c.code)}
                      className="p-1.5 text-rose-500 hover:bg-rose-500/10 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Products Oversight Tab */}
      {activeTab === 'products' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                {language === 'ar' ? 'إدارة منتجات المتجر وتخصيص العروض' : 'Master Products Manager'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {language === 'ar' ? 'يمكنك تفعيل العروض السريعة (Flash Sale) وتثبيت المنتجات المتميزة بضغطة زر' : 'Toggle flash sales, featured status, or remove products'}
              </p>
            </div>
            <span className="text-xs font-bold bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full">
              {products.length} {language === 'ar' ? 'منتج' : 'products'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((p) => (
              <div
                key={p.id}
                className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <img src={p.images[0]} alt="p" className="w-14 h-14 rounded-xl object-cover shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {language === 'ar' ? p.titleAr : p.titleEn}
                    </h4>
                    <span className="text-xs font-black text-amber-500">{p.price} SAR</span>
                    {p.originalPrice && (
                      <span className="text-[10px] text-slate-400 line-through ms-2">{p.originalPrice} SAR</span>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 text-[11px]">
                  <button
                    onClick={() => toggleFlashSale(p.id)}
                    className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 cursor-pointer transition ${
                      p.isFlashSale
                        ? 'bg-rose-500 text-white shadow-sm'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>{language === 'ar' ? 'عرض سريع' : 'Flash Sale'}</span>
                  </button>

                  <button
                    onClick={() => toggleFeatured(p.id)}
                    className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 cursor-pointer transition ${
                      p.isFeatured
                        ? 'bg-amber-500 text-slate-950 shadow-sm'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5" />
                    <span>{language === 'ar' ? 'مميز' : 'Featured'}</span>
                  </button>

                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="p-1.5 text-rose-500 hover:bg-rose-500/10 rounded-lg cursor-pointer"
                    title={language === 'ar' ? 'حذف المنتج' : 'Delete product'}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Store Settings Tab */}
      {activeTab === 'settings' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm max-w-2xl mx-auto space-y-6">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Settings className="w-5 h-5 text-amber-500" />
              <span>{language === 'ar' ? 'تعديل إعدادات وشريط إعلانات المتجر' : 'Edit Store & Banner Settings'}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'ar' ? 'تعديل نصوص البانر العلوي ورقم خدمة العملاء وشروط الشحن المجاني' : 'Customize top bar text, support phone, and free shipping threshold'}
            </p>
          </div>

          {savedSuccessMsg && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-bold flex items-center gap-2 animate-fade-in">
              <CheckCircle2 className="w-4 h-4" />
              <span>{language === 'ar' ? 'تم حفظ التعديلات بنجاح وتطبيقها على كامل المتجر!' : 'Settings updated and published successfully!'}</span>
            </div>
          )}

          <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold mb-1">{language === 'ar' ? 'نص البانر الترويجي العلوي (عربي):' : 'Top Banner Text (Arabic):'}</label>
              <input
                type="text"
                required
                value={settingsAnnounceAr}
                onChange={(e) => setSettingsAnnounceAr(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
              />
            </div>

            <div>
              <label className="block font-bold mb-1">{language === 'ar' ? 'نص البانر الترويجي العلوي (إنكليزي):' : 'Top Banner Text (English):'}</label>
              <input
                type="text"
                required
                value={settingsAnnounceEn}
                onChange={(e) => setSettingsAnnounceEn(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold mb-1 flex items-center gap-1">
                  <PhoneCall className="w-3.5 h-3.5 text-amber-500" />
                  <span>{language === 'ar' ? 'رقم الهاتف / واتساب الدعم:' : 'Support Phone:'}</span>
                </label>
                <input
                  type="text"
                  value={settingsPhone}
                  onChange={(e) => setSettingsPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 font-mono"
                />
              </div>

              <div>
                <label className="block font-bold mb-1 flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-amber-500" />
                  <span>{language === 'ar' ? 'حد الشحن المجاني (SAR):' : 'Free Shipping Min:'}</span>
                </label>
                <input
                  type="number"
                  value={settingsFreeShip}
                  onChange={(e) => setSettingsFreeShip(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{language === 'ar' ? 'حفظ إعدادات المتجر' : 'Save Store Settings'}</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
