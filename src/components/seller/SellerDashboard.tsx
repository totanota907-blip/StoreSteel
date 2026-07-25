import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product, Order } from '../../types';
import {
  Store,
  Plus,
  Package,
  DollarSign,
  TrendingUp,
  Edit,
  Trash2,
  Check,
  X,
  Truck,
  PackageCheck,
  AlertCircle
} from 'lucide-react';

export const SellerDashboard: React.FC = () => {
  const {
    language,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    categories
  } = useApp();

  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'reports'>('products');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // New product state
  const [titleAr, setTitleAr] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [descAr, setDescAr] = useState('');
  const [descEn, setDescEn] = useState('');
  const [price, setPrice] = useState<number>(500);
  const [stock, setStock] = useState<number>(10);
  const [category, setCategory] = useState('furniture');
  const [imageUrl, setImageUrl] = useState('');
  const [steelMaterialAr, setSteelMaterialAr] = useState('فولاذ ستيل 304 أصلي');

  const sellerProducts = products.filter((p) => p.sellerId === 'seller-1' || p.sellerName.includes('StoreSteel'));
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const image = imageUrl.trim() || 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80';

    addProduct({
      titleAr: titleAr || 'منتج استيل فاخر جديد',
      titleEn: titleEn || 'New Luxury Steel Item',
      descriptionAr: descAr || 'وصف تفصيلي لجودة الاستيل والمواصفات العالية.',
      descriptionEn: descEn || 'Detailed description for luxury steel specs.',
      price: Number(price),
      originalPrice: Number(price) + 150,
      images: [image],
      category,
      stock: Number(stock),
      sellerId: 'seller-1',
      sellerName: 'StoreSteel Official Store',
      isFeatured: true,
      steelMaterialAr,
      steelMaterialEn: 'Stainless Steel 304',
      colors: ['Gold', 'Black', 'Silver']
    });

    setIsAddModalOpen(false);
    // Reset form
    setTitleAr('');
    setTitleEn('');
    setDescAr('');
    setDescEn('');
    setImageUrl('');
  };

  const handleUpdateStock = (product: Product, newStock: number) => {
    updateProduct({ ...product, stock: Math.max(0, newStock) });
  };

  const handleUpdatePrice = (product: Product, newPrice: number) => {
    updateProduct({ ...product, price: Math.max(10, newPrice) });
  };

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      {/* Seller Portal Header Bento Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950 p-6 sm:p-8 rounded-[2rem] border border-slate-800 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-500 text-slate-950 font-black text-2xl flex items-center justify-center shadow-lg">
            <Store className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-white">
                {language === 'ar' ? 'لوحة تحكم البائع - StoreSteel' : 'Seller Portal Dashboard'}
              </h1>
              <span className="bg-amber-500/20 text-amber-400 text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-500/30">
                {language === 'ar' ? 'بائع معتمد' : 'Verified Seller'}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {language === 'ar' ? 'إدارة المنتجات، المخزون، الأسعار، ومتابعة الطلبات والأرباح' : 'Manage catalog inventory, update prices, and track seller orders'}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-5 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-2xl shadow-xl flex items-center gap-2 transition cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{language === 'ar' ? 'إضافة منتج استيل جديد' : 'Add New Product'}</span>
        </button>
      </div>

      {/* Quick Metrics Bento Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-amber-500/10 text-amber-500 rounded-2xl">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block">{language === 'ar' ? 'إجمالي المنتجات' : 'Total Products'}</span>
            <span className="text-2xl font-black text-slate-900 dark:text-white">{sellerProducts.length}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-emerald-500/10 text-emerald-500 rounded-2xl">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block">{language === 'ar' ? 'إجمالي الأرباح' : 'Total Sales Earnings'}</span>
            <span className="text-2xl font-black text-amber-600 dark:text-amber-400">{totalRevenue} SAR</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-blue-500/10 text-blue-500 rounded-2xl">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block">{language === 'ar' ? 'الطلبات النشطة' : 'Active Orders'}</span>
            <span className="text-2xl font-black text-slate-900 dark:text-white">{orders.length}</span>
          </div>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 text-xs font-bold">
        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2 rounded-xl transition cursor-pointer ${
            activeTab === 'products'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
          }`}
        >
          {language === 'ar' ? 'إدارة المنتجات والمخزون' : 'Products & Stock'}
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2 rounded-xl transition cursor-pointer ${
            activeTab === 'orders'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
          }`}
        >
          {language === 'ar' ? 'طلبات العملاء والشحن' : 'Customer Orders'}
        </button>
      </div>

      {/* Tab Content: Products Table */}
      {activeTab === 'products' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              {language === 'ar' ? 'كتالوج المنتجات الحالية' : 'Active Catalog Items'}
            </h3>
            <span className="text-xs text-slate-400">
              {language === 'ar' ? 'يمكنك تعديل الأسعار والكمية مباشرة' : 'Directly adjust price and quantity'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs text-slate-700 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800/80 uppercase text-[10px] text-slate-500 font-bold">
                <tr>
                  <th className="p-3.5 text-start">{language === 'ar' ? 'المنتج' : 'Product'}</th>
                  <th className="p-3.5 text-start">{language === 'ar' ? 'التصنيف' : 'Category'}</th>
                  <th className="p-3.5 text-start">{language === 'ar' ? 'السعر (SAR)' : 'Price'}</th>
                  <th className="p-3.5 text-start">{language === 'ar' ? 'المخزون' : 'Stock'}</th>
                  <th className="p-3.5 text-start">{language === 'ar' ? 'إجراءات' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                {sellerProducts.map((prod) => {
                  const title = language === 'ar' ? prod.titleAr : prod.titleEn;
                  return (
                    <tr key={prod.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                      <td className="p-3.5 flex items-center gap-3">
                        <img
                          src={prod.images[0]}
                          alt={title}
                          className="w-12 h-12 rounded-xl object-cover bg-slate-100 shrink-0"
                        />
                        <span className="font-bold text-slate-900 dark:text-white line-clamp-1 max-w-xs">
                          {title}
                        </span>
                      </td>

                      <td className="p-3.5">
                        <span className="bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg text-[11px] font-bold">
                          {prod.category}
                        </span>
                      </td>

                      <td className="p-3.5">
                        <input
                          type="number"
                          value={prod.price}
                          onChange={(e) => handleUpdatePrice(prod, Number(e.target.value))}
                          className="w-20 px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-amber-600 dark:text-amber-400"
                        />
                      </td>

                      <td className="p-3.5">
                        <input
                          type="number"
                          value={prod.stock}
                          onChange={(e) => handleUpdateStock(prod, Number(e.target.value))}
                          className="w-16 px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold"
                        />
                      </td>

                      <td className="p-3.5">
                        <button
                          onClick={() => deleteProduct(prod.id)}
                          className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg transition"
                          title={language === 'ar' ? 'حذف المنتج' : 'Delete Product'}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab Content: Orders Table */}
      {activeTab === 'orders' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm p-6 space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            {language === 'ar' ? 'متابعة وتحديث حالات طلبات العملاء' : 'Customer Orders Fulfillment'}
          </h3>

          <div className="space-y-4">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-3">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white text-sm">#{ord.id}</span>
                    <span className="text-xs text-slate-500 ms-2">({ord.userName} - {ord.userPhone})</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                      {ord.totalAmount} SAR
                    </span>

                    {/* Order Status Selector */}
                    <select
                      value={ord.status}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value as Order['status'])}
                      className="px-3 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold rounded-xl text-amber-500"
                    >
                      <option value="pending">{language === 'ar' ? 'تم الاستلام (Pending)' : 'Pending'}</option>
                      <option value="processing">{language === 'ar' ? 'جاري التجهيز (Processing)' : 'Processing'}</option>
                      <option value="shipped">{language === 'ar' ? 'تم الشحن (Shipped)' : 'Shipped'}</option>
                      <option value="delivered">{language === 'ar' ? 'تم التسليم (Delivered)' : 'Delivered'}</option>
                    </select>
                  </div>
                </div>

                <div className="text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-bold block mb-1">{language === 'ar' ? 'المنتجات المطلوبة:' : 'Ordered Items:'}</span>
                  <ul className="list-disc list-inside space-y-0.5">
                    {ord.items.map((item, idx) => (
                      <li key={idx}>
                        {language === 'ar' ? item.titleAr : item.titleEn} x{item.quantity} ({item.price} SAR)
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add New Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 text-slate-900 dark:text-slate-100 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {language === 'ar' ? 'إضافة منتج استيل جديد للكتالوج' : 'Add New Steel Product'}
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 rounded-full text-slate-400 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">{language === 'ar' ? 'اسم المنتج بالعربية:' : 'Title (Arabic):'}</label>
                <input
                  type="text"
                  required
                  value={titleAr}
                  onChange={(e) => setTitleAr(e.target.value)}
                  placeholder="طاولة استيل ذهبية مع رخام فاخر"
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">{language === 'ar' ? 'اسم المنتج بالإنجليزية:' : 'Title (English):'}</label>
                <input
                  type="text"
                  required
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  placeholder="Golden Steel Table with Marble"
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">{language === 'ar' ? 'السعر (SAR):' : 'Price (SAR):'}</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">{language === 'ar' ? 'المخزون:' : 'Stock Quantity:'}</label>
                  <input
                    type="number"
                    required
                    value={stock}
                    onChange={(e) => setStock(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">{language === 'ar' ? 'التصنيف:' : 'Category:'}</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 font-bold"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {language === 'ar' ? c.nameAr : c.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold mb-1">{language === 'ar' ? 'رابط صورة المنتج (URL):' : 'Image URL:'}</label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs shadow-md"
                >
                  {language === 'ar' ? 'حفظ ونشر المنتج' : 'Publish Product'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-3 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl text-xs"
                >
                  {language === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
