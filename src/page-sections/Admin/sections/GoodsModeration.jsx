'use client';

import React, { useMemo, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Modal from '@/components/modal/Modal';

function makeProductThumb(bg, fg, label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" rx="14" fill="${bg}"/><circle cx="48" cy="40" r="18" fill="${fg}" fill-opacity="0.16"/><text x="48" y="45" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="${fg}">${label}</text><rect x="24" y="66" width="48" height="6" rx="3" fill="${fg}" fill-opacity="0.28"/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const initialRequests = [
  {
    id: '#REQ-1042',
    sku: 'ACME-SW-900',
    titleUa: 'Смарт-годинник EasyWatch Pro AMOLED',
    titleEn: 'EasyWatch Pro AMOLED Smartwatch',
    categoryUa: 'Електроніка',
    categoryEn: 'Electronics',
    seller: 'Acme Co.',
    manager: 'Олександр Коваленко',
    price: '3,499 ₴',
    stock: 24,
    submittedAt: '2024-09-02',
    status: 'PENDING',
    rejectionReason: '',
    image: makeProductThumb('#EBF3FF', '#104C9A', 'WATCH'),
    descriptionUa:
      'Водозахищений смарт-годинник із сенсорним AMOLED-екраном, NFC-оплатою та моніторингом серцевого ритму.',
    descriptionEn:
      'Water-resistant smartwatch featuring an AMOLED touch display, NFC payments, and continuous heart-rate tracking.',
    characteristics: [
      { keyUa: 'Бренд', keyEn: 'Brand', value: 'EasyTech' },
      { keyUa: 'Матеріал корпусу', keyEn: 'Case Material', value: 'Aluminum Alloy' },
      { keyUa: 'Колір', keyEn: 'Color', value: 'Midnight Black' },
      { keyUa: 'Діагональ екрана', keyEn: 'Display', value: '1.43" AMOLED' },
      { keyUa: 'Гарантія', keyEn: 'Warranty', value: '12 months' },
      { keyUa: 'Країна виробництва', keyEn: 'Origin', value: 'China' },
    ],
  },
  {
    id: '#REQ-1043',
    sku: 'UT-HD-210',
    titleUa: 'Худі оверсайз бавовняне Urban Heavy',
    titleEn: 'Urban Heavy Oversized Cotton Hoodie',
    categoryUa: 'Одяг',
    categoryEn: 'Apparel',
    seller: 'Urban Threads Studio',
    manager: 'Андрій Коваль',
    price: '1,899 ₴',
    stock: 40,
    submittedAt: '2024-09-01',
    status: 'PENDING',
    rejectionReason: '',
    image: makeProductThumb('#FFF4E6', '#D97706', 'HOODIE'),
    descriptionUa:
      'Щільне бавовняне худі преміум-якості (420 г/м²) вільного крою для повсякденного носіння.',
    descriptionEn:
      'Heavyweight 420gsm organic cotton oversized hoodie tailored for everyday comfort.',
    characteristics: [
      { keyUa: 'Бренд', keyEn: 'Brand', value: 'Urban Threads' },
      { keyUa: 'Склад тканини', keyEn: 'Material', value: '90% Cotton, 10% Polyester' },
      { keyUa: 'Колір', keyEn: 'Color', value: 'Graphite' },
      { keyUa: 'Розміри', keyEn: 'Sizes', value: 'S, M, L, XL' },
      { keyUa: 'Сезон', keyEn: 'Season', value: 'Autumn / Winter' },
      { keyUa: 'Країна виробництва', keyEn: 'Origin', value: 'Ukraine' },
    ],
  },
  {
    id: '#REQ-1044',
    sku: 'EC-CUP-018',
    titleUa: 'Керамічна чашка ручної роботи "Карпати"',
    titleEn: 'Handcrafted "Carpathians" Ceramic Mug',
    categoryUa: 'Дім та затишок',
    categoryEn: 'Home & Living',
    seller: 'EcoCraft Ceramics',
    manager: 'Дмитро Мельник',
    price: '450 ₴',
    stock: 15,
    submittedAt: '2024-08-31',
    status: 'PENDING',
    rejectionReason: '',
    image: makeProductThumb('#ECFDF5', '#047857', 'MUG'),
    descriptionUa:
      'Авторська керамічна чашка 350 мл, покрита безпечною харчовою глазур’ю. Підходить для посудомийної машини.',
    descriptionEn:
      'Artisan 350ml ceramic mug finished with food-safe matte glaze. Dishwasher safe.',
    characteristics: [
      { keyUa: 'Бренд', keyEn: 'Brand', value: 'EcoCraft' },
      { keyUa: 'Матеріал', keyEn: 'Material', value: 'Stoneware Clay' },
      { keyUa: 'Об’єм', keyEn: 'Capacity', value: '350 ml' },
      { keyUa: 'Колір', keyEn: 'Color', value: 'Forest Sage' },
      { keyUa: 'Висота', keyEn: 'Dimensions', value: '10.5 x 8.5 cm' },
      { keyUa: 'Країна виробництва', keyEn: 'Origin', value: 'Ukraine' },
    ],
  },
  {
    id: '#REQ-1045',
    sku: 'ES-RUN-440',
    titleUa: 'Кросівки бігові Air Light Pro',
    titleEn: 'Air Light Pro Running Shoes',
    categoryUa: 'Взуття',
    categoryEn: 'Footwear',
    seller: 'EasySport Gear',
    manager: 'Олександр Г.',
    price: '2,750 ₴',
    stock: 32,
    submittedAt: '2024-08-29',
    status: 'APPROVED',
    rejectionReason: '',
    image: makeProductThumb('#F0F9FF', '#0369A1', 'SHOES'),
    descriptionUa:
      'Легкі дихаючі кросівки для шосейного бігу з амортизуючою підошвою EVA.',
    descriptionEn:
      'Lightweight breathable road-running sneakers engineered with responsive EVA cushioning.',
    characteristics: [
      { keyUa: 'Бренд', keyEn: 'Brand', value: 'EasySport' },
      { keyUa: 'Матеріал верху', keyEn: 'Upper Material', value: 'Engineered Mesh' },
      { keyUa: 'Колір', keyEn: 'Color', value: 'Cobalt Blue' },
      { keyUa: 'Розміри', keyEn: 'Sizes', value: '39 - 45 EU' },
      { keyUa: 'Вага пари', keyEn: 'Weight', value: '480 g' },
      { keyUa: 'Гарантія', keyEn: 'Warranty', value: '6 months' },
    ],
  },
  {
    id: '#REQ-1046',
    sku: 'TZ-AUD-712',
    titleUa: 'Бездротові навушники ANC Studio',
    titleEn: 'ANC Studio Wireless Headphones',
    categoryUa: 'Електроніка',
    categoryEn: 'Electronics',
    seller: 'TechZone Ukraine',
    manager: 'Олена Мороз',
    price: '4,200 ₴',
    stock: 19,
    submittedAt: '2024-08-28',
    status: 'APPROVED',
    rejectionReason: '',
    image: makeProductThumb('#EEF2FF', '#4338CA', 'AUDIO'),
    descriptionUa:
      'Повнорозмірні навушники з активним шумозаглушенням та автономністю до 40 годин.',
    descriptionEn:
      'Over-ear wireless headphones with hybrid active noise cancellation and 40-hour battery life.',
    characteristics: [
      { keyUa: 'Бренд', keyEn: 'Brand', value: 'SoundCore Pro' },
      { keyUa: 'Інтерфейс', keyEn: 'Connectivity', value: 'Bluetooth 5.3 / USB-C' },
      { keyUa: 'Колір', keyEn: 'Color', value: 'Silver Frost' },
      { keyUa: 'Автономність', keyEn: 'Battery Life', value: '40 hours' },
      { keyUa: 'Гарантія', keyEn: 'Warranty', value: '12 months' },
      { keyUa: 'Країна виробництва', keyEn: 'Origin', value: 'Vietnam' },
    ],
  },
  {
    id: '#REQ-1047',
    sku: 'FB-GLS-009',
    titleUa: 'Сонцезахисні окуляри Retro Luxe Replica',
    titleEn: 'Retro Luxe Replica Sunglasses',
    categoryUa: 'Аксесуари',
    categoryEn: 'Accessories',
    seller: 'Fake Brands Store',
    manager: 'Ігор Сергієнко',
    price: '250 ₴',
    stock: 100,
    submittedAt: '2024-08-25',
    status: 'REJECTED',
    rejectionReason: 'Prohibited counterfeit branding and missing UV400 certification.',
    image: makeProductThumb('#FEF2F2', '#B91C1C', 'GLASS'),
    descriptionUa:
      'Сонцезахисні окуляри у вінтажній оправі без сертифіката походження.',
    descriptionEn:
      'Vintage-frame sunglasses lacking manufacturer origin certificate.',
    characteristics: [
      { keyUa: 'Бренд', keyEn: 'Brand', value: 'Unverified' },
      { keyUa: 'Матеріал оправи', keyEn: 'Frame Material', value: 'Plastic' },
      { keyUa: 'Колір', keyEn: 'Color', value: 'Tortoise' },
      { keyUa: 'Захист UV', keyEn: 'UV Rating', value: 'Unspecified' },
    ],
  },
];

const rejectReasonPresets = {
  ua: [
    'Невідповідність опису або характеристик товару категорії',
    'Фотографії низької якості або містять водяні знаки',
    'Підозра на контрафактну продукцію / порушення прав бренду',
    'Відсутні обов’язкові характеристики (матеріал, розмір, гарантія)',
  ],
  en: [
    'Product description or specifications do not match selected category',
    'Product images are low resolution or contain watermarks',
    'Suspected counterfeit branding or trademark violation',
    'Missing mandatory product characteristics (material, dimensions, warranty)',
  ],
};

export default function GoodsModeration() {
  const { locale } = useLanguage();
  const isUa = locale === 'ua';

  const [requests, setRequests] = useState(initialRequests);
  const [filter, setFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);

  const [inspectedId, setInspectedId] = useState(null);
  const [drawerRejectMode, setDrawerRejectMode] = useState(false);
  const [drawerRejectReason, setDrawerRejectReason] = useState('');

  const [bulkRejectModalOpen, setBulkRejectModalOpen] = useState(false);
  const [bulkRejectReason, setBulkRejectReason] = useState('');

  const [toast, setToast] = useState(null);

  const inspectedItem = useMemo(
    () => requests.find((r) => r.id === inspectedId) || null,
    [requests, inspectedId]
  );

  const triggerToast = (type, title, message) => {
    setToast({ type, title, message });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 4000);
  };

  const counts = useMemo(
    () => ({
      ALL: requests.length,
      PENDING: requests.filter((r) => r.status === 'PENDING').length,
      APPROVED: requests.filter((r) => r.status === 'APPROVED').length,
      REJECTED: requests.filter((r) => r.status === 'REJECTED').length,
    }),
    [requests]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return requests.filter((item) => {
      const matchFilter = filter === 'ALL' || item.status === filter;
      const matchSearch =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.titleUa.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.seller.toLowerCase().includes(q) ||
        item.manager.toLowerCase().includes(q) ||
        item.categoryUa.toLowerCase().includes(q) ||
        item.categoryEn.toLowerCase().includes(q);
      return matchFilter && matchSearch;
    });
  }, [requests, filter, searchQuery]);

  const allFilteredSelected =
    filtered.length > 0 && filtered.every((item) => selectedIds.includes(item.id));

  const toggleSelectAll = () => {
    if (allFilteredSelected) {
      const filteredSet = new Set(filtered.map((item) => item.id));
      setSelectedIds((prev) => prev.filter((id) => !filteredSet.has(id)));
    } else {
      const merged = new Set([...selectedIds, ...filtered.map((item) => item.id)]);
      setSelectedIds(Array.from(merged));
    }
  };

  const toggleSelectOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApproveOne = (item) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === item.id ? { ...r, status: 'APPROVED', rejectionReason: '' } : r
      )
    );
    setDrawerRejectMode(false);
    setDrawerRejectReason('');
    triggerToast(
      'success',
      isUa ? 'Картку товару схвалено' : 'Product Card Approved',
      isUa
        ? `${item.id} (${item.titleUa}) опубліковано в каталозі.`
        : `${item.id} (${item.titleEn}) has been approved for catalog.`
    );
  };

  const handleRejectOne = (item, reasonText) => {
    const finalReason =
      reasonText.trim() ||
      (isUa
        ? 'Картка товару потребує доопрацювання'
        : 'Product card requires corrections before publishing');

    setRequests((prev) =>
      prev.map((r) =>
        r.id === item.id ? { ...r, status: 'REJECTED', rejectionReason: finalReason } : r
      )
    );
    setDrawerRejectMode(false);
    setDrawerRejectReason('');
    triggerToast(
      'error',
      isUa ? 'Картку товару відхилено' : 'Product Card Rejected',
      `${item.id}: ${finalReason}`
    );
  };

  const handleBulkApprove = () => {
    if (selectedIds.length === 0) return;
    const count = selectedIds.length;
    const idSet = new Set(selectedIds);
    setRequests((prev) =>
      prev.map((r) =>
        idSet.has(r.id) ? { ...r, status: 'APPROVED', rejectionReason: '' } : r
      )
    );
    setSelectedIds([]);
    triggerToast(
      'success',
      isUa ? 'Масове схвалення виконано' : 'Bulk Approval Complete',
      isUa
        ? `Схвалено ${count} заявок на картки товарів.`
        : `Approved ${count} product card request(s).`
    );
  };

  const handleConfirmBulkReject = (e) => {
    e.preventDefault();
    if (selectedIds.length === 0) return;
    const count = selectedIds.length;
    const finalReason =
      bulkRejectReason.trim() ||
      (isUa ? 'Відхилено адміністратором під час пакетної перевірки' : 'Rejected during bulk review');
    const idSet = new Set(selectedIds);

    setRequests((prev) =>
      prev.map((r) =>
        idSet.has(r.id) ? { ...r, status: 'REJECTED', rejectionReason: finalReason } : r
      )
    );
    setSelectedIds([]);
    setBulkRejectModalOpen(false);
    setBulkRejectReason('');
    triggerToast(
      'error',
      isUa ? 'Заявки відхилено' : 'Requests Rejected',
      isUa
        ? `Відхилено ${count} карток товарів: ${finalReason}`
        : `Rejected ${count} request(s): ${finalReason}`
    );
  };

  const openInspector = (item) => {
    setInspectedId(item.id);
    setDrawerRejectMode(false);
    setDrawerRejectReason('');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'APPROVED':
        return {
          label: isUa ? 'Схвалено' : 'Approved',
          className: 'bg-[#ECFDF5] text-[#047857] border border-[#10B981]/30',
          dot: 'bg-[#00AE37]',
        };
      case 'PENDING':
        return {
          label: isUa ? 'Очікує' : 'Pending',
          className: 'bg-[#FFFBEB] text-[#B45309] border border-[#F59E0B]/30',
          dot: 'bg-[#F59E0B]',
        };
      case 'REJECTED':
      default:
        return {
          label: isUa ? 'Відхилено' : 'Rejected',
          className: 'bg-[#FEF2F2] text-[#B91C1C] border border-[#EF4444]/30',
          dot: 'bg-[#FF4E64]',
        };
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* Toast Notification (Figma 5379:30735 / 5379:30736) */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 right-6 z-[1100] ${
            toast.type === 'success' ? 'w-[342px]' : 'w-[340px]'
          } min-h-[88px] rounded-[12px] px-4 py-3.5 shadow-[0_12px_32px_rgba(7,23,57,0.16)] flex items-start gap-3 ${
            toast.type === 'success'
              ? 'bg-[#ECFDF5] border border-[#10B981]/30 border-l-4 border-l-[#00AE37]'
              : 'bg-[#FEF2F2] border border-[#EF4444]/30 border-l-4 border-l-[#FF4E64]'
          }`}
        >
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
              toast.type === 'success' ? 'bg-[#00AE37] text-white' : 'bg-[#FF4E64] text-white'
            }`}
          >
            {toast.type === 'success' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div
              className={`text-[13px] font-bold font-dm leading-tight ${
                toast.type === 'success' ? 'text-[#065F46]' : 'text-[#991B1B]'
              }`}
            >
              {toast.title}
            </div>
            <p
              className={`text-[12px] mt-1 leading-snug break-words ${
                toast.type === 'success' ? 'text-[#047857]' : 'text-[#B91C1C]'
              }`}
            >
              {toast.message}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Close notification"
            className="p-1 rounded-md text-gray-500 hover:text-gray-800 cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      )}

      {/* Header (Figma 5311:29989) */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold font-dm text-[#104c9a]">
            {isUa
              ? 'Запити на створення карток товарів від менеджера/власника'
              : 'Product Card Requests from Manager/Owner'}
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            {isUa
              ? 'Переглядайте та керуйте очікуючими заявками на публікацію карток товарів'
              : 'Review and manage pending product card requests'}
          </p>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'ALL', label: isUa ? `Всі (${counts.ALL})` : `All (${counts.ALL})` },
            { id: 'PENDING', label: isUa ? `Очікують (${counts.PENDING})` : `Pending (${counts.PENDING})` },
            { id: 'APPROVED', label: isUa ? `Схвалені (${counts.APPROVED})` : `Approved (${counts.APPROVED})` },
            { id: 'REJECTED', label: isUa ? `Відхилені (${counts.REJECTED})` : `Rejected (${counts.REJECTED})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#104c9a] text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Toolbar: Search + Bulk Selection Actions + Table */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="flex-1 flex items-center gap-3 bg-[#f8f9fb] px-4 py-2.5 rounded-xl border border-gray-200 focus-within:border-[#104c9a] transition-colors">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-gray-400 shrink-0"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isUa
                  ? 'Пошук за ID (#REQ-1042), назвою товару, продавцем або категорією...'
                  : 'Search by Product ID (#REQ-1042), title, seller/manager, or category...'
              }
              className="w-full bg-transparent text-xs outline-none text-gray-700 placeholder-gray-400 font-medium"
            />
          </div>

          {/* Bulk Selection Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {selectedIds.length > 0 && (
              <span className="text-xs font-bold text-[#104c9a] bg-[#f0f4fa] px-3 py-2 rounded-xl">
                {isUa ? `Обрано: ${selectedIds.length}` : `Selected: ${selectedIds.length}`}
              </span>
            )}
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={handleBulkApprove}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                selectedIds.length > 0
                  ? 'bg-[#00AE37] hover:bg-[#00942e] text-white cursor-pointer shadow-sm'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isUa ? 'Схвалити вибрані' : 'Approve Selected'}
            </button>
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => {
                setBulkRejectReason('');
                setBulkRejectModalOpen(true);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                selectedIds.length > 0
                  ? 'bg-[#FEF2F2] hover:bg-[#FF4E64] text-[#B91C1C] hover:text-white border border-[#EF4444]/30 cursor-pointer'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isUa ? 'Відхилити вибрані' : 'Reject Selected'}
            </button>
          </div>
        </div>

        {/* Product Card Requests Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 font-bold uppercase text-[10px]">
                <th className="py-3 px-3 w-10">
                  <input
                    type="checkbox"
                    aria-label={isUa ? 'Вибрати всі' : 'Select all'}
                    checked={allFilteredSelected}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 accent-[#104c9a] rounded cursor-pointer"
                  />
                </th>
                <th className="py-3 px-3">{isUa ? 'ID картки' : 'Product ID'}</th>
                <th className="py-3 px-3">{isUa ? 'Товар' : 'Product'}</th>
                <th className="py-3 px-3">{isUa ? 'Продавець / Менеджер' : 'Seller / Manager'}</th>
                <th className="py-3 px-3">{isUa ? 'Категорія' : 'Category'}</th>
                <th className="py-3 px-3">{isUa ? 'Ціна' : 'Price'}</th>
                <th className="py-3 px-3">{isUa ? 'Подано' : 'Submitted'}</th>
                <th className="py-3 px-3">{isUa ? 'Статус' : 'Status'}</th>
                <th className="py-3 px-3 text-right">{isUa ? 'Дії' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-xs text-gray-400 font-medium">
                    {isUa
                      ? 'Запитів на картки товарів не знайдено.'
                      : 'No product card requests match your current filters.'}
                  </td>
                </tr>
              ) : (
                filtered.map((item) => {
                  const statusMeta = getStatusBadge(item.status);
                  const isChecked = selectedIds.includes(item.id);
                  return (
                    <tr
                      key={item.id}
                      onClick={() => openInspector(item)}
                      className={`transition-colors cursor-pointer ${
                        isChecked ? 'bg-[#f0f6ff]' : 'hover:bg-[#f8f9fb]'
                      }`}
                    >
                      <td
                        className="py-3.5 px-3"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        <input
                          type="checkbox"
                          aria-label={`Select ${item.id}`}
                          checked={isChecked}
                          onChange={() => toggleSelectOne(item.id)}
                          className="w-4 h-4 accent-[#104c9a] rounded cursor-pointer"
                        />
                      </td>
                      <td className="py-3.5 px-3 font-mono font-bold text-[#104c9a] whitespace-nowrap">
                        {item.id}
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="flex items-center gap-3 min-w-[210px]">
                          <img
                            src={item.image}
                            alt={isUa ? item.titleUa : item.titleEn}
                            className="w-11 h-11 rounded-lg object-cover border border-gray-200 bg-gray-50 shrink-0"
                          />
                          <div>
                            <div className="font-bold text-gray-900 leading-snug">
                              {isUa ? item.titleUa : item.titleEn}
                            </div>
                            <div className="text-[11px] font-mono text-gray-400">
                              SKU: {item.sku}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="font-bold text-gray-800">{item.seller}</div>
                        <div className="text-[11px] text-gray-400">{item.manager}</div>
                      </td>
                      <td className="py-3.5 px-3 text-gray-700 whitespace-nowrap">
                        {isUa ? item.categoryUa : item.categoryEn}
                      </td>
                      <td className="py-3.5 px-3 font-bold text-gray-900 whitespace-nowrap">
                        {item.price}
                      </td>
                      <td className="py-3.5 px-3 text-gray-500 whitespace-nowrap">
                        {item.submittedAt}
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${statusMeta.className}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dot}`} />
                          {statusMeta.label}
                        </span>
                      </td>
                      <td
                        className="py-3.5 px-3 text-right whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openInspector(item)}
                            className="bg-[#f0f4fa] hover:bg-[#104c9a] text-[#104c9a] hover:text-white font-bold px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer"
                          >
                            {isUa ? 'Переглянути' : 'Inspect'}
                          </button>
                          {item.status !== 'APPROVED' && (
                            <button
                              type="button"
                              onClick={() => handleApproveOne(item)}
                              title={isUa ? 'Схвалити' : 'Approve'}
                              className="bg-[#ECFDF5] hover:bg-[#00AE37] text-[#047857] hover:text-white font-bold px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer"
                            >
                              ✓
                            </button>
                          )}
                          {item.status !== 'REJECTED' && (
                            <button
                              type="button"
                              onClick={() => {
                                openInspector(item);
                                setDrawerRejectMode(true);
                              }}
                              title={isUa ? 'Відхилити' : 'Reject'}
                              className="bg-[#FEF2F2] hover:bg-[#FF4E64] text-[#B91C1C] hover:text-white font-bold px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer"
                            >
                              ✕
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Card Request Inspector Modal / Drawer */}
      <Modal
        isOpen={!!inspectedItem}
        onClose={() => {
          setInspectedId(null);
          setDrawerRejectMode(false);
        }}
        maxWidth="max-w-[740px]"
      >
        {inspectedItem && (
          <div className="flex flex-col gap-5 text-xs">
            {/* Top summary */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4 pr-6">
              <div className="flex items-center gap-4">
                <img
                  src={inspectedItem.image}
                  alt={isUa ? inspectedItem.titleUa : inspectedItem.titleEn}
                  className="w-16 h-16 rounded-xl object-cover border border-gray-200 bg-gray-50 shrink-0"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-bold text-[#104c9a] bg-[#f0f4fa] px-2.5 py-0.5 rounded-md text-[11px]">
                      {inspectedItem.id}
                    </span>
                    <span className="font-mono text-gray-400 text-[11px]">
                      SKU: {inspectedItem.sku}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold font-dm text-[#071739] mt-1">
                    {isUa ? inspectedItem.titleUa : inspectedItem.titleEn}
                  </h2>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold self-start sm:self-center ${
                  getStatusBadge(inspectedItem.status).className
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    getStatusBadge(inspectedItem.status).dot
                  }`}
                />
                {getStatusBadge(inspectedItem.status).label}
              </span>
            </div>

            {/* Rejection notice if rejected */}
            {inspectedItem.rejectionReason && (
              <div className="bg-[#FEF2F2] border border-[#EF4444]/30 border-l-4 border-l-[#FF4E64] rounded-xl p-3.5 text-[#991B1B]">
                <div className="font-bold text-xs">
                  {isUa ? 'Причина відхилення' : 'Rejection Reason'}
                </div>
                <p className="mt-0.5 text-[#B91C1C]">{inspectedItem.rejectionReason}</p>
              </div>
            )}

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#f8f9fb] p-3 rounded-xl border border-gray-100">
                <span className="block text-[10px] uppercase font-bold text-gray-400">
                  {isUa ? 'Продавець' : 'Seller'}
                </span>
                <span className="block font-bold text-gray-800 mt-0.5">{inspectedItem.seller}</span>
              </div>
              <div className="bg-[#f8f9fb] p-3 rounded-xl border border-gray-100">
                <span className="block text-[10px] uppercase font-bold text-gray-400">
                  {isUa ? 'Менеджер' : 'Manager / Owner'}
                </span>
                <span className="block font-semibold text-gray-800 mt-0.5">
                  {inspectedItem.manager}
                </span>
              </div>
              <div className="bg-[#f8f9fb] p-3 rounded-xl border border-gray-100">
                <span className="block text-[10px] uppercase font-bold text-gray-400">
                  {isUa ? 'Категорія' : 'Category'}
                </span>
                <span className="block font-semibold text-gray-800 mt-0.5">
                  {isUa ? inspectedItem.categoryUa : inspectedItem.categoryEn}
                </span>
              </div>
              <div className="bg-[#f8f9fb] p-3 rounded-xl border border-gray-100">
                <span className="block text-[10px] uppercase font-bold text-gray-400">
                  {isUa ? 'Ціна / Залишок' : 'Price / Stock'}
                </span>
                <span className="block font-bold text-[#104c9a] mt-0.5">
                  {inspectedItem.price} ({inspectedItem.stock} {isUa ? 'шт.' : 'pcs'})
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-[#f8f9fb] p-4 rounded-xl border border-gray-100">
              <span className="block text-[10px] uppercase font-bold text-gray-400 mb-1">
                {isUa ? 'Опис товару' : 'Product Description'}
              </span>
              <p className="text-gray-700 leading-relaxed">
                {isUa ? inspectedItem.descriptionUa : inspectedItem.descriptionEn}
              </p>
            </div>

            {/* Characteristics Inspection Grid */}
            <div>
              <span className="block text-[10px] uppercase font-bold text-gray-400 mb-2">
                {isUa ? 'Характеристики товару' : 'Product Characteristics'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {inspectedItem.characteristics.map((char, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white border border-gray-200"
                  >
                    <span className="text-gray-500 font-medium">
                      {isUa ? char.keyUa : char.keyEn}
                    </span>
                    <span className="font-bold text-gray-800">{char.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reject Reason Form (toggled inside inspector) */}
            {drawerRejectMode && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleRejectOne(inspectedItem, drawerRejectReason);
                }}
                className="bg-[#FEF2F2]/70 border border-[#EF4444]/30 rounded-xl p-4 flex flex-col gap-3"
              >
                <div className="font-bold text-[#991B1B]">
                  {isUa ? 'Причина відхилення картки товару' : 'Rejection Reason'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(isUa ? rejectReasonPresets.ua : rejectReasonPresets.en).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDrawerRejectReason(preset)}
                      className={`text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer transition-colors ${
                        drawerRejectReason === preset
                          ? 'bg-white border-[#FF4E64] text-[#991B1B] font-semibold'
                          : 'bg-white/80 border-gray-200 text-gray-700 hover:bg-white'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
                <textarea
                  rows={3}
                  required
                  value={drawerRejectReason}
                  onChange={(e) => setDrawerRejectReason(e.target.value)}
                  placeholder={
                    isUa
                      ? 'Вкажіть, що потрібно виправити менеджеру/власнику...'
                      : 'Specify what the manager/owner needs to fix...'
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-800 outline-none focus:border-[#FF4E64]"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setDrawerRejectMode(false)}
                    className="px-3.5 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 font-bold cursor-pointer"
                  >
                    {isUa ? 'Скасувати' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#FF4E64] hover:bg-[#e13b50] text-white font-bold cursor-pointer"
                  >
                    {isUa ? 'Підтвердити відхилення' : 'Confirm Rejection'}
                  </button>
                </div>
              </form>
            )}

            {/* Footer Action Buttons */}
            {!drawerRejectMode && (
              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-gray-100">
                {inspectedItem.status !== 'REJECTED' && (
                  <button
                    type="button"
                    onClick={() => setDrawerRejectMode(true)}
                    className="px-4 py-2.5 rounded-xl bg-[#FEF2F2] hover:bg-[#FF4E64] text-[#B91C1C] hover:text-white border border-[#EF4444]/30 font-bold transition-colors cursor-pointer"
                  >
                    {isUa ? 'Відхилити з причиною' : 'Reject with Reason'}
                  </button>
                )}
                {inspectedItem.status !== 'APPROVED' && (
                  <button
                    type="button"
                    onClick={() => handleApproveOne(inspectedItem)}
                    className="px-5 py-2.5 rounded-xl bg-[#00AE37] hover:bg-[#00942e] text-white font-bold transition-colors cursor-pointer shadow-sm"
                  >
                    {isUa ? '✓ Схвалити картку' : '✓ Approve Request'}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Bulk Reject Modal */}
      <Modal
        isOpen={bulkRejectModalOpen}
        onClose={() => setBulkRejectModalOpen(false)}
        maxWidth="max-w-[500px]"
      >
        <form onSubmit={handleConfirmBulkReject} className="flex flex-col gap-4 text-xs">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF4E64]">
              {isUa ? 'Масове відхилення' : 'Bulk Rejection'}
            </span>
            <h3 className="text-lg font-bold font-dm text-[#071739] mt-1">
              {isUa
                ? `Відхилити вибрані заявки (${selectedIds.length})`
                : `Reject Selected Requests (${selectedIds.length})`}
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(isUa ? rejectReasonPresets.ua : rejectReasonPresets.en).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setBulkRejectReason(preset)}
                className={`text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer ${
                  bulkRejectReason === preset
                    ? 'bg-[#FEF2F2] border-[#FF4E64] text-[#991B1B] font-semibold'
                    : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            required
            value={bulkRejectReason}
            onChange={(e) => setBulkRejectReason(e.target.value)}
            placeholder={
              isUa
                ? 'Вкажіть спільну причину відхилення для вибраних карток...'
                : 'Provide a rejection reason for the selected product cards...'
            }
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-[#FF4E64] focus:bg-white"
          />

          <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setBulkRejectModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 font-bold cursor-pointer"
            >
              {isUa ? 'Скасувати' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#FF4E64] hover:bg-[#e13b50] text-white font-bold cursor-pointer"
            >
              {isUa ? 'Відхилити вибрані' : 'Confirm Bulk Reject'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
