'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch } from '@/store/hooks';
import { logOut } from '@/store/auth/operations';

const initialPromotions = [
  { id: '1', name: 'Новорічні знижки 2026', code: 'NEWYEAR26', period: '09.12.25 - 07.01.26', value: '-10%', category: 'Взуття', status: 'Active', description: 'Святковий розпродаж зимової колекції' },
  { id: '2', name: 'Black Friday EasyBuy', code: 'BLACKFRIDAY', period: '20.11.25 - 30.11.25', value: '-20%', category: 'Одяг', status: 'Completed', description: 'Грандіозний розпродаж' },
  { id: '3', name: 'Весняний старт PROMO', code: 'SPRING26', period: '01.03.26 - 31.03.26', value: '-15%', category: 'Верхній одяг', status: 'Planned', description: 'Знижка на нові куртки та вітровки' },
  { id: '4', name: 'Безкоштовна доставка', code: 'FREESHIP', period: '01.01.26 - 31.12.26', value: '0 ₴', category: 'Всі категорії', status: 'Active', description: 'Безкоштовна доставка на замовлення від 1500 грн' },
  { id: '5', name: 'Великодній купон', code: 'EASTER10', period: '15.04.26 - 25.04.26', value: '-10%', category: 'Сукні', status: 'Planned', description: 'Знижка до свят' },
];

const participatingCatalog = [
  {
    id: 'p-1',
    nameUa: 'Nike Air Max Plus Triple Black',
    nameEn: 'Nike Air Max Plus Triple Black',
    category: 'Взуття',
    price: 3290,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=80',
  },
  {
    id: 'p-2',
    nameUa: 'Jordan Light Grey Sneaker Classic',
    nameEn: 'Jordan Light Grey Sneaker Classic',
    category: 'Взуття',
    price: 4400,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500&auto=format&fit=crop&q=80',
  },
  {
    id: 'p-3',
    nameUa: 'Тепла зимова парка з хутряним капюшоном',
    nameEn: 'Warm Winter Parka with Fur Hood',
    category: 'Верхній одяг',
    price: 5800,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=500&auto=format&fit=crop&q=80',
  },
  {
    id: 'p-4',
    nameUa: 'Сукня міді з натурального шовку',
    nameEn: 'Natural Silk Midi Dress',
    category: 'Сукні',
    price: 3100,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format&fit=crop&q=80',
  },
  {
    id: 'p-5',
    nameUa: 'В’язаний кардиган вільного крою',
    nameEn: 'Relaxed Fit Knitted Cardigan',
    category: 'Одяг',
    price: 2450,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&auto=format&fit=crop&q=80',
  },
  {
    id: 'p-6',
    nameUa: 'Nike Dunk Low Retro White Black',
    nameEn: 'Nike Dunk Low Retro White Black',
    category: 'Взуття',
    price: 3800,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&auto=format&fit=crop&q=80',
  },
];

const parseDiscountPercent = (valueStr) => {
  if (!valueStr) return 0;
  const match = String(valueStr).match(/(\d+(?:\.\d+)?)\s*%/);
  if (!match) return 0;
  const num = Number(match[1]);
  return Number.isFinite(num) && num > 0 && num < 100 ? num : 0;
};

const Promotions = () => {
  const { t, locale } = useLanguage();
  const isUa = locale === 'ua';
  const dispatch = useAppDispatch();

  const [promotions, setPromotions] = useState(initialPromotions);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPromoId, setEditingPromoId] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  // Live Promotion Preview State (Figma 2157:20535)
  const [previewPromo, setPreviewPromo] = useState(null);
  const [previewOrigin, setPreviewOrigin] = useState('table'); // 'table' | 'modal'
  const [copiedCode, setCopiedCode] = useState(false);

  const [formData, setFormData] = useState({
    type: 'Discount on product (%)',
    name: '',
    code: '',
    description: '',
    category: 'Взуття',
    value: '-10%',
    startDate: '',
    endDate: '',
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const getStatusLabel = (status) => {
    if (status === 'Active') return isUa ? 'Активна' : 'Active';
    if (status === 'Planned') return isUa ? 'Запланована' : 'Planned';
    if (status === 'Completed') return isUa ? 'Завершена' : 'Completed';
    return status;
  };

  const handleLogout = () => {
    dispatch(logOut());
  };

  const handleOpenCreate = () => {
    setEditingPromoId(null);
    setFormData({
      type: 'Discount on product (%)',
      name: '',
      code: '',
      description: '',
      category: 'Взуття',
      value: '-10%',
      startDate: '',
      endDate: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (promo) => {
    setEditingPromoId(promo.id);
    const dates = (promo.period || '').split(' - ');
    setFormData({
      type: (promo.value || '').includes('%') ? 'Discount on product (%)' : 'Free shipping',
      name: promo.name,
      code: promo.code || '',
      description: promo.description || '',
      category: promo.category,
      value: promo.value,
      startDate: dates[0] || '',
      endDate: dates[1] || '',
    });
    setIsModalOpen(true);
  };

  const handleOpenPreviewFromRow = (promo) => {
    setCopiedCode(false);
    setPreviewOrigin('table');
    setPreviewPromo(promo);
  };

  const handleOpenPreviewFromForm = () => {
    setCopiedCode(false);
    setPreviewOrigin('modal');
    const period = `${formData.startDate || '01.09.2026'} - ${formData.endDate || '30.09.2026'}`;
    setPreviewPromo({
      id: editingPromoId || 'draft-preview',
      name: formData.name.trim() || (isUa ? 'Нова акційна пропозиція' : 'New Promotional Offer'),
      code: (formData.code || 'EASYBUY15').toUpperCase(),
      period,
      value: formData.value || '-15%',
      category: formData.category || 'Всі категорії',
      status: 'Active',
      description:
        formData.description.trim() ||
        (isUa
          ? 'Спеціальна акційна пропозиція для покупців EasyBuy з вигідними умовами замовлення.'
          : 'Special promotional offer for EasyBuy shoppers with exclusive savings.'),
    });
  };

  const handleBackFromPreview = () => {
    if (previewOrigin === 'table' && previewPromo && previewPromo.id !== 'draft-preview') {
      handleOpenEdit(previewPromo);
    }
    setPreviewPromo(null);
  };

  const handleCopyPromoCode = (code) => {
    if (!code) return;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(true);
    showToast(isUa ? `Промокод ${code} скопійовано!` : `Promo code ${code} copied!`);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleDelete = (id) => {
    setPromotions((prev) => prev.filter((p) => p.id !== id));
    showToast(isUa ? 'Акцію успішно видалено!' : 'Promotion deleted!');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const period = `${formData.startDate || '01.01.26'} - ${formData.endDate || '31.12.26'}`;

    if (editingPromoId) {
      setPromotions((prev) =>
        prev.map((p) =>
          p.id === editingPromoId
            ? {
                ...p,
                name: formData.name,
                code: formData.code,
                period,
                value: formData.value,
                category: formData.category,
                description: formData.description,
              }
            : p
        )
      );
      showToast(isUa ? 'Акцію оновлено!' : 'Promotion updated!');
    } else {
      setPromotions((prev) => [
        {
          id: String(Date.now()),
          name: formData.name,
          code: formData.code || 'PROMO' + Math.floor(100 + Math.random() * 900),
          period,
          value: formData.value,
          category: formData.category,
          status: 'Active',
          description: formData.description,
        },
        ...prev,
      ]);
      showToast(isUa ? 'Нову акцію успішно створено!' : 'New promotion created!');
    }

    setIsModalOpen(false);
  };

  const filteredPromotions = promotions.filter((promo) => {
    const matchesStatus = filterStatus === 'All' || promo.status === filterStatus;
    const matchesSearch =
      promo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (promo.code && promo.code.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const previewDiscountPct = useMemo(
    () => parseDiscountPercent(previewPromo?.value),
    [previewPromo]
  );

  const participatingProducts = useMemo(() => {
    if (!previewPromo) return [];
    const cat = previewPromo.category;
    if (!cat || cat === 'Всі категорії' || cat === 'Аксесуари') {
      return participatingCatalog.slice(0, 4);
    }
    const matched = participatingCatalog.filter((item) => item.category === cat);
    if (matched.length >= 2) return matched;
    const others = participatingCatalog.filter((item) => item.category !== cat);
    return [...matched, ...others].slice(0, 4);
  }, [previewPromo]);

  return (
    <div className="flex flex-col gap-6 animate-fadeIn font-dm">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[80] bg-[#104c9a] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-fadeIn border border-white/20">
          <span className="text-lg">✓</span>
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* LIVE BUYER-FACING PROMOTION PREVIEW OVERLAY (Figma 2157:20535) */}
      {previewPromo && (
        <div
          className="fixed inset-0 z-[70] bg-[#f8fafc] overflow-y-auto font-dm animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-label={isUa ? 'Попередній перегляд акції' : 'Promotion Preview'}
        >
          {/* Sticky Top Preview Mode Banner */}
          <div className="sticky top-0 z-20 bg-[#104c9a] text-white shadow-md border-b border-blue-900/30">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[#ff7400] text-white">
                  {isUa ? 'Перегляд' : 'Preview'}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-white/95">
                  {isUa
                    ? 'Режим попереднього перегляду — так покупці бачитимуть вашу акцію та промокод'
                    : 'Preview mode — this is how buyers will see your promotion'}
                </p>
              </div>
              <div className="flex items-center gap-2.5 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={handleBackFromPreview}
                  className="px-4 py-2 rounded-xl bg-white text-[#104c9a] hover:bg-blue-50 text-xs font-extrabold transition-colors shadow-sm cursor-pointer"
                >
                  ← {isUa ? 'Повернутися до редагування' : 'Back to editing'}
                </button>
                {previewOrigin === 'table' && (
                  <button
                    type="button"
                    onClick={() => setPreviewPromo(null)}
                    className="px-3.5 py-2 rounded-xl border border-white/30 text-white hover:bg-white/10 text-xs font-bold transition-colors cursor-pointer"
                  >
                    {isUa ? 'Закрити' : 'Close'}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Buyer-Facing Promotional Content */}
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
            {/* Promotional Hero Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#104c9a] via-[#175cb8] to-[#ff7400] text-white p-6 sm:p-10 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex flex-col gap-3 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-[11px] font-extrabold uppercase tracking-wider">
                      {previewPromo.category}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-400/25 border border-white/30 text-[11px] font-extrabold">
                      {getStatusLabel(previewPromo.status)}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                    {previewPromo.name}
                  </h2>

                  <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                    {previewPromo.description ||
                      (isUa
                        ? 'Скористайтеся вигідною пропозицією та оформлюйте замовлення з додатковою економією.'
                        : 'Take advantage of this special offer and save on your order.')}
                  </p>

                  {/* Countdown / Validity Badge */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/15 border border-white/25 text-xs font-bold">
                      <span>⏱</span>
                      <span>
                        {previewPromo.status === 'Completed'
                          ? isUa ? 'Акцію завершено' : 'Campaign ended'
                          : previewPromo.status === 'Planned'
                          ? isUa ? 'Скоро стартує • Заплановано' : 'Starting soon • Scheduled'
                          : isUa ? 'До завершення: 06 дн. 14 год. 32 хв.' : 'Ends in: 06d 14h 32m'}
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black/20 text-xs font-bold">
                      <span>📅</span>
                      <span>
                        {isUa ? 'Діє:' : 'Valid:'} {previewPromo.period}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Discount Badge & Promo Code Copy Box */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-4 shrink-0">
                  <div className="bg-white text-[#104c9a] rounded-2xl px-6 py-4 shadow-md text-center">
                    <span className="block text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                      {isUa ? 'Ваша вигода' : 'Your Benefit'}
                    </span>
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#ff7400]">
                      {previewPromo.value}
                    </span>
                  </div>

                  {previewPromo.code && (
                    <div className="bg-white/95 text-gray-900 rounded-2xl p-3.5 shadow-md flex items-center gap-3 border border-white">
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          {isUa ? 'Промокод' : 'Promo code'}
                        </span>
                        <span className="font-mono font-extrabold text-sm sm:text-base text-[#104c9a] tracking-wider">
                          {previewPromo.code}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyPromoCode(previewPromo.code)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                          copiedCode
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#104c9a] hover:bg-blue-800 text-white'
                        }`}
                      >
                        {copiedCode
                          ? isUa ? '✓ Скопійовано' : '✓ Copied'
                          : isUa ? 'Скопіювати' : 'Copy code'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Participating Discounted Product Cards */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg sm:text-xl font-extrabold text-[#104c9a]">
                  {isUa ? 'Товари, що беруть участь в акції' : 'Participating Discounted Products'}
                </h3>
                <span className="text-xs font-bold text-gray-500">
                  {participatingProducts.length} {isUa ? 'товари у підбірці' : 'items in promo'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {participatingProducts.map((item) => {
                  const discountedPrice =
                    previewDiscountPct > 0
                      ? Math.max(1, Math.round(item.price * (1 - previewDiscountPct / 100)))
                      : item.price;
                  const showOldPrice = previewDiscountPct > 0 && discountedPrice < item.price;

                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
                    >
                      <div>
                        <div className="relative h-52 bg-gray-50 overflow-hidden">
                          <Image
                            src={item.image}
                            alt={isUa ? item.nameUa : item.nameEn}
                            fill
                            className="object-cover"
                          />
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#ff7400] text-white text-[11px] font-extrabold shadow-sm">
                            {previewPromo.value}
                          </span>
                          <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-white/90 text-[#104c9a] text-[10px] font-bold">
                            {item.category}
                          </span>
                        </div>

                        <div className="p-4 flex flex-col gap-2">
                          <div className="flex items-center gap-1 text-xs text-[#ff7400] font-bold">
                            <span>★★★★★</span>
                            <span className="text-gray-500 ml-1">{item.rating}</span>
                          </div>
                          <h4 className="font-bold text-sm text-gray-800 line-clamp-2 min-h-[40px]">
                            {isUa ? item.nameUa : item.nameEn}
                          </h4>
                          <div className="flex items-baseline gap-2 pt-1">
                            <span className="text-lg font-extrabold text-[#104c9a]">
                              {discountedPrice} ₴
                            </span>
                            {showOldPrice ? (
                              <span className="text-xs font-bold text-gray-400 line-through">
                                {item.price} ₴
                              </span>
                            ) : (
                              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                                {isUa ? 'Безкоштовна доставка' : 'Free shipping'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="px-4 pb-4">
                        <button
                          type="button"
                          onClick={() =>
                            showToast(
                              isUa
                                ? `Попередній перегляд: «${item.nameUa}» додано в кошик`
                                : `Preview: "${item.nameEn}" added to cart`
                            )
                          }
                          className="w-full py-2.5 rounded-xl bg-[#104c9a] hover:bg-blue-800 text-white text-xs font-extrabold transition-colors cursor-pointer"
                        >
                          {isUa ? 'В кошик' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Top Header Bar */}
      <div className="bg-white rounded-2xl border border-gray-100 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="w-[80px]" />
        <h1 className="text-xl font-extrabold text-[#104c9a] uppercase tracking-wider text-center">
          {t('sellerPromotions') || (isUa ? 'Акції та промокоди' : 'Promotions & Promo Codes')}
        </h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 border border-blue-200 hover:bg-blue-50 text-xs font-bold text-[#104c9a] rounded-xl transition-all duration-150 cursor-pointer"
        >
          {t('logOut') || (isUa ? 'Вийти' : 'Log out')}
        </button>
      </div>

      {/* Filter and Create buttons */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 px-1">
        <div className="flex items-center gap-2.5 flex-1">
          <input
            type="text"
            placeholder={isUa ? 'Пошук акції або промокоду...' : 'Search promotions...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-3.5 py-2 border border-gray-200 rounded-xl text-xs outline-none shadow-sm focus:border-[#104c9a] w-full max-w-[280px]"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white font-semibold text-gray-700 outline-none shadow-sm cursor-pointer"
          >
            <option value="All">{isUa ? 'Всі статуси' : 'All statuses'}</option>
            <option value="Active">{isUa ? 'Активні' : 'Active'}</option>
            <option value="Planned">{isUa ? 'Заплановані' : 'Planned'}</option>
            <option value="Completed">{isUa ? 'Завершені' : 'Completed'}</option>
          </select>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-5 py-2.5 bg-[#ff7400] hover:brightness-110 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <span>+</span>
          <span>{t('createPromotion') || (isUa ? 'Створити акцію' : 'Create Promotion')}</span>
        </button>
      </div>

      {/* Promotions Table */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="bg-[#104c9a] text-white">
              <th className="py-3.5 px-4 rounded-l-2xl font-bold">{isUa ? 'Назва акції / Промокод' : 'Promotion Name'}</th>
              <th className="py-3.5 px-4 font-bold">{isUa ? 'Період дії' : 'Period'}</th>
              <th className="py-3.5 px-4 font-bold">{isUa ? 'Знижка / Бонус' : 'Discount'}</th>
              <th className="py-3.5 px-4 font-bold">{isUa ? 'Категорія' : 'Category'}</th>
              <th className="py-3.5 px-4 font-bold">{isUa ? 'Статус' : 'Status'}</th>
              <th className="py-3.5 px-4 rounded-r-2xl font-bold text-right">{isUa ? 'Дії' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody>
            {filteredPromotions.map((promo) => (
              <tr key={promo.id} className="border-b border-gray-100 hover:bg-gray-50/60 transition-colors">
                <td className="py-4 px-4">
                  <div className="font-bold text-gray-900 text-xs">{promo.name}</div>
                  <div className="text-[11px] font-mono text-[#104c9a] font-bold mt-0.5">{promo.code}</div>
                </td>
                <td className="py-4 px-4 font-bold text-gray-600 text-xs">{promo.period}</td>
                <td className="py-4 px-4 font-extrabold text-[#ff7400] text-xs">{promo.value}</td>
                <td className="py-4 px-4 font-semibold text-gray-500 text-xs">{promo.category}</td>
                <td className="py-4 px-4 font-bold text-xs">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] ${
                      promo.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold'
                        : promo.status === 'Planned'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {getStatusLabel(promo.status)}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex items-center justify-end gap-2 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => handleOpenPreviewFromRow(promo)}
                      className="px-2.5 py-1 bg-blue-50 hover:bg-[#104c9a] text-[#104c9a] hover:text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isUa ? 'Попередній перегляд' : 'Preview'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(promo)}
                      className="px-2.5 py-1 bg-gray-100 hover:bg-[#104c9a] hover:text-white text-gray-700 rounded-lg transition-colors cursor-pointer"
                    >
                      {isUa ? 'Редагувати' : 'Edit'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(promo.id)}
                      className="px-2.5 py-1 bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 rounded-lg transition-colors cursor-pointer"
                    >
                      {isUa ? 'Видалити' : 'Delete'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredPromotions.length === 0 && (
          <div className="text-center py-10 text-gray-400 text-xs font-semibold">
            {isUa ? 'Акцій не знайдено за вашим запитом' : 'No promotions found'}
          </div>
        )}
      </div>

      {/* Create / Edit Promotion Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-scaleUp flex flex-col gap-4 text-xs">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <h3 className="font-bold font-dm text-[#104c9a] text-lg">
                {editingPromoId
                  ? isUa ? 'Редагувати акцію' : 'Edit Promotion'
                  : isUa ? 'Створити нову акцію' : 'Create Promotion'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-7 h-7 rounded-full bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500 flex items-center justify-center font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1 font-bold text-gray-700">
                {isUa ? 'Назва акції' : 'Promotion Name'} *
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder={isUa ? 'Наприклад: Знижка -15% на літню колекцію' : 'e.g. -15% Summer Collection Sale'}
                  className="px-3.5 py-2 border border-gray-200 rounded-xl outline-none font-medium text-sm focus:border-[#104c9a]"
                />
              </label>

              <label className="flex flex-col gap-1 font-bold text-gray-700">
                {isUa ? 'Промокод (якщо є)' : 'Promo Code'}
                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  placeholder="EASYBUY15"
                  className="px-3.5 py-2 border border-gray-200 rounded-xl outline-none font-mono text-sm uppercase focus:border-[#104c9a]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1 font-bold text-gray-700">
                {isUa ? 'Розмір знижки / Бонус' : 'Discount Value'} *
                <input
                  type="text"
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                  placeholder="-15% або 0 ₴"
                  className="px-3.5 py-2 border border-gray-200 rounded-xl outline-none font-medium text-sm focus:border-[#104c9a]"
                />
              </label>

              <label className="flex flex-col gap-1 font-bold text-gray-700">
                {isUa ? 'Категорія товарів' : 'Category'}
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="px-3.5 py-2 border border-gray-200 rounded-xl outline-none font-medium text-sm bg-white focus:border-[#104c9a]"
                >
                  <option value="Всі категорії">Всі категорії</option>
                  <option value="Взуття">Взуття</option>
                  <option value="Одяг">Одяг</option>
                  <option value="Верхній одяг">Верхній одяг</option>
                  <option value="Сукні">Сукні</option>
                  <option value="Аксесуари">Аксесуари</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1 font-bold text-gray-700">
                {isUa ? 'Дата початку' : 'Start Date'}
                <input
                  type="text"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  placeholder="01.09.2026"
                  className="px-3.5 py-2 border border-gray-200 rounded-xl outline-none font-medium text-sm focus:border-[#104c9a]"
                />
              </label>

              <label className="flex flex-col gap-1 font-bold text-gray-700">
                {isUa ? 'Дата завершення' : 'End Date'}
                <input
                  type="text"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  placeholder="30.09.2026"
                  className="px-3.5 py-2 border border-gray-200 rounded-xl outline-none font-medium text-sm focus:border-[#104c9a]"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1 font-bold text-gray-700">
              {isUa ? 'Опис акції' : 'Description'}
              <textarea
                rows={2}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder={isUa ? 'Короткий опис умов акції для покупців...' : 'Short description of promotion terms for buyers...'}
                className="px-3.5 py-2 border border-gray-200 rounded-xl outline-none font-medium text-sm focus:border-[#104c9a]"
              />
            </label>

            {/* Bottom Actions */}
            <div className="flex flex-wrap justify-between items-center gap-3 pt-3 border-t border-gray-100 mt-2">
              <button
                type="button"
                onClick={handleOpenPreviewFromForm}
                className="px-4 py-2.5 border-2 border-[#104c9a] bg-white hover:bg-blue-50 text-[#104c9a] rounded-xl text-xs font-extrabold transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>👁</span>
                <span>{isUa ? 'Попередній перегляд' : 'Preview'}</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100 cursor-pointer"
                >
                  {isUa ? 'Скасувати' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#104c9a] hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
                >
                  {isUa ? 'Зберегти акцію' : 'Save Promotion'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Promotions;
