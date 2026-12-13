'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectFavoriteIds, toggleFavorite, clearFavorites } from '@/store/favorites/slice';
import { fetchFavorites, addFavoriteApi, removeFavoriteApi } from '@/store/favorites/operations';
import { fetchProducts } from '@/store/products/operations';
import { addToCart, openCart } from '@/store/cart/slice';
import { addToCartApi } from '@/store/cart/operations';
import { useLanguage } from '@/context/LanguageContext';
import SmallCartIcon from '@/components/icons/SmallCartIcon';
import StarRating from '@/components/star-rating/StarRating';

interface FavoriteDisplayItem {
  id: string;
  name: string;
  nameEn?: string;
  price: number;
  oldPrice?: number;
  art?: string;
  rating?: number;
  reviewsCount?: number;
  mainImageUrl?: string;
  category?: string;
}

type FavoritesTab = 'products' | 'searches' | 'sellers' | 'brands';

interface SavedSearchItem {
  id: string;
  titleEn: string;
  titleUa: string;
  breadcrumbsEn: string[];
  breadcrumbsUa: string[];
  chipsEn: string[];
  chipsUa: string[];
  emailNotifications: boolean;
  newMatchesCount: number;
  createdAt: string;
  href: string;
}

interface SubscribedSellerItem {
  id: string;
  name: string;
  logoUrl: string;
  rating: number;
  reviewsCount: number;
  locationEn: string;
  locationUa: string;
  productsCount: number;
  badgeEn: string;
  badgeUa: string;
  storeUrl: string;
  previewImages: string[];
}

interface SubscribedBrandItem {
  id: string;
  name: string;
  initials: string;
  categoryEn: string;
  categoryUa: string;
  itemsCount: number;
  discountLabelEn: string;
  discountLabelUa: string;
  accentColor: string;
  subscribed: boolean;
}

const STORAGE_KEYS = {
  searches: 'easybuy_saved_searches',
  sellers: 'easybuy_subscribed_sellers',
  brands: 'easybuy_subscribed_brands',
} as const;

const defaultSavedSearches: SavedSearchItem[] = [
  {
    id: 'search-1',
    titleEn: 'Clothes for Women / Outerwear / Jackets',
    titleUa: 'Жіночий одяг / Верхній одяг / Куртки',
    breadcrumbsEn: ['Clothes for Women', 'Outerwear', 'Jackets'],
    breadcrumbsUa: ['Жіночий одяг', 'Верхній одяг', 'Куртки'],
    chipsEn: ['Price: 800–4000 ₴', 'Size: S, M', 'Brand: PUMA, ZARA'],
    chipsUa: ['Ціна: 800–4000 ₴', 'Розмір: S, M', 'Бренд: PUMA, ZARA'],
    emailNotifications: true,
    newMatchesCount: 14,
    createdAt: '2025-02-12',
    href: '/catalogue?minPrice=800&maxPrice=4000',
  },
  {
    id: 'search-2',
    titleEn: 'Winter Leather Boots • Size 38–39',
    titleUa: 'Зимові шкіряні черевики • Розмір 38–39',
    breadcrumbsEn: ['Shoes', "Women's Shoes", 'Winter Boots'],
    breadcrumbsUa: ['Взуття', 'Жіноче взуття', 'Зимові черевики'],
    chipsEn: ['Price: 2000–6500 ₴', 'Size: 38, 39', 'Material: Genuine Leather'],
    chipsUa: ['Ціна: 2000–6500 ₴', 'Розмір: 38, 39', 'Матеріал: Натуральна шкіра'],
    emailNotifications: true,
    newMatchesCount: 6,
    createdAt: '2025-02-16',
    href: '/catalogue?minPrice=2000&maxPrice=6500',
  },
  {
    id: 'search-3',
    titleEn: 'Oversize Knitwear & Cardigans',
    titleUa: 'Оверсайз трикотаж та кардигани',
    breadcrumbsEn: ['Clothes for Women', 'Knitwear', 'Cardigans'],
    breadcrumbsUa: ['Жіночий одяг', 'Трикотаж', 'Кардигани'],
    chipsEn: ['Price: 1000–3500 ₴', 'Size: Oversize', 'Color: Beige, Black'],
    chipsUa: ['Ціна: 1000–3500 ₴', 'Розмір: Oversize', 'Колір: Бежевий, Чорний'],
    emailNotifications: false,
    newMatchesCount: 9,
    createdAt: '2025-02-19',
    href: '/catalogue?minPrice=1000&maxPrice=3500',
  },
];

const defaultSubscribedSellers: SubscribedSellerItem[] = [
  {
    id: 'yourfashion',
    name: 'YourFashion Boutique',
    logoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 142,
    locationEn: 'Kyiv, Ukraine',
    locationUa: 'м. Київ, Україна',
    productsCount: 128,
    badgeEn: 'Verified Seller',
    badgeUa: 'Перевірений продавець',
    storeUrl: '/store/yourfashion',
    previewImages: [
      'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=300&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&auto=format&fit=crop&q=75',
    ],
  },
  {
    id: 'urbanstep',
    name: 'UrbanStep Footwear',
    logoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 96,
    locationEn: 'Lviv, Ukraine',
    locationUa: 'м. Львів, Україна',
    productsCount: 84,
    badgeEn: 'Top Rated',
    badgeUa: 'Топ рейтинг',
    storeUrl: '/store/yourfashion',
    previewImages: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=300&auto=format&fit=crop&q=75',
    ],
  },
  {
    id: 'nordic-knit',
    name: 'Nordic Knit Studio',
    logoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 64,
    locationEn: 'Odesa, Ukraine',
    locationUa: 'м. Одеса, Україна',
    productsCount: 53,
    badgeEn: 'Fast Dispatch',
    badgeUa: 'Швидка відправка',
    storeUrl: '/store/yourfashion',
    previewImages: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1589810635657-232948472d98?w=300&auto=format&fit=crop&q=75',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&auto=format&fit=crop&q=75',
    ],
  },
];

const defaultSubscribedBrands: SubscribedBrandItem[] = [
  {
    id: 'brand-puma',
    name: 'PUMA',
    initials: 'PM',
    categoryEn: 'Sport & Outerwear',
    categoryUa: 'Спорт та верхній одяг',
    itemsCount: 148,
    discountLabelEn: 'Up to -25%',
    discountLabelUa: 'Знижки до -25%',
    accentColor: '#071739',
    subscribed: true,
  },
  {
    id: 'brand-zara',
    name: 'ZARA',
    initials: 'ZR',
    categoryEn: 'Contemporary Fashion',
    categoryUa: 'Сучасний одяг',
    itemsCount: 214,
    discountLabelEn: 'Up to -20%',
    discountLabelUa: 'Знижки до -20%',
    accentColor: '#104c9a',
    subscribed: true,
  },
  {
    id: 'brand-nike',
    name: 'Nike',
    initials: 'NK',
    categoryEn: 'Sneakers & Activewear',
    categoryUa: 'Кросівки та активний одяг',
    itemsCount: 192,
    discountLabelEn: 'Up to -30%',
    discountLabelUa: 'Знижки до -30%',
    accentColor: '#1e293b',
    subscribed: true,
  },
  {
    id: 'brand-adidas',
    name: 'Adidas',
    initials: 'AD',
    categoryEn: 'Sportswear & Originals',
    categoryUa: 'Спортивний одяг та взуття',
    itemsCount: 176,
    discountLabelEn: 'Up to -15%',
    discountLabelUa: 'Знижки до -15%',
    accentColor: '#0f172a',
    subscribed: true,
  },
  {
    id: 'brand-tommy',
    name: 'Tommy Hilfiger',
    initials: 'TH',
    categoryEn: 'Classic & Smart Casual',
    categoryUa: 'Класика та смарт-кежуал',
    itemsCount: 94,
    discountLabelEn: 'Up to -20%',
    discountLabelUa: 'Знижки до -20%',
    accentColor: '#1d4ed8',
    subscribed: true,
  },
  {
    id: 'brand-levis',
    name: "Levi's",
    initials: 'LV',
    categoryEn: 'Denim & Everyday Wear',
    categoryUa: 'Денім та базовий одяг',
    itemsCount: 118,
    discountLabelEn: 'Up to -25%',
    discountLabelUa: 'Знижки до -25%',
    accentColor: '#b91c1c',
    subscribed: true,
  },
];

// Fallback initial products if Redux products store is empty
const defaultCatalogItems = [
  {
    id: '1',
    name: 'Зимова куртка Oversize з капюшоном PUMA WarmCELL',
    nameEn: 'PUMA WarmCELL Winter Oversize Hooded Jacket',
    price: 2450,
    oldPrice: 3100,
    art: '626514',
    rating: 4.9,
    reviewsCount: 14,
    mainImageUrl: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&auto=format&fit=crop&q=80',
    category: 'Верхній одяг',
  },
  {
    id: '2',
    name: 'Елегантна сукня максі з поясом та відкритими плечима',
    nameEn: 'Elegant Off-Shoulder Maxi Dress with Belt',
    price: 1250,
    oldPrice: 1600,
    art: '849201',
    rating: 5.0,
    reviewsCount: 18,
    mainImageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80',
    category: 'Сукні',
  },
  {
    id: '3',
    name: 'Шкіряні зимові черевики на платформі з хутром',
    nameEn: 'Leather Platform Winter Boots with Fur',
    price: 2950,
    oldPrice: 3400,
    art: '849203',
    rating: 4.8,
    reviewsCount: 31,
    mainImageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80',
    category: 'Взуття',
  },
  {
    id: '4',
    name: 'В’язаний оверсайз кардиган з ґудзиками',
    nameEn: 'Knitted Oversize Cardigan with Buttons',
    price: 1100,
    oldPrice: 1450,
    art: '849204',
    rating: 4.7,
    reviewsCount: 15,
    mainImageUrl: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&auto=format&fit=crop&q=80',
    category: 'Кардигани',
  },
];

const mockRecommended = [
  {
    id: 'rec-1',
    name: 'Теплий вовняний светр вільного крою',
    nameEn: 'Warm Loose Fit Woolen Sweater',
    price: 1350,
    oldPrice: 1700,
    rating: 4.8,
    reviewsCount: 22,
    imageUrl: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&auto=format&fit=crop&q=60',
    art: '849301',
  },
  {
    id: 'rec-2',
    name: 'Стьобана демісезонна куртка Oversize',
    nameEn: 'Quilted Demi-Season Oversize Jacket',
    price: 2100,
    oldPrice: 2800,
    rating: 4.9,
    reviewsCount: 29,
    imageUrl: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=500&auto=format&fit=crop&q=60',
    art: '849302',
  },
  {
    id: 'rec-3',
    name: 'Жіночі прямі джинси з високою посадкою',
    nameEn: 'Women High-Rise Straight Leg Jeans',
    price: 1490,
    oldPrice: 1850,
    rating: 4.7,
    reviewsCount: 16,
    imageUrl: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&auto=format&fit=crop&q=60',
    art: '849303',
  },
  {
    id: 'rec-4',
    name: 'Сумка-тоут зі шкіри з подвійною ручкою',
    nameEn: 'Leather Tote Bag with Double Handle',
    price: 1850,
    oldPrice: 2300,
    rating: 5.0,
    reviewsCount: 12,
    imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&auto=format&fit=crop&q=60',
    art: '849304',
  },
];

function readStoredList<T>(key: string, fallback: T[]): T[] {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as T[];
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export default function FavoritesPage() {
  const dispatch = useAppDispatch();
  const favoriteIds = useAppSelector(selectFavoriteIds);
  const storeProducts = useAppSelector((state) => state.products.items);
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);
  const { t, locale } = useLanguage() as { t: (k: string) => string; locale: 'ua' | 'en' };
  const isUa = locale === 'ua';

  const [activeTab, setActiveTab] = useState<FavoritesTab>('products');
  const [sortOption, setSortOption] = useState<'default' | 'price_asc' | 'price_desc' | 'rating'>('default');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persisted subscription lists
  const [savedSearches, setSavedSearches] = useState<SavedSearchItem[]>(defaultSavedSearches);
  const [subscribedSellers, setSubscribedSellers] = useState<SubscribedSellerItem[]>(defaultSubscribedSellers);
  const [subscribedBrands, setSubscribedBrands] = useState<SubscribedBrandItem[]>(defaultSubscribedBrands);
  const [isHydrated, setIsHydrated] = useState(false);

  // Add Saved Search modal/panel state
  const [isAddingSearch, setIsAddingSearch] = useState(false);
  const [newSearchQuery, setNewSearchQuery] = useState('');
  const [newSearchCategory, setNewSearchCategory] = useState('Clothes for Women / Outerwear');
  const [newSearchPriceMin, setNewSearchPriceMin] = useState('500');
  const [newSearchPriceMax, setNewSearchPriceMax] = useState('3500');
  const [newSearchSizes, setNewSearchSizes] = useState('S, M');
  const [newSearchBrands, setNewSearchBrands] = useState('PUMA, ZARA');
  const [newSearchEmail, setNewSearchEmail] = useState(true);

  useEffect(() => {
    setSavedSearches(readStoredList<SavedSearchItem>(STORAGE_KEYS.searches, defaultSavedSearches));
    setSubscribedSellers(readStoredList<SubscribedSellerItem>(STORAGE_KEYS.sellers, defaultSubscribedSellers));
    setSubscribedBrands(readStoredList<SubscribedBrandItem>(STORAGE_KEYS.brands, defaultSubscribedBrands));
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (storeProducts.length === 0) {
      dispatch(fetchProducts());
    }
    if (isLoggedIn) {
      dispatch(fetchFavorites());
    }
  }, [dispatch, isLoggedIn, storeProducts.length]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.searches, JSON.stringify(savedSearches));
    } catch {
      // ignore quota errors
    }
  }, [savedSearches, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.sellers, JSON.stringify(subscribedSellers));
    } catch {
      // ignore quota errors
    }
  }, [subscribedSellers, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.brands, JSON.stringify(subscribedBrands));
    } catch {
      // ignore quota errors
    }
  }, [subscribedBrands, isHydrated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Combine products from store and fallbacks
  const allAvailableProducts = useMemo<FavoriteDisplayItem[]>(() => {
    const combined: FavoriteDisplayItem[] = storeProducts.map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      art: p.art,
      rating: p.rating,
      reviewsCount: p.reviewsCount,
      mainImageUrl: p.mainImageUrl,
    }));
    defaultCatalogItems.forEach((item) => {
      if (!combined.some((p) => p.id === item.id)) {
        combined.push(item);
      }
    });
    return combined;
  }, [storeProducts]);

  // Filter items that are in favorites
  const favoriteItems = useMemo(() => {
    const items = allAvailableProducts.filter(p => favoriteIds.includes(p.id));

    if (sortOption === 'price_asc') {
      return [...items].sort((a, b) => a.price - b.price);
    }
    if (sortOption === 'price_desc') {
      return [...items].sort((a, b) => b.price - a.price);
    }
    if (sortOption === 'rating') {
      return [...items].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    return items;
  }, [allAvailableProducts, favoriteIds, sortOption]);

  const activeBrandsCount = useMemo(
    () => subscribedBrands.filter(b => b.subscribed).length,
    [subscribedBrands]
  );

  const handleMoveAllToCart = () => {
    if (favoriteItems.length === 0) return;
    favoriteItems.forEach(item => {
      dispatch(addToCart({
        id: item.id,
        art: item.art || '626514',
        name: item.name,
        price: item.price,
        image: item.mainImageUrl || 'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&auto=format&fit=crop&q=80',
        quantity: 1,
        size: 'S',
      }));
      if (isLoggedIn) {
        dispatch(addToCartApi({ productId: String(item.id), quantity: 1 }));
      }
    });
    showToast(t('allMovedToCartToast') || 'Всі збережені товари додано до вашого кошика!');
    dispatch(openCart());
  };

  const handleClearFavorites = () => {
    const prevIds = [...favoriteIds];
    dispatch(clearFavorites());
    if (isLoggedIn) {
      prevIds.forEach((favId) => {
        dispatch(removeFavoriteApi(String(favId)));
      });
    }
    showToast(t('wishlistClearedToast') || 'Список бажань очищено');
  };

  const handleToggleSearchEmail = (id: string) => {
    setSavedSearches(prev =>
      prev.map(item => {
        if (item.id !== id) return item;
        const next = !item.emailNotifications;
        showToast(
          next
            ? (isUa ? 'Email-сповіщення увімкнено' : 'Email notifications enabled')
            : (isUa ? 'Email-сповіщення вимкнено' : 'Email notifications paused')
        );
        return { ...item, emailNotifications: next };
      })
    );
  };

  const handleDeleteSearch = (id: string) => {
    setSavedSearches(prev => prev.filter(item => item.id !== id));
    showToast(isUa ? 'Підписку на пошук видалено' : 'Saved search removed');
  };

  const handleAddSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newSearchQuery.trim() || newSearchCategory.trim();
    if (!title) return;

    const crumbs = newSearchCategory
      .split('/')
      .map(s => s.trim())
      .filter(Boolean);

    const chipsEn: string[] = [];
    const chipsUa: string[] = [];
    if (newSearchPriceMin || newSearchPriceMax) {
      chipsEn.push(`Price: ${newSearchPriceMin || '0'}–${newSearchPriceMax || '5000'} ₴`);
      chipsUa.push(`Ціна: ${newSearchPriceMin || '0'}–${newSearchPriceMax || '5000'} ₴`);
    }
    if (newSearchSizes.trim()) {
      chipsEn.push(`Size: ${newSearchSizes.trim()}`);
      chipsUa.push(`Розмір: ${newSearchSizes.trim()}`);
    }
    if (newSearchBrands.trim()) {
      chipsEn.push(`Brand: ${newSearchBrands.trim()}`);
      chipsUa.push(`Бренд: ${newSearchBrands.trim()}`);
    }

    const newItem: SavedSearchItem = {
      id: `search-${Date.now()}`,
      titleEn: title,
      titleUa: title,
      breadcrumbsEn: crumbs.length > 0 ? crumbs : ['Catalogue', title],
      breadcrumbsUa: crumbs.length > 0 ? crumbs : ['Каталог', title],
      chipsEn,
      chipsUa,
      emailNotifications: newSearchEmail,
      newMatchesCount: Math.floor(Math.random() * 12) + 3,
      createdAt: new Date().toISOString().slice(0, 10),
      href: '/catalogue',
    };

    setSavedSearches(prev => [newItem, ...prev]);
    setNewSearchQuery('');
    setIsAddingSearch(false);
    showToast(isUa ? 'Підписку на пошук додано!' : 'Search subscription saved!');
  };

  const handleUnsubscribeSeller = (id: string, name: string) => {
    setSubscribedSellers(prev => prev.filter(s => s.id !== id));
    showToast(isUa ? `Ви відписалися від ${name}` : `Unsubscribed from ${name}`);
  };

  const handleToggleBrandSubscription = (id: string) => {
    setSubscribedBrands(prev =>
      prev.map(brand => {
        if (brand.id !== id) return brand;
        const next = !brand.subscribed;
        showToast(
          next
            ? (isUa ? `Ви підписалися на бренд ${brand.name}` : `Subscribed to ${brand.name}`)
            : (isUa ? `Ви відписалися від бренду ${brand.name}` : `Unsubscribed from ${brand.name}`)
        );
        return { ...brand, subscribed: next };
      })
    );
  };

  const tabs: { id: FavoritesTab; label: string; count: number }[] = [
    { id: 'products', label: isUa ? 'Товари' : 'Products', count: favoriteItems.length },
    { id: 'searches', label: isUa ? 'Підписки на пошук' : 'Saved Searches', count: savedSearches.length },
    { id: 'sellers', label: isUa ? 'Продавці' : 'Sellers', count: subscribedSellers.length },
    { id: 'brands', label: isUa ? 'Бренди' : 'Brands', count: activeBrandsCount },
  ];

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#104c9a] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-fadeIn border border-white/20">
          <span className="text-lg">✓</span>
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Breadcrumbs */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-[1440px] w-full mx-auto px-4 lg:px-8 py-4 flex justify-between items-center text-xs lg:text-sm text-[#104c9a] font-semibold">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:underline opacity-80">{t('home') || (isUa ? 'Головна' : 'Home')}</Link>
            <span>/</span>
            <span className="font-bold text-[#104c9a]">{t('favorites') || (isUa ? 'Обране' : 'Favorites')}</span>
          </div>

          <Link href="/catalogue" className="border border-[#104c9a] rounded-lg px-3.5 py-1.5 flex items-center gap-1.5 text-[#104c9a] font-bold bg-transparent hover:bg-blue-50 transition-colors text-xs">
            <span>← {t('backToCatalog') || (isUa ? 'До каталогу' : 'Catalogue')}</span>
          </Link>
        </div>
      </div>

      <div className="max-w-[1440px] w-full mx-auto px-4 lg:px-8 py-8 lg:py-12">

        {/* Title & Segmented Tabs Header */}
        <div className="flex flex-col gap-5 mb-8 pb-6 border-b border-gray-100">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <h1 className="text-3xl lg:text-[34px] font-bold font-dm text-[#104c9a] mb-1">
                {activeTab === 'products'
                  ? (t('favoritesPageTitle') || (isUa ? 'Список бажань та обране' : 'Wishlist & Favorites'))
                  : (isUa ? 'Мої підписки та обране' : 'Favorites & Subscriptions')}
              </h1>
              <p className="text-xs text-gray-500 font-medium">
                {activeTab === 'products' && `${favoriteItems.length} ${t('itemsInWishlistCount') || (isUa ? 'товарів у списку' : 'items in wishlist')}`}
                {activeTab === 'searches' && (isUa
                  ? `${savedSearches.length} збережених пошукових фільтрів з оновленнями`
                  : `${savedSearches.length} saved search filters with alerts`)}
                {activeTab === 'sellers' && (isUa
                  ? `Ви стежите за ${subscribedSellers.length} магазинами`
                  : `Following ${subscribedSellers.length} verified stores`)}
                {activeTab === 'brands' && (isUa
                  ? `Активні підписки на ${activeBrandsCount} із ${subscribedBrands.length} брендів`
                  : `Subscribed to ${activeBrandsCount} of ${subscribedBrands.length} brands`)}
              </p>
            </div>

            {/* Tab-specific toolbar */}
            {activeTab === 'products' && favoriteItems.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
                <div className="flex items-center gap-2 text-xs text-gray-600 font-bold">
                  <span className="hidden sm:inline">{t('sort') || (isUa ? 'Сортувати' : 'Sort')}:</span>
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as 'default' | 'price_asc' | 'price_desc' | 'rating')}
                    className="border border-gray-300 rounded-xl px-3 py-2 text-xs bg-white text-[#104c9a] font-semibold outline-none focus:border-[#104c9a]"
                  >
                    <option value="default">{isUa ? 'За замовчуванням' : 'Default'}</option>
                    <option value="price_asc">{t('fromCheapToExpensive') || (isUa ? 'Від дешевих до дорогих' : 'Price: low to high')}</option>
                    <option value="price_desc">{t('fromExpensiveToCheap') || (isUa ? 'Від дорогих до дешевих' : 'Price: high to low')}</option>
                    <option value="rating">{isUa ? 'За рейтингом' : 'By rating'}</option>
                  </select>
                </div>

                <button
                  onClick={handleMoveAllToCart}
                  className="bg-[#104c9a] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-blue-800 transition-colors shadow-sm cursor-pointer"
                >
                  {t('addAllToCart') || (isUa ? 'Перемістити все в кошик' : 'Move all to cart')}
                </button>

                <button
                  onClick={handleClearFavorites}
                  className="border border-gray-300 text-gray-600 hover:text-red-500 hover:border-red-300 text-xs font-bold px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  {t('clearWishlist') || (isUa ? 'Очистити' : 'Clear')}
                </button>
              </div>
            )}

            {activeTab === 'searches' && (
              <button
                onClick={() => setIsAddingSearch(prev => !prev)}
                className="bg-[#104c9a] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-blue-800 transition-colors shadow-sm cursor-pointer flex items-center gap-2"
              >
                <span>{isAddingSearch ? '✕' : '+'}</span>
                <span>{isAddingSearch
                  ? (isUa ? 'Закрити форму' : 'Close form')
                  : (isUa ? 'Додати підписку на пошук' : 'Add search subscription')}</span>
              </button>
            )}
          </div>

          {/* Segmented Tab Switcher */}
          <div className="flex flex-wrap gap-2 p-1.5 bg-[#f4f7fb] rounded-2xl border border-[#e3ebf5] w-full lg:w-fit" role="tablist">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-[#104c9a] text-white shadow-sm'
                      : 'text-[#104c9a] hover:bg-white/80'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-[#e5edf7] text-[#104c9a]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: PRODUCTS */}
        {activeTab === 'products' && (
          <>
            {favoriteItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
                {favoriteItems.map((typedItem) => (
                    <div
                      key={typedItem.id}
                      className="group border border-gray-200/80 rounded-2xl p-4 bg-white flex flex-col hover:shadow-xl transition-all duration-300 relative"
                    >
                      <div className="relative w-full aspect-[4/5] bg-[#f7f7f7] rounded-xl overflow-hidden mb-3.5">
                        <Image
                          src={typedItem.mainImageUrl || 'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&auto=format&fit=crop&q=80'}
                          alt={typedItem.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {typedItem.oldPrice && (
                          <div className="absolute top-2.5 left-2.5 bg-[#ff7400] text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-sm">
                            -{Math.round(((typedItem.oldPrice - typedItem.price) / typedItem.oldPrice) * 100)}%
                          </div>
                        )}

                        <button
                          onClick={() => {
                            dispatch(toggleFavorite(typedItem.id));
                            if (isLoggedIn) {
                              dispatch(removeFavoriteApi(String(typedItem.id)));
                            }
                            showToast(t('removedFromFavorites') || (isUa ? 'Видалено з обраного' : 'Removed from favorites'));
                          }}
                          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 shadow-sm flex items-center justify-center text-red-500 hover:scale-110 transition-transform cursor-pointer"
                          title={isUa ? 'Видалити з обраного' : 'Remove from favorites'}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5 mb-2">
                        <StarRating initialRating={typedItem.rating || 4.8} activeColor="#ff7400" className="gap-[2px]" />
                        <span className="text-gray-400 text-[11px] font-semibold">({typedItem.reviewsCount || 10})</span>
                      </div>

                      <Link
                        href={`/product/${typedItem.id}`}
                        className="text-sm font-bold text-[#104c9a] leading-snug line-clamp-2 mb-2 group-hover:text-[#ff7400] transition-colors"
                      >
                        {isUa ? typedItem.name : (typedItem.nameEn || typedItem.name)}
                      </Link>

                      <div className="flex items-baseline gap-2 mt-auto mb-4">
                        <span className="text-lg font-bold font-dm text-[#104c9a]">{typedItem.price} ₴</span>
                        {typedItem.oldPrice && (
                          <span className="text-xs text-gray-400 line-through font-dm">{typedItem.oldPrice} ₴</span>
                        )}
                      </div>

                      <button
                        onClick={() => {
                          dispatch(addToCart({
                            id: typedItem.id,
                            art: typedItem.art || '626514',
                            name: typedItem.name,
                            price: typedItem.price,
                            image: typedItem.mainImageUrl || 'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&auto=format&fit=crop&q=80',
                            quantity: 1,
                            size: 'S',
                          }));
                          if (isLoggedIn) {
                            dispatch(addToCartApi({ productId: String(typedItem.id), quantity: 1 }));
                          }
                          showToast(t('addedToCartToast') || (isUa ? 'Товар додано до кошика!' : 'Added to cart!'));
                          dispatch(openCart());
                        }}
                        className="w-full bg-[#104c9a] text-white text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-800 transition-colors shadow-sm cursor-pointer"
                      >
                        <SmallCartIcon className="w-4 h-4 text-white" />
                        <span>{t('addToCart') || (isUa ? 'В кошик' : 'Add to Cart')}</span>
                      </button>
                    </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center max-w-[480px] mx-auto mb-16 animate-fadeIn">
                <div className="w-24 h-24 bg-orange-50 text-[#ff7400] rounded-full flex items-center justify-center text-4xl mb-6 shadow-sm">
                  ♡
                </div>
                <h2 className="text-2xl font-bold font-dm text-gray-900 mb-2">
                  {t('emptyFavoritesTitle') || (isUa ? 'Ваш список бажань порожній' : 'Your wishlist is empty')}
                </h2>
                <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                  {t('emptyFavoritesDesc') || (isUa ? 'Додавайте вподобані товари, натиснувши на іконку сердечка на картці товару, щоб зберегти їх на потім.' : 'Add products to your wishlist by clicking the heart icon to save them for later.')}
                </p>
                <Link
                  href="/catalogue"
                  className="bg-[#ff7400] text-white font-bold px-8 py-3.5 rounded-xl hover:brightness-110 transition-all shadow-md text-sm"
                >
                  {t('catalogue') || (isUa ? 'Перейти до каталогу' : 'Go to Catalogue')}
                </Link>
              </div>
            )}

            <div className="border-t border-dashed border-gray-200 my-10"></div>

            {/* Recommended Products Carousel */}
            <div className="mt-8">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <h2 className="text-2xl lg:text-[28px] font-bold font-dm text-[#104c9a]">
                    {t('recommendations') || (isUa ? 'Рекомендації для вас' : 'Recommended for you')}
                  </h2>
                  <p className="text-xs text-gray-500">
                    {isUa ? 'Популярні товари з високим рейтингом покупців' : 'Popular products with high buyer ratings'}
                  </p>
                </div>
                <Link href="/catalogue" className="text-[#104c9a] font-bold flex items-center gap-1.5 text-xs hover:underline">
                  <span>{t('allProducts') || (isUa ? 'Всі товари' : 'All products')}</span> →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {mockRecommended.map((item) => (
                  <div
                    key={item.id}
                    className="group border border-gray-200/80 rounded-2xl p-3.5 bg-white flex flex-col hover:shadow-xl transition-all duration-300 relative"
                  >
                    <div className="relative w-full aspect-[4/5] bg-gray-100 rounded-xl overflow-hidden mb-3">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2 left-2 bg-[#ff7400] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-md shadow-sm">
                        -20%
                      </div>
                      <button
                        onClick={() => {
                          const wasFavorited = favoriteIds.includes(item.id);
                          dispatch(toggleFavorite(item.id));
                          if (isLoggedIn) {
                            if (wasFavorited) {
                              dispatch(removeFavoriteApi(String(item.id)));
                            } else {
                              dispatch(addFavoriteApi(String(item.id)));
                            }
                          }
                          showToast(wasFavorited
                            ? (t('removedFromFavorites') || (isUa ? 'Видалено з обраного' : 'Removed from favorites'))
                            : (t('addedToFavorites') || (isUa ? 'Додано до обраного' : 'Added to favorites')));
                        }}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 shadow-sm flex items-center justify-center text-[#104c9a] hover:text-[#ff7400] transition-colors cursor-pointer"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill={favoriteIds.includes(item.id) ? '#ff7400' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                      </button>
                    </div>

                    <div className="flex items-center gap-1 text-[#ff7400] text-xs mb-1.5">
                      <span>★ {item.rating}</span>
                      <span className="text-gray-400 text-[11px]">({item.reviewsCount})</span>
                    </div>

                    <Link
                      href={`/product/${item.id}`}
                      className="text-xs font-bold text-[#104c9a] leading-snug line-clamp-2 mb-2 group-hover:text-[#ff7400] transition-colors"
                    >
                      {isUa ? item.name : item.nameEn}
                    </Link>

                    <div className="flex items-baseline gap-2 mt-auto mb-3">
                      <span className="text-base font-bold font-dm text-[#104c9a]">{item.price} ₴</span>
                      <span className="text-xs text-gray-400 line-through">{item.oldPrice} ₴</span>
                    </div>

                    <button
                      onClick={() => {
                        dispatch(addToCart({
                          id: item.id,
                          art: item.art,
                          name: item.name,
                          price: item.price,
                          image: item.imageUrl,
                          quantity: 1,
                          size: 'M',
                        }));
                        if (isLoggedIn) {
                          dispatch(addToCartApi({ productId: String(item.id), quantity: 1 }));
                        }
                        showToast(t('addedToCartToast') || (isUa ? 'Товар додано до кошика!' : 'Added to cart!'));
                      }}
                      className="w-full bg-[#104c9a] text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-800 transition-colors shadow-sm cursor-pointer"
                    >
                      <SmallCartIcon className="w-4 h-4 text-white" />
                      <span>{t('addToCart') || (isUa ? 'В кошик' : 'Add to Cart')}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* TAB 2: SAVED SEARCHES (Figma 2041:17706) */}
        {activeTab === 'searches' && (
          <div className="space-y-5 mb-12">
            {isAddingSearch && (
              <form
                onSubmit={handleAddSearch}
                className="bg-[#f8fafd] border border-[#dce6f5] rounded-2xl p-5 md:p-6 shadow-sm"
              >
                <h2 className="text-base font-bold text-[#104c9a] mb-4">
                  {isUa ? 'Нова підписка на пошуковий запит' : 'New Saved Search Subscription'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-bold text-[#071739] mb-1.5">
                      {isUa ? 'Назва / Пошуковий запит' : 'Search Title / Query'}
                    </label>
                    <input
                      type="text"
                      value={newSearchQuery}
                      onChange={(e) => setNewSearchQuery(e.target.value)}
                      placeholder={isUa ? 'Напр. Демісезонні пальта' : 'e.g. Trench Coats & Jackets'}
                      className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-xs text-[#071739] outline-none focus:border-[#104c9a]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#071739] mb-1.5">
                      {isUa ? 'Категорія (через /)' : 'Category Breadcrumb (/ separated)'}
                    </label>
                    <input
                      type="text"
                      value={newSearchCategory}
                      onChange={(e) => setNewSearchCategory(e.target.value)}
                      placeholder="Clothes for Women / Outerwear"
                      className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-xs text-[#071739] outline-none focus:border-[#104c9a]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-bold text-[#071739] mb-1.5">
                        {isUa ? 'Ціна від' : 'Min price'}
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={newSearchPriceMin}
                        onChange={(e) => setNewSearchPriceMin(e.target.value)}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-xs text-[#071739] outline-none focus:border-[#104c9a]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#071739] mb-1.5">
                        {isUa ? 'Ціна до' : 'Max price'}
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={newSearchPriceMax}
                        onChange={(e) => setNewSearchPriceMax(e.target.value)}
                        className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-xs text-[#071739] outline-none focus:border-[#104c9a]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-bold text-[#071739] mb-1.5">
                        {isUa ? 'Розміри' : 'Sizes'}
                      </label>
                      <input
                        type="text"
                        value={newSearchSizes}
                        onChange={(e) => setNewSearchSizes(e.target.value)}
                        placeholder="S, M"
                        className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-xs text-[#071739] outline-none focus:border-[#104c9a]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#071739] mb-1.5">
                        {isUa ? 'Бренди' : 'Brands'}
                      </label>
                      <input
                        type="text"
                        value={newSearchBrands}
                        onChange={(e) => setNewSearchBrands(e.target.value)}
                        placeholder="PUMA, ZARA"
                        className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-xs text-[#071739] outline-none focus:border-[#104c9a]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <label className="inline-flex items-center gap-2.5 text-xs font-semibold text-[#071739] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newSearchEmail}
                      onChange={(e) => setNewSearchEmail(e.target.checked)}
                      className="w-4 h-4 accent-[#104c9a] rounded"
                    />
                    <span>{isUa ? 'Надсилати email-сповіщення про нові надходження' : 'Send email alerts for new matching items'}</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingSearch(false)}
                      className="px-4 py-2 rounded-xl border border-gray-300 text-xs font-bold text-gray-600 hover:bg-white cursor-pointer"
                    >
                      {isUa ? 'Скасувати' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-[#ff7400] text-white text-xs font-bold hover:brightness-110 shadow-sm cursor-pointer"
                    >
                      {isUa ? 'Зберегти підписку' : 'Save Search'}
                    </button>
                  </div>
                </div>
              </form>
            )}

            {savedSearches.length > 0 ? (
              <div className="space-y-4">
                {savedSearches.map((search) => {
                  const breadcrumbs = isUa ? search.breadcrumbsUa : search.breadcrumbsEn;
                  const chips = isUa ? search.chipsUa : search.chipsEn;
                  return (
                    <div
                      key={search.id}
                      className="bg-white border border-gray-200/80 rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                    >
                      <div className="space-y-3 flex-1 min-w-0">
                        {/* Category Breadcrumbs */}
                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-gray-500 font-medium">
                          {breadcrumbs.map((crumb, idx) => (
                            <React.Fragment key={`${search.id}-crumb-${idx}`}>
                              {idx > 0 && <span className="text-gray-300">/</span>}
                              <span className={idx === breadcrumbs.length - 1 ? 'text-[#104c9a] font-bold' : ''}>
                                {crumb}
                              </span>
                            </React.Fragment>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-base md:text-lg font-bold font-dm text-[#071739]">
                            {isUa ? search.titleUa : search.titleEn}
                          </h3>
                          <span className="bg-orange-50 text-[#ff7400] border border-orange-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                            +{search.newMatchesCount} {isUa ? 'нових' : 'new'}
                          </span>
                        </div>

                        {/* Active Filter Chips */}
                        <div className="flex flex-wrap gap-2">
                          {chips.map((chip, idx) => (
                            <span
                              key={`${search.id}-chip-${idx}`}
                              className="inline-flex items-center px-3 py-1 rounded-full bg-[#f4f7fb] border border-[#dce6f5] text-[#104c9a] text-xs font-semibold"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Controls: Email Toggle + View Matching Items + Delete */}
                      <div className="flex flex-wrap items-center gap-3 lg:justify-end shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-gray-100">
                        <div className="flex items-center gap-2.5 mr-2">
                          <button
                            type="button"
                            role="switch"
                            aria-checked={search.emailNotifications}
                            onClick={() => handleToggleSearchEmail(search.id)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                              search.emailNotifications ? 'bg-[#104c9a]' : 'bg-gray-300'
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                                search.emailNotifications ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
                          <span className="text-xs font-semibold text-[#071739]">
                            {isUa ? 'Email-сповіщення' : 'Email alerts'}
                          </span>
                        </div>

                        <Link
                          href={search.href || '/catalogue'}
                          className="bg-[#104c9a] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-blue-800 transition-colors shadow-sm"
                        >
                          {isUa ? 'Переглянути товари' : 'View matching items'}
                        </Link>

                        <button
                          type="button"
                          onClick={() => handleDeleteSearch(search.id)}
                          className="p-2.5 rounded-xl border border-gray-200 text-gray-500 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-colors cursor-pointer"
                          title={isUa ? 'Видалити підписку' : 'Delete saved search'}
                          aria-label={isUa ? 'Видалити підписку' : 'Delete saved search'}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white border border-gray-200/80 rounded-2xl p-10 text-center max-w-lg mx-auto">
                <p className="text-lg font-bold text-[#104c9a] mb-2">
                  {isUa ? 'Немає збережених пошуків' : 'No saved searches yet'}
                </p>
                <p className="text-xs text-gray-500 mb-6">
                  {isUa
                    ? 'Створіть підписку на фільтри, щоб отримувати сповіщення про нові товари та знижки.'
                    : 'Save your favorite filter combinations to get notified when matching products arrive.'}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => setIsAddingSearch(true)}
                    className="bg-[#104c9a] text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-blue-800 cursor-pointer"
                  >
                    {isUa ? '+ Додати підписку' : '+ Add search subscription'}
                  </button>
                  <button
                    onClick={() => {
                      setSavedSearches(defaultSavedSearches);
                      showToast(isUa ? 'Приклади пошуків відновлено' : 'Default searches restored');
                    }}
                    className="border border-gray-300 text-[#104c9a] text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-gray-50 cursor-pointer"
                  >
                    {isUa ? 'Відновити приклади' : 'Restore defaults'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SUBSCRIBED SELLERS (Figma 2123:15968) */}
        {activeTab === 'sellers' && (
          <div className="mb-12">
            {subscribedSellers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {subscribedSellers.map((seller) => (
                  <div
                    key={seller.id}
                    className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-4">
                      {/* Store Header */}
                      <div className="flex items-start gap-3.5">
                        <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-[#f4f7fb] border border-gray-200 shrink-0">
                          <Image
                            src={seller.logoUrl}
                            alt={seller.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 className="text-base font-bold font-dm text-[#071739] truncate">
                              {seller.name}
                            </h3>
                            <span className="bg-blue-50 text-[#104c9a] text-[10px] font-bold px-2 py-0.5 rounded-full">
                              {isUa ? seller.badgeUa : seller.badgeEn}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 mb-1">
                            <StarRating initialRating={seller.rating} activeColor="#ff7400" className="gap-[2px]" />
                            <span className="text-xs font-bold text-[#071739]">{seller.rating}</span>
                            <span className="text-xs text-gray-400">
                              ({seller.reviewsCount} {isUa ? 'відгуків' : 'reviews'})
                            </span>
                          </div>
                          <p className="text-xs text-gray-500">
                            {isUa ? seller.locationUa : seller.locationEn} • {seller.productsCount} {isUa ? 'товарів' : 'items'}
                          </p>
                        </div>
                      </div>

                      {/* 3 Preview Product Thumbnails */}
                      <div className="grid grid-cols-3 gap-2.5">
                        {seller.previewImages.slice(0, 3).map((imgUrl, idx) => (
                          <Link
                            key={`${seller.id}-preview-${idx}`}
                            href={seller.storeUrl}
                            className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 group"
                          >
                            <Image
                              src={imgUrl}
                              alt={`${seller.name} preview ${idx + 1}`}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2.5 pt-3 border-t border-gray-100">
                      <Link
                        href={seller.storeUrl}
                        className="flex-1 bg-[#104c9a] text-white text-xs font-bold py-2.5 px-4 rounded-xl text-center hover:bg-blue-800 transition-colors shadow-sm"
                      >
                        {isUa ? 'Перейти в магазин' : 'Go to store'}
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleUnsubscribeSeller(seller.id, seller.name)}
                        className="border border-gray-300 text-gray-600 hover:text-red-500 hover:border-red-300 text-xs font-bold py-2.5 px-4 rounded-xl transition-colors cursor-pointer"
                      >
                        {isUa ? 'Відписатися' : 'Unsubscribe'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white border border-gray-200/80 rounded-2xl p-10 text-center max-w-lg mx-auto">
                <p className="text-lg font-bold text-[#104c9a] mb-2">
                  {isUa ? 'Ви не підписані на жодного продавця' : 'No subscribed sellers yet'}
                </p>
                <p className="text-xs text-gray-500 mb-6">
                  {isUa
                    ? 'Підписуйтесь на улюблені магазини, щоб першими бачити нові колекції та акції.'
                    : 'Follow stores to keep track of their new arrivals and special offers.'}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link
                    href="/store/yourfashion"
                    className="bg-[#104c9a] text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-blue-800"
                  >
                    {isUa ? 'Відкрити YourFashion Boutique' : 'Visit YourFashion Boutique'}
                  </Link>
                  <button
                    onClick={() => {
                      setSubscribedSellers(defaultSubscribedSellers);
                      showToast(isUa ? 'Підписки на магазини відновлено' : 'Default sellers restored');
                    }}
                    className="border border-gray-300 text-[#104c9a] text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-gray-50 cursor-pointer"
                  >
                    {isUa ? 'Відновити приклади' : 'Restore defaults'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: SUBSCRIBED BRANDS (Figma 2124:17056) */}
        {activeTab === 'brands' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {subscribedBrands.map((brand) => (
              <div
                key={brand.id}
                className={`border rounded-2xl p-5 transition-all flex flex-col justify-between gap-4 ${
                  brand.subscribed
                    ? 'bg-white border-gray-200/80 shadow-sm hover:shadow-md'
                    : 'bg-gray-50/70 border-gray-200 opacity-80'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className="w-12 h-12 rounded-2xl text-white font-bold font-dm text-sm flex items-center justify-center shrink-0 shadow-sm"
                      style={{ backgroundColor: brand.accentColor }}
                    >
                      {brand.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold font-dm text-[#071739] truncate">{brand.name}</h3>
                      <p className="text-xs text-gray-500 truncate">
                        {isUa ? brand.categoryUa : brand.categoryEn}
                      </p>
                    </div>
                  </div>

                  <span className="bg-[#ff7400] text-white text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0">
                    {isUa ? brand.discountLabelUa : brand.discountLabelEn}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500 bg-[#f8fafd] px-3.5 py-2.5 rounded-xl border border-[#edf2f9]">
                  <span>
                    {brand.itemsCount} {isUa ? 'товарів у каталозі' : 'items available'}
                  </span>
                  <span
                    className={`font-bold ${
                      brand.subscribed ? 'text-emerald-600' : 'text-gray-400'
                    }`}
                  >
                    {brand.subscribed
                      ? (isUa ? '● Підписані' : '● Subscribed')
                      : (isUa ? '○ Відписано' : '○ Unsubscribed')}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 pt-1">
                  <Link
                    href="/catalogue"
                    className="flex-1 bg-[#104c9a] text-white text-xs font-bold py-2.5 px-4 rounded-xl text-center hover:bg-blue-800 transition-colors shadow-sm"
                  >
                    {isUa ? 'Товари бренду' : 'Browse brand'}
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleToggleBrandSubscription(brand.id)}
                    className={`text-xs font-bold py-2.5 px-4 rounded-xl border transition-colors cursor-pointer ${
                      brand.subscribed
                        ? 'border-gray-300 text-gray-600 hover:text-red-500 hover:border-red-300'
                        : 'border-[#104c9a] text-[#104c9a] bg-blue-50/60 hover:bg-blue-100'
                    }`}
                  >
                    {brand.subscribed
                      ? (isUa ? 'Відписатися' : 'Unsubscribe')
                      : (isUa ? 'Підписатися' : 'Subscribe')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </>
  );
}
