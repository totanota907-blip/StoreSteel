import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Language,
  ThemeMode,
  UserRole,
  Product,
  Category,
  CartItem,
  Order,
  Coupon,
  NotificationItem,
  ChatMessage,
  User,
  ExternalLink,
  StoreSettings
} from '../types';
import {
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_COUPONS,
  INITIAL_NOTIFICATIONS,
  EXTERNAL_LINKS
} from '../data/initialData';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  
  // Navigation
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (prod: Product | null) => void;
  selectedCategory: string | null;
  setSelectedCategory: (catId: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Modals & Panels
  isAiModalOpen: boolean;
  setIsAiModalOpen: (open: boolean) => void;
  isChatModalOpen: boolean;
  setIsChatModalOpen: (open: boolean) => void;
  isNotificationModalOpen: boolean;
  setIsNotificationModalOpen: (open: boolean) => void;
  isPromotedModalOpen: boolean;
  setIsPromotedModalOpen: (open: boolean) => void;

  // E-commerce state
  products: Product[];
  categories: Category[];
  cart: CartItem[];
  addToCart: (product: Product, selectedColor?: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Coupons
  coupons: Coupon[];
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  addCoupon: (coupon: Coupon) => void;
  deleteCoupon: (code: string) => void;
  toggleCouponStatus: (code: string) => void;

  orders: Order[];
  placeOrder: (
    paymentMethod: 'cod' | 'card' | 'applepay',
    userAddress: string,
    userPhone: string,
    userName: string
  ) => Order;
  updateOrderStatus: (orderId: string, newStatus: Order['status']) => void;
  
  // Products management (Seller & Admin)
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'rating' | 'reviewCount'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  toggleFlashSale: (productId: string) => void;
  toggleFeatured: (productId: string) => void;

  // Categories management (Admin)
  addCategory: (category: Category) => void;
  updateCategory: (category: Category) => void;
  deleteCategory: (categoryId: string) => void;

  // External Links management (Admin)
  externalLinks: ExternalLink[];
  addExternalLink: (link: ExternalLink) => void;
  updateExternalLink: (link: ExternalLink) => void;
  deleteExternalLink: (linkId: string) => void;

  // Store Settings (Admin)
  storeSettings: StoreSettings;
  updateStoreSettings: (settings: Partial<StoreSettings>) => void;

  // Chat
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string, sender?: 'user' | 'seller' | 'ai') => void;

  // Notifications
  notifications: NotificationItem[];
  markNotificationAsRead: (id: string) => void;

  // User
  currentUser: User;
  updateUserProfile: (data: Partial<User>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('storesteel_lang') as Language) || 'ar';
  });

  const [theme, setThemeState] = useState<ThemeMode>(() => {
    return (localStorage.getItem('storesteel_theme') as ThemeMode) || 'light';
  });

  const [role, setRole] = useState<UserRole>('customer');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false);
  const [isPromotedModalOpen, setIsPromotedModalOpen] = useState(false);

  // Load persistent store state or initial fallback
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('storesteel_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('storesteel_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [externalLinks, setExternalLinks] = useState<ExternalLink[]>(() => {
    const saved = localStorage.getItem('storesteel_links');
    return saved ? JSON.parse(saved) : EXTERNAL_LINKS;
  });

  const [storeSettings, setStoreSettings] = useState<StoreSettings>(() => {
    const saved = localStorage.getItem('storesteel_settings');
    return saved
      ? JSON.parse(saved)
      : {
          announcementAr: 'توصيل مجاني لجميع مناطق المملكة عند الشراء بقيمة 800 ريال فأكثر 🚚',
          announcementEn: 'Free Delivery across KSA on orders over 800 SAR 🚚',
          supportPhone: '+966501234567',
          freeShippingMin: 800,
          storeNameAr: 'StoreSteel الأثاث والديكور الاستيل',
          storeNameEn: 'StoreSteel Luxury Decor'
        };
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('storesteel_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('storesteel_wishlist');
    return saved ? JSON.parse(saved) : ['prod-1', 'prod-3'];
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem('storesteel_coupons');
    return saved ? JSON.parse(saved) : INITIAL_COUPONS;
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('storesteel_orders');
    if (saved) return JSON.parse(saved);

    // Initial sample order
    return [
      {
        id: 'ORD-98231',
        userId: 'usr-1',
        userName: 'أحمد محمود',
        userPhone: '+966 50 123 4567',
        userAddress: 'الرياض، حي النرجس، شارع الملك سلمان',
        items: [
          {
            productId: 'prod-1',
            titleAr: INITIAL_PRODUCTS[0].titleAr,
            titleEn: INITIAL_PRODUCTS[0].titleEn,
            price: INITIAL_PRODUCTS[0].price,
            quantity: 1,
            image: INITIAL_PRODUCTS[0].images[0],
            color: 'Gold & Marble'
          }
        ],
        subtotal: 1250,
        discount: 125,
        shippingFee: 0,
        totalAmount: 1125,
        paymentMethod: 'card',
        status: 'shipped',
        trackingNumber: 'STL-TRK-77492',
        currentCoordinates: { lat: 24.7136, lng: 46.6753 },
        createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
        estimatedDelivery: '2026-07-27'
      }
    ];
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('storesteel_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'seller',
      senderName: 'فريق خدمة StoreSteel',
      text: 'مرحباً بك! يسعدنا الإجابة على جميع استفساراتك حول مقاسات الأثاث المعدني أو خيارات التوصيل.',
      timestamp: '10:00 AM'
    }
  ]);

  const [currentUser, setCurrentUser] = useState<User>({
    id: 'usr-1',
    name: 'أحمد محمود',
    email: 'ahmed.mahmoud@example.com',
    role: 'customer',
    phone: '+966 50 123 4567',
    address: 'الرياض، حي النرجس، شارع الملك سلمان',
    city: 'الرياض',
    createdAt: '2026-01-10'
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('storesteel_lang', language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem('storesteel_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('storesteel_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('storesteel_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('storesteel_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('storesteel_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('storesteel_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('storesteel_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('storesteel_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('storesteel_links', JSON.stringify(externalLinks));
  }, [externalLinks]);

  useEffect(() => {
    localStorage.setItem('storesteel_settings', JSON.stringify(storeSettings));
  }, [storeSettings]);

  const setLanguage = (lang: Language) => setLanguageState(lang);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const addToCart = (product: Product, selectedColor?: string, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id && item.selectedColor === selectedColor);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.selectedColor === selectedColor
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, selectedColor: selectedColor || product.colors?.[0] }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const applyCoupon = (code: string) => {
    const found = coupons.find((c) => c.code.toUpperCase() === code.trim().toUpperCase() && c.isActive);
    if (found) {
      setAppliedCoupon(found);
      return {
        success: true,
        message: language === 'ar' ? `تم تطبيق خصم ${found.discountPercentage}% بنجاح!` : `${found.discountPercentage}% discount applied successfully!`
      };
    }
    return {
      success: false,
      message: language === 'ar' ? 'كوبون غير صالح أو منتهي الصلاحية' : 'Invalid or expired coupon code'
    };
  };

  const removeCoupon = () => setAppliedCoupon(null);

  const addCoupon = (newCoupon: Coupon) => {
    setCoupons((prev) => [newCoupon, ...prev]);
  };

  const placeOrder = (
    paymentMethod: 'cod' | 'card' | 'applepay',
    userAddress: string,
    userPhone: string,
    userName: string
  ): Order => {
    const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const discount = appliedCoupon ? Math.round((subtotal * appliedCoupon.discountPercentage) / 100) : 0;
    const shippingFee = subtotal > 800 ? 0 : 50;
    const totalAmount = subtotal - discount + shippingFee;

    const newOrder: Order = {
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      userId: currentUser.id,
      userName: userName || currentUser.name,
      userPhone: userPhone || currentUser.phone || '',
      userAddress: userAddress || currentUser.address || '',
      items: cart.map((item) => ({
        productId: item.product.id,
        titleAr: item.product.titleAr,
        titleEn: item.product.titleEn,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.images[0],
        color: item.selectedColor
      })),
      subtotal,
      discount,
      shippingFee,
      totalAmount,
      paymentMethod,
      status: 'pending',
      trackingNumber: `STL-TRK-${Math.floor(10000 + Math.random() * 90000)}`,
      currentCoordinates: { lat: 24.7136, lng: 46.6753 },
      createdAt: new Date().toISOString(),
      estimatedDelivery: '2-3 أيام عمل'
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();

    // Add confirmation notification
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        titleAr: `تم استلام طلبك بنجاح #${newOrder.id}`,
        titleEn: `Order #${newOrder.id} Placed`,
        messageAr: `شكراً لتسوقك من StoreSteel! طلبك قيد المراجعة والتجهيز.`,
        messageEn: `Thank you for shopping at StoreSteel! Your order is being processed.`,
        timestamp: 'الآن',
        isRead: false,
        type: 'order'
      },
      ...prev
    ]);

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    );
  };

  const addProduct = (prodData: Omit<Product, 'id' | 'createdAt' | 'rating' | 'reviewCount'>) => {
    const newProd: Product = {
      ...prodData,
      id: `prod-${Date.now()}`,
      rating: 5.0,
      reviewCount: 1,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setProducts((prev) => [newProd, ...prev]);
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const toggleFlashSale = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, isFlashSale: !p.isFlashSale } : p))
    );
  };

  const toggleFeatured = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, isFeatured: !p.isFeatured } : p))
    );
  };

  const deleteCoupon = (code: string) => {
    setCoupons((prev) => prev.filter((c) => c.code.toUpperCase() !== code.toUpperCase()));
  };

  const toggleCouponStatus = (code: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.code.toUpperCase() === code.toUpperCase() ? { ...c, isActive: !c.isActive } : c))
    );
  };

  const addCategory = (cat: Category) => {
    setCategories((prev) => [...prev, cat]);
  };

  const updateCategory = (cat: Category) => {
    setCategories((prev) => prev.map((c) => (c.id === cat.id ? cat : c)));
  };

  const deleteCategory = (catId: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== catId));
  };

  const addExternalLink = (link: ExternalLink) => {
    setExternalLinks((prev) => [...prev, link]);
  };

  const updateExternalLink = (link: ExternalLink) => {
    setExternalLinks((prev) => prev.map((l) => (l.id === link.id ? link : l)));
  };

  const deleteExternalLink = (linkId: string) => {
    setExternalLinks((prev) => prev.filter((l) => l.id !== linkId));
  };

  const updateStoreSettings = (settings: Partial<StoreSettings>) => {
    setStoreSettings((prev) => ({ ...prev, ...settings }));
  };

  const sendChatMessage = (text: string, sender: 'user' | 'seller' | 'ai' = 'user') => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender,
      senderName: sender === 'user' ? currentUser.name : sender === 'ai' ? 'مساعد StoreSteel الذكي' : 'فريق StoreSteel',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages((prev) => [...prev, newMsg]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const updateUserProfile = (data: Partial<User>) => {
    setCurrentUser((prev) => ({ ...prev, ...data }));
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        toggleTheme,
        role,
        setRole,
        activeTab,
        setActiveTab,
        selectedProduct,
        setSelectedProduct,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        isAiModalOpen,
        setIsAiModalOpen,
        isChatModalOpen,
        setIsChatModalOpen,
        isNotificationModalOpen,
        setIsNotificationModalOpen,
        isPromotedModalOpen,
        setIsPromotedModalOpen,
        products,
        categories,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        wishlist,
        toggleWishlist,
        isInWishlist,
        coupons,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        addCoupon,
        deleteCoupon,
        toggleCouponStatus,
        orders,
        placeOrder,
        updateOrderStatus,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleFlashSale,
        toggleFeatured,
        addCategory,
        updateCategory,
        deleteCategory,
        externalLinks,
        addExternalLink,
        updateExternalLink,
        deleteExternalLink,
        storeSettings,
        updateStoreSettings,
        chatMessages,
        sendChatMessage,
        notifications,
        markNotificationAsRead,
        currentUser,
        updateUserProfile
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
