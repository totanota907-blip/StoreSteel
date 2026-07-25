import { Product, Category, Coupon, ExternalLink, NotificationItem } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'furniture',
    nameAr: 'أثاث معدني واستيل',
    nameEn: 'Metal & Steel Furniture',
    icon: 'Armchair',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80',
    itemCount: 42
  },
  {
    id: 'decor',
    nameAr: 'ديكورات جدارية ستيل',
    nameEn: 'Steel Wall Decor',
    icon: 'LayoutGrid',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
    itemCount: 38
  },
  {
    id: 'lighting',
    nameAr: 'إضاءة ودلايات حديثة',
    nameEn: 'Modern Lighting',
    icon: 'Lightbulb',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
    itemCount: 29
  },
  {
    id: 'shelves',
    nameAr: 'رفوف ومنظمات ستيل',
    nameEn: 'Steel Racks & Shelves',
    icon: 'Layers',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80',
    itemCount: 24
  },
  {
    id: 'outdoor',
    nameAr: 'ديكورات حدائق ومداخل',
    nameEn: 'Outdoor & Entrance Decor',
    icon: 'TreeOutdoor',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    itemCount: 19
  },
  {
    id: 'accessories',
    nameAr: 'إكسسوارات منزلية فاخرة',
    nameEn: 'Luxury Home Accessories',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80',
    itemCount: 56
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    titleAr: 'طاولة قهوة فاخرة من الفولاذ المقاوم للصنع الذهبي ستيل 304',
    titleEn: 'Luxury Stainless Steel 304 Golden Coffee Table',
    descriptionAr: 'طاولة قهوة مودرن بتصميم هندي معاصر مصنعة من الفولاذ الذهبي المقاوم للصدأ والخدش، مع سطح رخامي أبيض فاخر ومقاوم للحرارة.',
    descriptionEn: 'Contemporary modern coffee table made of scratch-proof golden stainless steel 304 with premium heat-resistant white marble top.',
    price: 1250,
    originalPrice: 1600,
    rating: 4.9,
    reviewCount: 128,
    images: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'furniture',
    stock: 14,
    sellerId: 'seller-1',
    sellerName: 'StoreSteel Official Store',
    isFeatured: true,
    isFlashSale: true,
    steelMaterialAr: 'فولاذ ستيل مقاوم للصدأ 304 بطلاء ذهبي حراري PVD',
    steelMaterialEn: 'Stainless Steel 304 with PVD Gold Coating',
    dimensions: '120cm x 70cm x 45cm',
    colors: ['Gold & Marble', 'Black & Marble', 'Silver & Marble'],
    createdAt: '2026-06-10'
  },
  {
    id: 'prod-2',
    titleAr: 'ديكور جداري معدني ثلاثي الأبعاد - لوحة ستيل ذهبية وسوداء',
    titleEn: '3D Metal Wall Art - Golden & Black Steel Panels',
    descriptionAr: 'تحفة فنية معلقة مصنوعة يدوياً من حديد الاستيل المقاوم للصدأ، تعكس الأناقة في الصالونات والمداخل بلمسة ذهبية ملكية.',
    descriptionEn: 'Handcrafted steel wall sculpture panel featuring gold leaf accents and rust-proof coating, ideal for modern living rooms.',
    price: 480,
    originalPrice: 650,
    rating: 4.8,
    reviewCount: 95,
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'decor',
    stock: 25,
    sellerId: 'seller-1',
    sellerName: 'StoreSteel Official Store',
    isFeatured: true,
    isFlashSale: false,
    steelMaterialAr: 'معدن استيل قص ليزر عالي الدقة',
    steelMaterialEn: 'Laser-cut precision Steel',
    dimensions: '140cm x 65cm',
    colors: ['Royal Gold & Charcoal', 'Silver & Black'],
    createdAt: '2026-06-15'
  },
  {
    id: 'prod-3',
    titleAr: 'ثريا دلاية مودرن حلقية ستيل مع إضاءة LED مدمجة ثلاثية الألوان',
    titleEn: 'Modern Ring Steel Chandelier Pendant LED Light',
    descriptionAr: 'ثريا معلقة بتصميم حلقي من الاستيل الملمع، تدعم الإضاءة الثلاثية (أبيض، دافئ، كريمي) مع جهاز تحكم عن بعد.',
    descriptionEn: 'Polished steel pendant ceiling chandelier with 3-color dimmable LED ring light and wireless remote control.',
    price: 720,
    originalPrice: 950,
    rating: 4.9,
    reviewCount: 210,
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'lighting',
    stock: 18,
    sellerId: 'seller-2',
    sellerName: 'Luxe Steel Lighting',
    isFeatured: true,
    isFlashSale: true,
    steelMaterialAr: 'استيل كروم ملمع عالي الجودة',
    steelMaterialEn: 'High-polish Chrome Steel',
    dimensions: 'Diameter 80cm',
    colors: ['Mirror Gold', 'Mirror Chrome', 'Matte Black'],
    createdAt: '2026-06-18'
  },
  {
    id: 'prod-4',
    titleAr: 'وحدة رفوف مكتبية وجدارية استيل أسود مطفي مع خشب السنديان',
    titleEn: 'Matte Black Steel & Oak Wood Multipurpose Wall Rack',
    descriptionAr: 'منظم جداري عصري يتحمل أوزان ثقيلة، هيكل من الصلب الأسود المقاوم للصدأ وأرفف من خشب السنديان الطبيعي.',
    descriptionEn: 'Heavy-duty modular shelving unit with matte black steel frame and solid oak wood panels.',
    price: 590,
    originalPrice: 780,
    rating: 4.7,
    reviewCount: 64,
    images: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'shelves',
    stock: 30,
    sellerId: 'seller-1',
    sellerName: 'StoreSteel Official Store',
    isFeatured: false,
    isFlashSale: false,
    steelMaterialAr: 'صلب معالج حرارياً بطلاء الكتروستاتيك',
    steelMaterialEn: 'Electrostatic Coated Steel',
    dimensions: '180cm x 90cm x 35cm',
    colors: ['Black & Natural Wood', 'Gold & White Wood'],
    createdAt: '2026-06-20'
  },
  {
    id: 'prod-5',
    titleAr: 'طقم مرايا جدارية ستيل مقوسة باللون الذهبي المطفي (طقم 3 قطع)',
    titleEn: 'Set of 3 Arched Golden Steel Wall Mirrors',
    descriptionAr: 'طقم مرآة جدارية بتصميم قوسي روماني مع إطار ستيل ناعم، يضفي إحساساً بالاتساع والأناقة لمداخل المكاتب والمنازل.',
    descriptionEn: 'Trio of arched wall mirrors framed in brushed golden stainless steel, expanding visual space elegantly.',
    price: 890,
    originalPrice: 1100,
    rating: 5.0,
    reviewCount: 142,
    images: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'accessories',
    stock: 8,
    sellerId: 'seller-2',
    sellerName: 'Luxe Steel Lighting',
    isFeatured: true,
    isFlashSale: true,
    steelMaterialAr: 'استيل مطفي مقاوم للرطوبة والصدمات',
    steelMaterialEn: 'Brushed Moisture-Resistant Steel Frame',
    dimensions: 'Large: 150x50cm, Med: 120x40cm, Small: 90x30cm',
    colors: ['Brushed Gold', 'Brushed Rose Gold', 'Satin Silver'],
    createdAt: '2026-06-22'
  },
  {
    id: 'prod-6',
    titleAr: 'مبخرة وموزع عطور استيل ذهبي فندقي بتصميم الهندسة الإسلامية',
    titleEn: 'Luxury Geometric Steel Incense Burner & Aroma Stand',
    descriptionAr: 'تحفة مبخرة منزلية فاخرة مصنوعة من الاستيل الذهبي غير القابل للتغير، مع قاعدة كريستالية ودرج لحفظ العود.',
    descriptionEn: 'Hotel-grade golden steel incense burner with Islamic geometric lattice design and crystal base.',
    price: 240,
    originalPrice: 320,
    rating: 4.9,
    reviewCount: 310,
    images: [
      'https://images.unsplash.com/photo-1602928321679-560b4139c901?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'accessories',
    stock: 50,
    sellerId: 'seller-1',
    sellerName: 'StoreSteel Official Store',
    isFeatured: false,
    isFlashSale: false,
    steelMaterialAr: 'استيل مصقول مقاوم للحرارة العالية',
    steelMaterialEn: 'Heat-resistant polished steel',
    dimensions: '25cm x 15cm x 15cm',
    colors: ['Shiny Gold', 'Rose Gold', 'Antique Bronze'],
    createdAt: '2026-06-25'
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'STEEL10',
    discountPercentage: 10,
    descriptionAr: 'خصم 10% على جميع منتجات الديكور والأثاث',
    descriptionEn: '10% OFF on all steel decor and furniture',
    validUntil: '2026-12-31',
    isActive: true
  },
  {
    code: 'DECOR20',
    discountPercentage: 20,
    descriptionAr: 'خصم خاص 20% عند الشراء بقيمة 1000 ريال فأكثر',
    descriptionEn: '20% OFF on orders over 1000 SAR',
    validUntil: '2026-12-31',
    isActive: true
  },
  {
    code: 'TEMUSPECIAL',
    discountPercentage: 25,
    descriptionAr: 'كوبون الشريك الحصري لمنتجات عروض Temu والعروض الخارجية',
    descriptionEn: 'Special Partner Coupon for Temu and partner offers',
    validUntil: '2026-12-31',
    isActive: true
  }
];

export const EXTERNAL_LINKS: ExternalLink[] = [
  {
    id: 'link-wordpress',
    titleAr: 'الموقع الرسمي لمتجر الديكور والستيل',
    titleEn: 'Official Store Website',
    url: 'https://httpsmatjardecorationcomcomm1.wordpress.com/',
    type: 'wordpress',
    badgeAr: 'الموقع الرئيسي',
    badgeEn: 'Official Web',
    iconName: 'Globe'
  },
  {
    id: 'link-tiktok',
    titleAr: 'حسابنا الرسمي على تيك توك (Dragonne7ui)',
    titleEn: 'TikTok Official Profile (@dragonne7ui)',
    url: 'https://www.tiktok.com/@dragonne7ui?_r=1&_t=ZS-98Kk6vIPeqH',
    type: 'tiktok',
    badgeAr: 'فيديوهات واستعراض المنتجات',
    badgeEn: 'Product Videos',
    iconName: 'Video'
  },
  {
    id: 'link-facebook',
    titleAr: 'صفحة فيسبوك ماركتبليس للقطع الحصرية',
    titleEn: 'Facebook Marketplace Profile',
    url: 'https://www.facebook.com/marketplace/profile/100001514029264/?ref=permalink&mibextid=dXMIcH',
    type: 'facebook',
    badgeAr: 'عروض الماركتبليس',
    badgeEn: 'Marketplace Deals',
    iconName: 'Facebook'
  },
  {
    id: 'link-temu',
    titleAr: 'رابط العرض الترويجي الحصري - Temu Partner Deal',
    titleEn: 'Exclusive Promoted Temu Partner Offer',
    url: 'https://temu.to/k/e9n8ff7hqdr',
    type: 'temu',
    badgeAr: 'عرض خاص + خصم إضافي',
    badgeEn: 'Special Bonus Offer',
    iconName: 'Gift'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    titleAr: 'مرحباً بك في StoreSteel!',
    titleEn: 'Welcome to StoreSteel!',
    messageAr: 'استمتع بتجربة تسوق فريدة لأرقى الديكورات والأثاث المعدني المصنع بأعلى معايير الجودة.',
    messageEn: 'Enjoy a unique shopping experience for fine decor and steel furniture.',
    timestamp: 'منذ دقائق',
    isRead: false,
    type: 'system'
  },
  {
    id: 'notif-2',
    titleAr: 'عرض خاص حصري من شريكنا Temu',
    titleEn: 'Special Offer from Temu Partner',
    messageAr: 'احصل على خصم إضافي واستفد من الرابط الترويجي الحصري لتسوق أفضل المنتجات.',
    messageEn: 'Get an extra discount via our exclusive promoted link.',
    timestamp: 'ساعة واحدة',
    isRead: false,
    type: 'promo',
    link: 'https://temu.to/k/e9n8ff7hqdr'
  }
];
