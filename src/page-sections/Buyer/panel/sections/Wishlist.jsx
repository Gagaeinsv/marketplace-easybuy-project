'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectFavoriteIds } from '@/store/favorites/slice';
import { fetchFavorites } from '@/store/favorites/operations';
import { fetchProducts } from '@/store/products/operations';
import { mockProducts } from '@/data/mockProducts';
import ProductCard from '@/components/product-card/ProductCard';
import ShareIcon from '@/components/icons/ShareIcon';
import StarRating from '@/components/star-rating/StarRating';
import Image from 'next/image';
import Link from 'next/link';

const STORAGE_KEYS = {
  searches: 'easybuy_saved_searches',
  sellers: 'easybuy_subscribed_sellers',
  brands: 'easybuy_subscribed_brands',
};

const defaultSavedSearches = [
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

const defaultSubscribedSellers = [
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

const defaultSubscribedBrands = [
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

function readStoredList(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

const EmptyWishlistIllustration = () => {
  const { t } = useLanguage();
  return (
    <div className="w-full flex flex-col items-center justify-center py-10">
      <div className="w-[320px] h-[320px] relative mb-4">
        <Image src="/images/empty-wishlist.svg" alt="Empty Wishlist" fill sizes="400px" className="object-contain" priority />
      </div>
      <h3 className="text-xl font-bold text-[#104c9a] mb-2">{t('wishlistEmptyTitle')}</h3>
      <p className="text-sm text-[#104c9a] opacity-70 mb-6 text-center max-w-sm">{t('wishlistEmptyDesc')}</p>
      <Link href="/catalogue">
        <button className="bg-gradient-to-b from-[#4b99ff] to-[#071739] text-white font-bold py-3 px-8 rounded-xl hover:brightness-110 shadow-md transition-all">
          {t('catalogueBtn')}
        </button>
      </Link>
    </div>
  );
};

const Wishlist = () => {
  const { t, locale } = useLanguage();
  const isUa = locale === 'ua';
  const dispatch = useAppDispatch();
  const favoriteIds = useAppSelector(selectFavoriteIds);
  const storeProducts = useAppSelector((state) => state.products.items);
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);

  const [activeTab, setActiveTab] = useState('products');
  const [savedSearches, setSavedSearches] = useState(defaultSavedSearches);
  const [subscribedSellers, setSubscribedSellers] = useState(defaultSubscribedSellers);
  const [subscribedBrands, setSubscribedBrands] = useState(defaultSubscribedBrands);
  const [isHydrated, setIsHydrated] = useState(false);

  const [isAddingSearch, setIsAddingSearch] = useState(false);
  const [newQuery, setNewQuery] = useState('');
  const [newFilterNote, setNewFilterNote] = useState('Price: 800–3500 ₴, Size: M');
  const [toastMsg, setToastMsg] = useState(null);

  useEffect(() => {
    setSavedSearches(readStoredList(STORAGE_KEYS.searches, defaultSavedSearches));
    setSubscribedSellers(readStoredList(STORAGE_KEYS.sellers, defaultSubscribedSellers));
    setSubscribedBrands(readStoredList(STORAGE_KEYS.brands, defaultSubscribedBrands));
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
      // ignore storage errors
    }
  }, [savedSearches, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.sellers, JSON.stringify(subscribedSellers));
    } catch {
      // ignore storage errors
    }
  }, [subscribedSellers, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.brands, JSON.stringify(subscribedBrands));
    } catch {
      // ignore storage errors
    }
  }, [subscribedBrands, isHydrated]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2600);
  };

  const availableProducts = useMemo(() => {
    const mappedStoreProducts = storeProducts.map((item) => ({
      id: item.id,
      title: item.name,
      image: item.mainImageUrl,
      price: item.price,
      oldPrice: item.discountValue ? item.price + item.discountValue : undefined,
      isOnSale: item.discountStatus !== 'NONE' && Boolean(item.discountValue),
      brand: 'EasyBuy',
    }));
    mockProducts.forEach((mockItem) => {
      if (!mappedStoreProducts.some((p) => p.id === mockItem.id)) {
        mappedStoreProducts.push(mockItem);
      }
    });
    return mappedStoreProducts;
  }, [storeProducts]);

  const favoriteProducts = availableProducts.filter(p => favoriteIds.includes(p.id));
  const activeBrandsCount = useMemo(
    () => subscribedBrands.filter(b => b.subscribed).length,
    [subscribedBrands]
  );

  const subTabs = [
    { id: 'products', label: isUa ? 'Товари' : 'Products', count: favoriteProducts.length },
    { id: 'searches', label: isUa ? 'Пошуки' : 'Searches', count: savedSearches.length },
    { id: 'sellers', label: isUa ? 'Продавці' : 'Sellers', count: subscribedSellers.length },
    { id: 'brands', label: isUa ? 'Бренди' : 'Brands', count: activeBrandsCount },
  ];

  const handleToggleSearchEmail = (id) => {
    setSavedSearches(prev =>
      prev.map(item => (item.id === id ? { ...item, emailNotifications: !item.emailNotifications } : item))
    );
    showToast(isUa ? 'Налаштування сповіщень оновлено' : 'Notification preference updated');
  };

  const handleDeleteSearch = (id) => {
    setSavedSearches(prev => prev.filter(item => item.id !== id));
    showToast(isUa ? 'Підписку видалено' : 'Saved search deleted');
  };

  const handleAddQuickSearch = (e) => {
    e.preventDefault();
    const trimmed = newQuery.trim();
    if (!trimmed) return;
    const chips = newFilterNote
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);
    const created = {
      id: `search-${Date.now()}`,
      titleEn: trimmed,
      titleUa: trimmed,
      breadcrumbsEn: ['Catalogue', trimmed],
      breadcrumbsUa: ['Каталог', trimmed],
      chipsEn: chips.length ? chips : ['Price: Any'],
      chipsUa: chips.length ? chips : ['Ціна: Будь-яка'],
      emailNotifications: true,
      newMatchesCount: 4,
      createdAt: new Date().toISOString().slice(0, 10),
      href: '/catalogue',
    };
    setSavedSearches(prev => [created, ...prev]);
    setNewQuery('');
    setIsAddingSearch(false);
    showToast(isUa ? 'Підписку на пошук збережено' : 'Search subscription added');
  };

  const handleUnsubscribeSeller = (id, name) => {
    setSubscribedSellers(prev => prev.filter(s => s.id !== id));
    showToast(isUa ? `Відписано від ${name}` : `Unsubscribed from ${name}`);
  };

  const handleToggleBrand = (id) => {
    setSubscribedBrands(prev =>
      prev.map(b => (b.id === id ? { ...b, subscribed: !b.subscribed } : b))
    );
    showToast(isUa ? 'Підписку на бренд оновлено' : 'Brand subscription updated');
  };

  const handleShare = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}/favorites`);
      showToast(isUa ? 'Посилання скопійовано' : 'Wishlist link copied');
    }
  };

  return (
    <div className="w-full relative">
      {toastMsg && (
        <div className="mb-4 bg-[#104c9a] text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center justify-between shadow-sm">
          <span>✓ {toastMsg}</span>
        </div>
      )}

      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <h2 className="text-2xl font-bold text-[#104c9a]">{t('wishlist') || 'Wishlist'}</h2>
        <div className="flex items-center gap-3">
          {activeTab === 'products' && favoriteProducts.length > 0 && (
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-2 text-[#104c9a] font-bold hover:text-blue-700 transition-colors text-sm cursor-pointer"
            >
              <ShareIcon className="w-4 h-4" />
              {t('shareWishlist')}
            </button>
          )}
          <Link
            href="/favorites"
            className="text-xs font-bold text-[#ff7400] hover:underline"
          >
            {isUa ? 'Відкрити повну сторінку →' : 'Open full page →'}
          </Link>
        </div>
      </div>

      {/* Compact Sub-Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-[#f4f7fb] border border-[#e3ebf5] rounded-xl mb-6 w-full sm:w-fit">
        {subTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                isActive
                  ? 'bg-[#104c9a] text-white shadow-sm'
                  : 'text-[#104c9a] hover:bg-white'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#e5edf7] text-[#104c9a]'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sub-tab 1: Products */}
      {activeTab === 'products' && (
        favoriteProducts.length === 0 ? (
          <EmptyWishlistIllustration />
        ) : (
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
            {favoriteProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 h-full">
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        )
      )}

      {/* Sub-tab 2: Saved Searches */}
      {activeTab === 'searches' && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <p className="text-xs text-gray-500">
              {isUa ? 'Збережені запити та email-сповіщення' : 'Saved filter queries & email alerts'}
            </p>
            <button
              type="button"
              onClick={() => setIsAddingSearch(prev => !prev)}
              className="text-xs font-bold bg-[#104c9a] text-white px-3 py-1.5 rounded-lg hover:bg-blue-800 cursor-pointer"
            >
              {isAddingSearch ? (isUa ? 'Закрити' : 'Close') : (isUa ? '+ Додати пошук' : '+ Add search')}
            </button>
          </div>

          {isAddingSearch && (
            <form onSubmit={handleAddQuickSearch} className="bg-[#f8fafd] border border-[#dce6f5] rounded-xl p-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={newQuery}
                  onChange={(e) => setNewQuery(e.target.value)}
                  placeholder={isUa ? 'Запит (напр. Зимові куртки)' : 'Query (e.g. Winter Jackets)'}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-[#071739] outline-none focus:border-[#104c9a]"
                  required
                />
                <input
                  type="text"
                  value={newFilterNote}
                  onChange={(e) => setNewFilterNote(e.target.value)}
                  placeholder={isUa ? 'Фільтри через кому' : 'Comma-separated filters'}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-[#071739] outline-none focus:border-[#104c9a]"
                />
              </div>
              <button
                type="submit"
                className="bg-[#ff7400] text-white text-xs font-bold px-4 py-2 rounded-lg hover:brightness-110 cursor-pointer"
              >
                {isUa ? 'Зберегти' : 'Save search'}
              </button>
            </form>
          )}

          {savedSearches.length > 0 ? (
            savedSearches.map((search) => {
              const breadcrumbs = isUa ? search.breadcrumbsUa : search.breadcrumbsEn;
              const chips = isUa ? search.chipsUa : search.chipsEn;
              return (
                <div
                  key={search.id}
                  className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="text-[11px] text-gray-400 font-medium truncate">
                      {breadcrumbs.join(' / ')}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#071739]">
                        {isUa ? search.titleUa : search.titleEn}
                      </span>
                      <span className="bg-orange-50 text-[#ff7400] text-[10px] font-bold px-2 py-0.5 rounded-full">
                        +{search.newMatchesCount}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {chips.map((chip, idx) => (
                        <span
                          key={`${search.id}-c-${idx}`}
                          className="text-[11px] font-semibold bg-[#f4f7fb] text-[#104c9a] px-2.5 py-0.5 rounded-full border border-[#dce6f5]"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={search.emailNotifications}
                      onClick={() => handleToggleSearchEmail(search.id)}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${
                        search.emailNotifications ? 'bg-[#104c9a]' : 'bg-gray-300'
                      }`}
                      title={isUa ? 'Email-сповіщення' : 'Email notifications'}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                          search.emailNotifications ? 'translate-x-4.5' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                    <Link
                      href={search.href || '/catalogue'}
                      className="bg-[#104c9a] text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-blue-800"
                    >
                      {isUa ? 'Переглянути' : 'View'}
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDeleteSearch(search.id)}
                      className="p-1.5 rounded-lg border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200 cursor-pointer"
                      aria-label={isUa ? 'Видалити' : 'Delete'}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
              <p className="text-sm font-bold text-[#104c9a] mb-2">
                {isUa ? 'Немає збережених пошуків' : 'No saved searches'}
              </p>
              <button
                type="button"
                onClick={() => setSavedSearches(defaultSavedSearches)}
                className="text-xs font-bold text-[#ff7400] hover:underline cursor-pointer"
              >
                {isUa ? 'Відновити приклади' : 'Restore defaults'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Sub-tab 3: Sellers */}
      {activeTab === 'sellers' && (
        subscribedSellers.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {subscribedSellers.map((seller) => (
              <div
                key={seller.id}
                className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
                    <Image src={seller.logoUrl} alt={seller.name} fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-[#071739] truncate">{seller.name}</h3>
                    <div className="flex items-center gap-1.5 my-0.5">
                      <StarRating initialRating={seller.rating} activeColor="#ff7400" className="gap-[1px]" />
                      <span className="text-xs font-bold text-[#071739]">{seller.rating}</span>
                      <span className="text-[11px] text-gray-400">({seller.reviewsCount})</span>
                    </div>
                    <p className="text-[11px] text-gray-500">
                      {isUa ? seller.locationUa : seller.locationEn}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {seller.previewImages.slice(0, 3).map((imgUrl, idx) => (
                    <Link
                      key={`${seller.id}-thumb-${idx}`}
                      href={seller.storeUrl}
                      className="relative aspect-square rounded-lg overflow-hidden bg-gray-100"
                    >
                      <Image src={imgUrl} alt={`${seller.name} ${idx + 1}`} fill className="object-cover" />
                    </Link>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                  <Link
                    href={seller.storeUrl}
                    className="flex-1 bg-[#104c9a] text-white text-xs font-bold py-2 px-3 rounded-lg text-center hover:bg-blue-800"
                  >
                    {isUa ? 'Перейти в магазин' : 'Go to store'}
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleUnsubscribeSeller(seller.id, seller.name)}
                    className="border border-gray-300 text-gray-600 hover:text-red-500 hover:border-red-300 text-xs font-bold py-2 px-3 rounded-lg cursor-pointer"
                  >
                    {isUa ? 'Відписатися' : 'Unsubscribe'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
            <p className="text-sm font-bold text-[#104c9a] mb-2">
              {isUa ? 'Немає підписок на продавців' : 'No subscribed sellers'}
            </p>
            <button
              type="button"
              onClick={() => setSubscribedSellers(defaultSubscribedSellers)}
              className="text-xs font-bold text-[#ff7400] hover:underline cursor-pointer"
            >
              {isUa ? 'Відновити приклади' : 'Restore defaults'}
            </button>
          </div>
        )
      )}

      {/* Sub-tab 4: Brands */}
      {activeTab === 'brands' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {subscribedBrands.map((brand) => (
            <div
              key={brand.id}
              className={`border rounded-xl p-3.5 flex flex-col justify-between gap-3 transition-all ${
                brand.subscribed ? 'bg-white border-gray-200 shadow-sm' : 'bg-gray-50 border-gray-200 opacity-75'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className="w-9 h-9 rounded-xl text-white text-xs font-bold flex items-center justify-center shrink-0"
                    style={{ backgroundColor: brand.accentColor }}
                  >
                    {brand.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#071739] truncate">{brand.name}</div>
                    <div className="text-[11px] text-gray-500">
                      {brand.itemsCount} {isUa ? 'товарів' : 'items'}
                    </div>
                  </div>
                </div>
                <span className="bg-[#ff7400] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0">
                  {isUa ? brand.discountLabelUa : brand.discountLabelEn}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/catalogue"
                  className="flex-1 bg-[#104c9a] text-white text-xs font-bold py-1.5 px-2.5 rounded-lg text-center hover:bg-blue-800"
                >
                  {isUa ? 'Товари' : 'Browse'}
                </Link>
                <button
                  type="button"
                  onClick={() => handleToggleBrand(brand.id)}
                  className={`text-xs font-bold py-1.5 px-2.5 rounded-lg border cursor-pointer ${
                    brand.subscribed
                      ? 'border-gray-300 text-gray-600 hover:text-red-500 hover:border-red-300'
                      : 'border-[#104c9a] text-[#104c9a] bg-blue-50'
                  }`}
                >
                  {brand.subscribed ? (isUa ? 'Відписатися' : 'Unsubscribe') : (isUa ? 'Підписатися' : 'Subscribe')}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
