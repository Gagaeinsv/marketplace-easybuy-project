'use client';

import React, { useMemo, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch } from '@/store/hooks';
import { logOut } from '@/store/auth/operations';
import Image from 'next/image';
import { ANALYTICS_EVENTS, trackEvent } from '@/lib/analytics';

const initialProducts = [
  {
    id: '1',
    name: 'Nike Air Max Plus Triple Black',
    code: '34432',
    category: 'Взуття',
    price: 3290,
    oldPrice: 4400,
    stock: 10,
    options: '5 опцій',
    status: 'Available to order',
    rating: 4.9,
    reviewsCount: 28,
    createdAt: 1730000001000,
    mainImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&auto=format&fit=crop&q=80',
    ],
    colors: ['#000000', '#104c9a'],
    sizes: ['40', '41', '42', '43', '44'],
    season: 'Всесезонний',
    material: 'Текстиль / Полімерна підошва',
    description: 'Культові кросівки з амортизацією Tuned Air для щоденного комфорту та активного руху.',
  },
  {
    id: '2',
    name: 'Nike Dunk Low Retro White Black',
    code: '8701',
    category: 'Взуття',
    price: 3800,
    oldPrice: 4800,
    stock: 0,
    options: '-',
    status: 'Out of stock',
    rating: 4.8,
    reviewsCount: 19,
    createdAt: 1730000002000,
    mainImage: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
    ],
    colors: ['#000000', '#ffffff'],
    sizes: ['38', '39', '40', '41', '42'],
    season: 'Весна / Осінь',
    material: 'Натуральна шкіра',
    description: 'Класичний силует Dunk Low у контрастному чорно-білому виконанні.',
  },
  {
    id: '3',
    name: 'Jordan Light Grey Sneaker Classic',
    code: '664',
    category: 'Взуття',
    price: 4400,
    oldPrice: 5400,
    stock: 8,
    options: '3 опції',
    status: 'Available to order',
    rating: 4.9,
    reviewsCount: 34,
    createdAt: 1730000003000,
    mainImage: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
    ],
    colors: ['#ffffff', '#757c6a'],
    sizes: ['41', '42', '43', '44'],
    season: 'Демісезон',
    material: 'Замша / Шкіра',
    description: 'Зручні кросівки в стилі ретро з підтримкою гомілкостопа та м’якою устілкою.',
  },
  {
    id: '4',
    name: 'Тепла зимова парка з хутряним капюшоном',
    code: '8900',
    category: 'Верхній одяг',
    price: 5800,
    oldPrice: 7400,
    stock: 12,
    options: '4 опції',
    status: 'Available to order',
    rating: 4.8,
    reviewsCount: 16,
    createdAt: 1730000004000,
    mainImage: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80',
    ],
    colors: ['#000000', '#757c6a', '#104c9a'],
    sizes: ['S', 'M', 'L', 'XL'],
    season: 'Зима',
    material: 'Водовідштовхувальний поліестер / Утеплювач Thinsulate',
    description: 'Надійна зимова парка з вітрозахисною мембраною та теплим капюшоном.',
  },
  {
    id: '5',
    name: 'Сукня міді з натурального шовку',
    code: '04984',
    category: 'Сукні',
    price: 3100,
    oldPrice: 3900,
    stock: 3,
    options: '2 опції',
    status: 'Available to order',
    rating: 5.0,
    reviewsCount: 22,
    createdAt: 1730000005000,
    mainImage: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&auto=format&fit=crop&q=80',
    ],
    colors: ['#a6174a', '#000000'],
    sizes: ['XS', 'S', 'M', 'L'],
    season: 'Весна / Літо',
    material: '100% натуральний шовк',
    description: 'Елегантна сукня міді з м’яким силуетом, що підкреслює талію та дарує легкість.',
  },
];

const availableColors = [
  { hex: '#000000', name: 'Чорний', nameEn: 'Black' },
  { hex: '#ffffff', name: 'Білий', nameEn: 'White' },
  { hex: '#757c6a', name: 'Хакі', nameEn: 'Khaki' },
  { hex: '#a6174a', name: 'Бордо', nameEn: 'Burgundy' },
  { hex: '#104c9a', name: 'Синій', nameEn: 'Blue' },
  { hex: '#ff7400', name: 'Оранжевий', nameEn: 'Orange' },
];

const availableSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '39', '40', '41', '42', '43', '44', '45'];

const categoryOptions = [
  { value: 'All', labelUa: 'Всі категорії', labelEn: 'All categories' },
  { value: 'Взуття', labelUa: 'Взуття', labelEn: 'Shoes' },
  { value: 'Верхній одяг', labelUa: 'Верхній одяг', labelEn: 'Outerwear' },
  { value: 'Сукні', labelUa: 'Сукні', labelEn: 'Dresses' },
  { value: 'Одяг', labelUa: 'Одяг', labelEn: 'Clothing' },
  { value: 'Штани', labelUa: 'Штани', labelEn: 'Pants' },
  { value: 'Аксесуари', labelUa: 'Аксесуари', labelEn: 'Accessories' },
];

const defaultFilterState = {
  category: 'All',
  priceFrom: '',
  priceTo: '',
  stockStatuses: [], // 'in_stock' | 'low_stock' | 'out_of_stock'
  sortBy: 'newest', // 'newest' | 'price_asc' | 'price_desc'
};

const getProductStockBucket = (product) => {
  const stockNum = Number(product.stock) || 0;
  if (product.status === 'Out of stock' || stockNum <= 0) return 'out_of_stock';
  if (stockNum <= 5) return 'low_stock';
  return 'in_stock';
};

const Products = () => {
  const { t, locale } = useLanguage();
  const isUa = locale === 'ua';
  const dispatch = useAppDispatch();

  const [products, setProducts] = useState(initialProducts);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [visibility, setVisibility] = useState('Published');
  const [searchFilter, setSearchFilter] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  // Filter Drawer State (Figma 2891:21192 & 2922:21628)
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState(defaultFilterState);
  const [draftFilters, setDraftFilters] = useState(defaultFilterState);

  // Customer-Facing Product Preview State (Figma 2157:20535)
  const [previewProduct, setPreviewProduct] = useState(null);
  const [previewOrigin, setPreviewOrigin] = useState('list'); // 'list' | 'edit'
  const [previewActiveImageIdx, setPreviewActiveImageIdx] = useState(0);
  const [previewSelectedColor, setPreviewSelectedColor] = useState('#000000');
  const [previewSelectedSize, setPreviewSelectedSize] = useState('M');
  const [previewActiveTab, setPreviewActiveTab] = useState('description');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const getStatusLabel = (status) => {
    if (status === 'Available to order') return t('availableToOrder') || (isUa ? 'Доступно до замовлення' : 'Available to order');
    if (status === 'Review') return t('review') || (isUa ? 'На модерації' : 'In review');
    if (status === 'Out of stock') return t('outOfStock') || (isUa ? 'Немає в наявності' : 'Out of stock');
    return status;
  };

  const handleLogout = () => {
    dispatch(logOut());
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(displayedProducts.map((p) => p.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDeleteSelected = () => {
    setProducts((prev) => prev.filter((p) => !selectedIds.includes(p.id)));
    setSelectedIds([]);
    showToast(isUa ? 'Обрані товари видалено' : 'Selected products deleted');
  };

  const normalizeProductForEdit = (product) => ({
    ...product,
    oldPrice: product.oldPrice ?? '',
    colors: product.colors || ['#000000'],
    sizes: product.sizes || ['S', 'M'],
    season: product.season || (isUa ? 'Демісезон' : 'Demi-season'),
    material: product.material || (isUa ? '100% бавовна' : '100% cotton'),
    description:
      product.description ||
      (isUa
        ? 'Якісний оригінальний товар від перевіреного постачальника.'
        : 'High-quality original product from a verified supplier.'),
    gallery:
      product.gallery && product.gallery.length > 0
        ? product.gallery
        : [product.mainImage].filter(Boolean),
  });

  const handleEdit = (product) => {
    setCurrentProduct(normalizeProductForEdit(product));
    setIsEditing(true);
    setPreviewProduct(null);
  };

  const handleAddNew = () => {
    setCurrentProduct({
      id: String(Date.now()),
      name: '',
      code: String(Math.floor(10000 + Math.random() * 90000)),
      category: 'Одяг',
      price: '',
      oldPrice: '',
      stock: 10,
      options: '1 опція',
      status: 'Available to order',
      rating: 5.0,
      reviewsCount: 0,
      createdAt: Date.now(),
      mainImage: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80',
      ],
      colors: ['#000000', '#ffffff'],
      sizes: ['S', 'M', 'L'],
      season: isUa ? 'Всесезонний' : 'All-season',
      material: isUa ? 'Бавовна / Еластан' : 'Cotton / Elastane',
      description: '',
    });
    setIsEditing(true);
    setPreviewProduct(null);
  };

  const handleOpenPreview = (product, origin) => {
    const normalized = normalizeProductForEdit(product);
    setPreviewProduct(normalized);
    setPreviewOrigin(origin);
    setPreviewActiveImageIdx(0);
    setPreviewSelectedColor((normalized.colors && normalized.colors[0]) || '#000000');
    setPreviewSelectedSize((normalized.sizes && normalized.sizes[0]) || 'M');
    setPreviewActiveTab('description');
  };

  const handleBackToEditing = () => {
    if (previewOrigin === 'list' && previewProduct) {
      setCurrentProduct(normalizeProductForEdit(previewProduct));
      setIsEditing(true);
    }
    setPreviewProduct(null);
  };

  const handleClosePreview = () => {
    setPreviewProduct(null);
  };

  const handleToggleColor = (hex) => {
    if (!currentProduct) return;
    const colors = currentProduct.colors || [];
    if (colors.includes(hex)) {
      setCurrentProduct({ ...currentProduct, colors: colors.filter((c) => c !== hex) });
    } else {
      setCurrentProduct({ ...currentProduct, colors: [...colors, hex] });
    }
  };

  const handleToggleSize = (size) => {
    if (!currentProduct) return;
    const sizes = currentProduct.sizes || [];
    if (sizes.includes(size)) {
      setCurrentProduct({ ...currentProduct, sizes: sizes.filter((s) => s !== size) });
    } else {
      setCurrentProduct({ ...currentProduct, sizes: [...sizes, size] });
    }
  };

  const handleImageFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && currentProduct) {
      const url = URL.createObjectURL(file);
      const existingGallery = currentProduct.gallery || [];
      setCurrentProduct({
        ...currentProduct,
        mainImage: url,
        gallery: [url, ...existingGallery.filter((img) => img !== url)],
      });
      showToast(isUa ? 'Фото успішно завантажено!' : 'Image uploaded!');
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!currentProduct.name.trim()) return;

    const prepared = {
      ...currentProduct,
      price: Number(currentProduct.price) || 0,
      oldPrice: currentProduct.oldPrice ? Number(currentProduct.oldPrice) : '',
      stock: Number(currentProduct.stock) || 0,
      createdAt: currentProduct.createdAt || Date.now(),
    };

    const isNewProduct = !products.some((p) => p.id === prepared.id);
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === prepared.id);
      if (exists) {
        return prev.map((p) => (p.id === prepared.id ? prepared : p));
      }
      return [prepared, ...prev];
    });
    if (isNewProduct) {
      trackEvent(ANALYTICS_EVENTS.PRODUCT_PUBLISHED, {
        store_id: 'seller_dashboard',
        product_id: String(prepared.id),
        category_id: prepared.category || 'unknown',
        photos_count: Array.isArray(prepared.gallery) ? prepared.gallery.length : prepared.mainImage ? 1 : 0,
        price: prepared.price,
      });
    }
    setIsEditing(false);
    setCurrentProduct(null);
    showToast(isUa ? 'Товар успішно збережено!' : 'Product saved successfully!');
  };

  // Filter Drawer Actions
  const openFilterDrawer = () => {
    setDraftFilters(appliedFilters);
    setIsFilterDrawerOpen(true);
  };

  const handleToggleDraftStock = (bucket) => {
    setDraftFilters((prev) => {
      const exists = prev.stockStatuses.includes(bucket);
      return {
        ...prev,
        stockStatuses: exists
          ? prev.stockStatuses.filter((s) => s !== bucket)
          : [...prev.stockStatuses, bucket],
      };
    });
  };

  const handleApplyFilters = () => {
    setAppliedFilters(draftFilters);
    setIsFilterDrawerOpen(false);
    showToast(isUa ? 'Фільтри застосовано' : 'Filters applied');
  };

  const handleResetFilters = () => {
    setDraftFilters(defaultFilterState);
    setAppliedFilters(defaultFilterState);
    setSearchFilter('');
    setIsFilterDrawerOpen(false);
    showToast(isUa ? 'Фільтри скинуто' : 'Filters reset');
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (appliedFilters.category !== 'All') count += 1;
    if (appliedFilters.priceFrom !== '' || appliedFilters.priceTo !== '') count += 1;
    if (appliedFilters.stockStatuses.length > 0) count += appliedFilters.stockStatuses.length;
    if (appliedFilters.sortBy !== 'newest') count += 1;
    return count;
  }, [appliedFilters]);

  // Filtered & Sorted Products
  const displayedProducts = useMemo(() => {
    const filtered = products.filter((p) => {
      const query = searchFilter.trim().toLowerCase();
      const matchesSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        String(p.code).toLowerCase().includes(query);

      const matchesCategory =
        appliedFilters.category === 'All' || p.category === appliedFilters.category;

      const numericPrice = Number(p.price) || 0;
      const minPrice = appliedFilters.priceFrom !== '' ? Number(appliedFilters.priceFrom) : null;
      const maxPrice = appliedFilters.priceTo !== '' ? Number(appliedFilters.priceTo) : null;
      const matchesPrice =
        (minPrice === null || numericPrice >= minPrice) &&
        (maxPrice === null || numericPrice <= maxPrice);

      const bucket = getProductStockBucket(p);
      const matchesStock =
        appliedFilters.stockStatuses.length === 0 ||
        appliedFilters.stockStatuses.includes(bucket);

      return matchesSearch && matchesCategory && matchesPrice && matchesStock;
    });

    const sorted = [...filtered];
    if (appliedFilters.sortBy === 'price_asc') {
      sorted.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    } else if (appliedFilters.sortBy === 'price_desc') {
      sorted.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
    } else {
      sorted.sort((a, b) => (b.createdAt || Number(b.id) || 0) - (a.createdAt || Number(a.id) || 0));
    }
    return sorted;
  }, [products, searchFilter, appliedFilters]);

  // Preview derived gallery & pricing
  const previewGallery = useMemo(() => {
    if (!previewProduct) return [];
    const list = [
      previewProduct.mainImage,
      ...(previewProduct.gallery || []),
    ].filter(Boolean);
    const unique = Array.from(new Set(list));
    if (unique.length === 0) {
      return ['https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&auto=format&fit=crop&q=80'];
    }
    return unique;
  }, [previewProduct]);

  const previewPriceNum = Number(previewProduct?.price) || 0;
  const previewOldPriceNum = Number(previewProduct?.oldPrice) || 0;
  const hasPreviewDiscount = previewOldPriceNum > previewPriceNum && previewPriceNum > 0;
  const previewDiscountPct = hasPreviewDiscount
    ? Math.round(((previewOldPriceNum - previewPriceNum) / previewOldPriceNum) * 100)
    : 0;

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[70] bg-[#104c9a] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-fadeIn border border-white/20">
          <span className="text-lg">✓</span>
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* CUSTOMER-FACING PRODUCT PREVIEW MODAL / FULL-WIDTH MODE (Figma 2157:20535) */}
      {previewProduct && (
        <div
          className="fixed inset-0 z-[60] bg-[#f8fafc] overflow-y-auto font-dm animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-label={isUa ? 'Попередній перегляд товару' : 'Product Preview'}
        >
          {/* Sticky Top Preview Banner */}
          <div className="sticky top-0 z-20 bg-[#104c9a] text-white shadow-md border-b border-blue-900/30">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[#ff7400] text-white">
                  {isUa ? 'Перегляд' : 'Preview'}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-white/95">
                  {isUa
                    ? 'Режим попереднього перегляду — так покупці бачитимуть ваш товар'
                    : 'Preview mode — this is how buyers will see your product'}
                </p>
              </div>
              <div className="flex items-center gap-2.5 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={handleBackToEditing}
                  className="px-4 py-2 rounded-xl bg-white text-[#104c9a] hover:bg-blue-50 text-xs font-extrabold transition-colors shadow-sm cursor-pointer"
                >
                  ← {isUa ? 'Повернутися до редагування' : 'Back to editing'}
                </button>
                {previewOrigin === 'list' && (
                  <button
                    type="button"
                    onClick={handleClosePreview}
                    className="px-3.5 py-2 rounded-xl border border-white/30 text-white hover:bg-white/10 text-xs font-bold transition-colors cursor-pointer"
                  >
                    {isUa ? 'Закрити' : 'Close'}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Buyer Product Page Content */}
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
            {/* Breadcrumb preview */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#104c9a] font-semibold mb-6">
              <span className="opacity-75">{isUa ? 'Головна' : 'Home'}</span>
              <span>/</span>
              <span className="opacity-75">{isUa ? 'Каталог' : 'Catalogue'}</span>
              <span>/</span>
              <span className="opacity-75">{previewProduct.category || (isUa ? 'Категорія' : 'Category')}</span>
              <span>/</span>
              <span className="font-bold">{previewProduct.name || (isUa ? 'Назва товару' : 'Untitled Product')}</span>
            </div>

            {/* Main 2-column Product Showcase */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-8 flex flex-col lg:flex-row gap-8 lg:gap-12 mb-10">
              {/* Left: Gallery Thumbnails + Main Image */}
              <div className="w-full lg:w-[46%] flex flex-col-reverse sm:flex-row gap-4">
                {/* Thumbnails */}
                <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0">
                  {previewGallery.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setPreviewActiveImageIdx(idx)}
                      className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all cursor-pointer ${
                        previewActiveImageIdx === idx
                          ? 'border-[#104c9a] ring-2 ring-[#104c9a]/20'
                          : 'border-gray-200 hover:border-gray-400 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <Image src={imgUrl} alt={`Thumbnail ${idx + 1}`} fill className="object-cover" />
                    </button>
                  ))}
                </div>

                {/* Main Image */}
                <div className="relative flex-1 min-h-[300px] sm:min-h-[420px] rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
                  <Image
                    src={previewGallery[previewActiveImageIdx] || previewGallery[0]}
                    alt={previewProduct.name || 'Product'}
                    fill
                    className="object-cover"
                  />
                  {hasPreviewDiscount && (
                    <span className="absolute top-4 left-4 bg-[#ff7400] text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-md">
                      -{previewDiscountPct}%
                    </span>
                  )}
                  <span
                    className={`absolute top-4 right-4 text-[11px] font-bold px-3 py-1 rounded-full shadow-sm ${
                      getProductStockBucket(previewProduct) === 'out_of_stock'
                        ? 'bg-red-100 text-red-700'
                        : getProductStockBucket(previewProduct) === 'low_stock'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {getStatusLabel(previewProduct.status)}
                  </span>
                </div>
              </div>

              {/* Right: Product Details & Buyer Actions */}
              <div className="w-full lg:w-[54%] flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-[#104c9a] font-semibold">
                    <span>{isUa ? 'Продавець:' : 'Seller:'}</span>
                    <span className="font-bold underline">YourFashion Boutique</span>
                    <span className="text-[11px] bg-green-50 text-green-700 font-bold px-2 py-0.5 rounded-full border border-green-200">
                      ✓ {isUa ? 'Перевірений' : 'Verified'}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-gray-500 font-semibold">
                    {isUa ? 'Артикул:' : 'Article:'} <strong className="text-gray-800">{previewProduct.code || '—'}</strong>
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#104c9a] leading-tight mb-3">
                  {previewProduct.name || (isUa ? 'Назва вашого товару' : 'Your Product Title')}
                </h2>

                {/* Rating Stars */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-0.5 text-[#ff7400] text-lg" aria-label="Rating">
                    {'★★★★★'}
                  </div>
                  <span className="text-sm font-bold text-[#104c9a]">
                    {previewProduct.rating || 4.8}
                  </span>
                  <span className="text-xs text-gray-500 font-semibold">
                    ({previewProduct.reviewsCount ?? 14} {isUa ? 'відгуків' : 'reviews'})
                  </span>
                </div>

                {/* Price & Old Price */}
                <div className="flex items-baseline gap-3 mb-5 pb-4 border-b border-gray-100">
                  <span className="text-3xl font-extrabold text-[#104c9a]">
                    {previewPriceNum} ₴
                  </span>
                  {hasPreviewDiscount && (
                    <span className="text-lg font-bold text-gray-400 line-through">
                      {previewOldPriceNum} ₴
                    </span>
                  )}
                  {hasPreviewDiscount && (
                    <span className="text-xs font-bold text-[#ff7400] bg-orange-50 px-2.5 py-1 rounded-lg">
                      {isUa ? `Економія ${previewOldPriceNum - previewPriceNum} ₴` : `Save ${previewOldPriceNum - previewPriceNum} ₴`}
                    </span>
                  )}
                </div>

                {/* Color Swatches */}
                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="text-xs font-bold text-[#104c9a] uppercase tracking-wider">
                      {isUa ? 'Колір:' : 'Color:'}
                    </span>
                    <span className="text-xs font-semibold text-gray-600">
                      {(() => {
                        const found = availableColors.find((c) => c.hex === previewSelectedColor);
                        return found ? (isUa ? found.name : found.nameEn) : previewSelectedColor;
                      })()}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {(previewProduct.colors && previewProduct.colors.length > 0
                      ? previewProduct.colors
                      : ['#000000']
                    ).map((hex) => {
                      const colorMeta = availableColors.find((c) => c.hex === hex);
                      const isActive = previewSelectedColor === hex;
                      return (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => setPreviewSelectedColor(hex)}
                          style={{ backgroundColor: hex }}
                          title={colorMeta ? (isUa ? colorMeta.name : colorMeta.nameEn) : hex}
                          className={`w-9 h-9 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                            isActive
                              ? 'ring-2 ring-[#104c9a] ring-offset-2 scale-105 border-transparent shadow-sm'
                              : 'border-gray-300 hover:scale-105'
                          }`}
                        >
                          {isActive && (
                            <span className={hex === '#ffffff' ? 'text-black text-xs font-bold' : 'text-white text-xs font-bold'}>
                              ✓
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size Selector Pills */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-bold text-[#104c9a] uppercase tracking-wider">
                      {isUa ? 'Розмір:' : 'Size:'}
                    </span>
                    <span className="text-xs font-semibold text-gray-500">
                      {isUa ? `В наявності: ${previewProduct.stock ?? 0} шт` : `In stock: ${previewProduct.stock ?? 0} pcs`}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(previewProduct.sizes && previewProduct.sizes.length > 0
                      ? previewProduct.sizes
                      : ['S', 'M', 'L']
                    ).map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setPreviewSelectedSize(size)}
                        className={`min-w-[46px] px-3.5 py-2 rounded-xl border-2 text-xs font-extrabold transition-all cursor-pointer ${
                          previewSelectedSize === size
                            ? 'border-[#104c9a] bg-blue-50 text-[#104c9a] shadow-sm'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-[#104c9a]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add to Cart / Buy Now Preview Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-auto pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        isUa
                          ? `Попередній перегляд: «Купити зараз» (${previewSelectedSize})`
                          : `Preview: "Buy Now" clicked (${previewSelectedSize})`
                      )
                    }
                    className="flex-1 bg-[#ff7400] hover:brightness-110 text-white font-bold rounded-xl py-3.5 px-6 shadow-md transition-all text-sm cursor-pointer"
                  >
                    {isUa ? 'Купити зараз' : 'Buy Now'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        isUa
                          ? `Попередній перегляд: «Додати в кошик» (${previewSelectedSize})`
                          : `Preview: "Add to Cart" clicked (${previewSelectedSize})`
                      )
                    }
                    className="flex-1 bg-white text-[#104c9a] border-2 border-[#104c9a] hover:bg-blue-50 font-bold rounded-xl py-3.5 px-6 transition-all text-sm shadow-sm cursor-pointer"
                  >
                    {isUa ? 'В кошик' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>

            {/* Tabs: Description, Characteristics, Payment, Shipping */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-8">
              <div className="flex gap-2 border-b border-gray-200 pb-3 mb-6 overflow-x-auto custom-scrollbar">
                {[
                  { id: 'description', label: isUa ? 'Опис' : 'Description' },
                  { id: 'characteristics', label: isUa ? 'Характеристики' : 'Characteristics' },
                  { id: 'payment', label: isUa ? 'Оплата' : 'Payment' },
                  { id: 'shipping', label: isUa ? 'Доставка' : 'Shipping' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPreviewActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                      previewActiveTab === tab.id
                        ? 'bg-[#104c9a] text-white shadow-sm'
                        : 'text-gray-600 hover:text-[#104c9a] hover:bg-blue-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="text-sm text-gray-700 leading-relaxed min-h-[160px]">
                {previewActiveTab === 'description' && (
                  <div className="space-y-3 animate-fadeIn">
                    <h3 className="font-bold text-[#104c9a] text-base">
                      {isUa ? 'Опис товару' : 'Product Description'}
                    </h3>
                    <p>
                      {previewProduct.description ||
                        (isUa
                          ? 'Опис товару ще не додано. Додайте детальну інформацію про модель, посадку та переваги.'
                          : 'No description provided yet. Add details about the model, fit, and key benefits.')}
                    </p>
                  </div>
                )}

                {previewActiveTab === 'characteristics' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs animate-fadeIn">
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="text-gray-500 font-semibold">{isUa ? 'Артикул:' : 'Article Code:'}</span>
                      <span className="font-bold text-gray-900 font-mono">{previewProduct.code}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="text-gray-500 font-semibold">{isUa ? 'Категорія:' : 'Category:'}</span>
                      <span className="font-bold text-gray-900">{previewProduct.category}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="text-gray-500 font-semibold">{isUa ? 'Сезон:' : 'Season:'}</span>
                      <span className="font-bold text-gray-900">{previewProduct.season || '—'}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="text-gray-500 font-semibold">{isUa ? 'Матеріал:' : 'Material:'}</span>
                      <span className="font-bold text-gray-900">{previewProduct.material || '—'}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="text-gray-500 font-semibold">{isUa ? 'Доступні розміри:' : 'Available Sizes:'}</span>
                      <span className="font-bold text-gray-900">{(previewProduct.sizes || []).join(', ') || '—'}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                      <span className="text-gray-500 font-semibold">{isUa ? 'Залишок на складі:' : 'Stock:'}</span>
                      <span className="font-bold text-gray-900">{previewProduct.stock ?? 0} шт</span>
                    </div>
                  </div>
                )}

                {previewActiveTab === 'payment' && (
                  <div className="space-y-3 animate-fadeIn">
                    <h3 className="font-bold text-[#104c9a] text-base">
                      {isUa ? 'Способи оплати' : 'Payment Methods'}
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-gray-600 text-xs sm:text-sm">
                      <li>{isUa ? 'Онлайн-оплата карткою Visa / Mastercard, Apple Pay та Google Pay' : 'Online card payment via Visa / Mastercard, Apple Pay & Google Pay'}</li>
                      <li>{isUa ? 'Оплата при отриманні (післяплата у відділенні пошти)' : 'Cash or card on delivery at pickup point'}</li>
                      <li>{isUa ? 'Захищена угода EasyBuy — кошти перераховуються продавцю після перевірки товару' : 'EasyBuy Buyer Protection — funds are released after order inspection'}</li>
                    </ul>
                  </div>
                )}

                {previewActiveTab === 'shipping' && (
                  <div className="space-y-3 animate-fadeIn">
                    <h3 className="font-bold text-[#104c9a] text-base">
                      {isUa ? 'Умови доставки та повернення' : 'Shipping & Returns'}
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-gray-600 text-xs sm:text-sm">
                      <li>{isUa ? 'Нова Пошта (відділення, поштомат або кур’єр) — 1–3 робочі дні' : 'Nova Poshta (branch, parcel locker, or courier) — 1–3 business days'}</li>
                      <li>{isUa ? 'Укрпошта Експрес — 2–5 робочих днів по всій країні' : 'Ukrposhta Express — 2–5 business days nationwide'}</li>
                      <li>{isUa ? 'Обмін або повернення протягом 14 днів за збереження товарного вигляду' : '14-day hassle-free exchange or return policy'}</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SLIDE-OVER MOBILE/TABLET FILTER DRAWER (Figma 2891:21192 & 2922:21628) */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end font-dm">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px] transition-opacity"
            onClick={() => setIsFilterDrawerOpen(false)}
          />

          {/* Slide-over Panel */}
          <aside
            className="relative z-10 w-full max-w-[360px] bg-white h-full shadow-2xl flex flex-col justify-between animate-fadeIn"
            role="dialog"
            aria-modal="true"
            aria-label={isUa ? 'Фільтр товарів' : 'Product Filter'}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#104c9a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
                <h2 className="text-base font-extrabold text-[#104c9a] uppercase tracking-wide">
                  {isUa ? 'Фільтр' : 'Filter'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsFilterDrawerOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-red-50 hover:text-red-500 text-gray-500 flex items-center justify-center font-bold text-sm cursor-pointer"
                aria-label={isUa ? 'Закрити фільтр' : 'Close filter'}
              >
                ✕
              </button>
            </div>

            {/* Filter Controls Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-6 text-xs">
              {/* Category Selector */}
              <div className="flex flex-col gap-2">
                <label className="font-extrabold text-[#104c9a] uppercase tracking-wider">
                  {isUa ? 'Категорія' : 'Category'}
                </label>
                <select
                  value={draftFilters.category}
                  onChange={(e) => setDraftFilters({ ...draftFilters, category: e.target.value })}
                  className="px-3.5 py-2.5 border border-gray-200 rounded-xl bg-white font-semibold text-gray-700 outline-none focus:border-[#104c9a] text-xs"
                >
                  {categoryOptions.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {isUa ? cat.labelUa : cat.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range (From / To) */}
              <div className="flex flex-col gap-2">
                <span className="font-extrabold text-[#104c9a] uppercase tracking-wider">
                  {isUa ? 'Діапазон цін (₴)' : 'Price Range (₴)'}
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1 font-bold text-gray-600">
                    <span>{isUa ? 'Від' : 'From'}</span>
                    <input
                      type="number"
                      min="0"
                      value={draftFilters.priceFrom}
                      onChange={(e) => setDraftFilters({ ...draftFilters, priceFrom: e.target.value })}
                      placeholder="0"
                      className="px-3 py-2 border border-gray-200 rounded-xl outline-none focus:border-[#104c9a] text-gray-800 font-semibold"
                    />
                  </label>
                  <label className="flex flex-col gap-1 font-bold text-gray-600">
                    <span>{isUa ? 'До' : 'To'}</span>
                    <input
                      type="number"
                      min="0"
                      value={draftFilters.priceTo}
                      onChange={(e) => setDraftFilters({ ...draftFilters, priceTo: e.target.value })}
                      placeholder="5000"
                      className="px-3 py-2 border border-gray-200 rounded-xl outline-none focus:border-[#104c9a] text-gray-800 font-semibold"
                    />
                  </label>
                </div>
              </div>

              {/* Stock Status Checkboxes */}
              <div className="flex flex-col gap-2.5">
                <span className="font-extrabold text-[#104c9a] uppercase tracking-wider">
                  {isUa ? 'Статус наявності' : 'Stock Status'}
                </span>
                {[
                  { id: 'in_stock', labelUa: 'В наявності', labelEn: 'In stock', dot: 'bg-emerald-500' },
                  { id: 'low_stock', labelUa: 'Закінчується (1–5 шт)', labelEn: 'Low stock', dot: 'bg-amber-500' },
                  { id: 'out_of_stock', labelUa: 'Немає в наявності', labelEn: 'Out of stock', dot: 'bg-red-500' },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-gray-100 hover:border-blue-200 bg-gray-50/50 cursor-pointer transition-colors"
                  >
                    <span className="flex items-center gap-2.5 font-bold text-gray-700">
                      <input
                        type="checkbox"
                        checked={draftFilters.stockStatuses.includes(opt.id)}
                        onChange={() => handleToggleDraftStock(opt.id)}
                        className="rounded border-gray-300 accent-[#104c9a] w-4 h-4"
                      />
                      <span>{isUa ? opt.labelUa : opt.labelEn}</span>
                    </span>
                    <span className={`w-2.5 h-2.5 rounded-full ${opt.dot}`} />
                  </label>
                ))}
              </div>

              {/* Sort Order */}
              <div className="flex flex-col gap-2.5">
                <span className="font-extrabold text-[#104c9a] uppercase tracking-wider">
                  {isUa ? 'Сортування' : 'Sort Order'}
                </span>
                {[
                  { id: 'newest', labelUa: 'Новинки', labelEn: 'Newest' },
                  { id: 'price_asc', labelUa: 'Ціна: від низької до високої', labelEn: 'Price: low to high' },
                  { id: 'price_desc', labelUa: 'Ціна: від високої до низької', labelEn: 'Price: high to low' },
                ].map((sortOpt) => (
                  <label
                    key={sortOpt.id}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border cursor-pointer font-bold transition-colors ${
                      draftFilters.sortBy === sortOpt.id
                        ? 'border-[#104c9a] bg-blue-50/70 text-[#104c9a]'
                        : 'border-gray-100 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="sellerSortBy"
                      checked={draftFilters.sortBy === sortOpt.id}
                      onChange={() => setDraftFilters({ ...draftFilters, sortBy: sortOpt.id })}
                      className="accent-[#104c9a]"
                    />
                    <span>{isUa ? sortOpt.labelUa : sortOpt.labelEn}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Footer Apply / Reset Buttons */}
            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center gap-3">
              <button
                type="button"
                onClick={handleResetFilters}
                className="flex-1 py-2.5 px-4 border border-gray-300 bg-white hover:bg-gray-100 text-gray-700 rounded-xl text-xs font-extrabold transition-colors cursor-pointer"
              >
                {isUa ? 'Скинути' : 'Reset'}
              </button>
              <button
                type="button"
                onClick={handleApplyFilters}
                className="flex-1 py-2.5 px-4 bg-[#ff7400] hover:brightness-110 text-white rounded-xl text-xs font-extrabold transition-all shadow-md cursor-pointer"
              >
                {isUa ? 'Застосувати' : 'Apply'}
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* EDIT / ADD PRODUCT VIEW */}
      {isEditing && currentProduct ? (
        <form onSubmit={handleSave} className="flex flex-col gap-6 animate-fadeIn pb-12">
          {/* Top Header Bar */}
          <div className="bg-white rounded-2xl border border-gray-100 px-6 py-4 flex justify-between items-center shadow-sm">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-xs font-bold text-gray-700 rounded-xl transition-all duration-150 cursor-pointer"
            >
              ← {t('back') || (isUa ? 'Назад' : 'Back')}
            </button>

            <h1 className="text-xl font-extrabold font-dm text-[#104c9a] uppercase tracking-wider text-center">
              {currentProduct.name
                ? t('update') || (isUa ? 'Редагування товару' : 'Edit Product')
                : t('addProduct') || (isUa ? 'Додавання товару' : 'Add Product')}
            </h1>

            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 border border-blue-200 hover:bg-blue-50 text-xs font-bold text-[#104c9a] rounded-xl transition-all duration-150 cursor-pointer"
            >
              {t('logOut') || (isUa ? 'Вийти' : 'Log out')}
            </button>
          </div>

          {/* Edit Action Buttons */}
          <div className="flex flex-wrap justify-between items-center gap-3 px-1">
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setProducts((prev) => prev.filter((p) => p.id !== currentProduct.id));
                  setIsEditing(false);
                  showToast(isUa ? 'Товар видалено' : 'Product deleted');
                }}
                className="px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
              >
                {t('delete') || (isUa ? 'Видалити' : 'Delete')}
              </button>

              <button
                type="button"
                onClick={() => {
                  setCurrentProduct({ ...currentProduct, status: 'Out of stock' });
                  showToast(isUa ? 'Товар деактивовано' : 'Product deactivated');
                }}
                className="px-4 py-2.5 bg-gray-600 hover:bg-gray-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
              >
                {t('deactivate') || (isUa ? 'Деактивувати' : 'Deactivate')}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleOpenPreview(currentProduct, 'edit')}
                className="px-5 py-2.5 border-2 border-[#104c9a] bg-white hover:bg-blue-50 text-[#104c9a] rounded-xl text-xs font-extrabold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                <span>👁</span>
                <span>{isUa ? 'Попередній перегляд' : 'Preview'}</span>
              </button>

              <button
                type="submit"
                className="px-6 py-2.5 bg-[#ff7400] hover:brightness-110 text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
              >
                {t('update') || (isUa ? 'Зберегти зміни' : 'Save changes')}
              </button>
            </div>
          </div>

          {/* Multi-column Add/Edit product layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl items-start">
            {/* Left Columns (takes 2/3 space) */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Image Upload Area */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col gap-4">
                <h3 className="text-sm font-bold text-[#104c9a] uppercase tracking-wider">
                  {t('imageUploadTitle') || (isUa ? 'Головне фото товару' : 'Main Product Image')}
                </h3>

                <label className="border-2 border-dashed border-gray-200 hover:border-[#104c9a] rounded-2xl min-h-[220px] flex flex-col items-center justify-center p-6 bg-gray-50/50 hover:bg-blue-50/20 transition-all duration-150 cursor-pointer relative overflow-hidden">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageFileChange}
                    className="hidden"
                  />
                  {currentProduct.mainImage ? (
                    <div className="relative w-48 h-48 rounded-xl overflow-hidden shadow-sm">
                      <Image src={currentProduct.mainImage} alt="Product Preview" fill className="object-cover" />
                    </div>
                  ) : (
                    <>
                      <span className="text-4xl mb-2 text-[#104c9a]">📷</span>
                      <span className="text-sm font-bold text-gray-700">
                        {t('imageUploadTip') || (isUa ? 'Перетягніть фото сюди або клікніть для вибору' : 'Drag & drop image or click to upload')}
                      </span>
                      <span className="text-xs text-gray-400 mt-1">PNG, JPG, JPEG до 5MB</span>
                    </>
                  )}
                </label>

                {/* Thumbnails row */}
                <div className="grid grid-cols-4 gap-3 mt-1">
                  <div className="relative border border-gray-200 rounded-xl h-20 bg-gray-100 overflow-hidden flex items-center justify-center">
                    {currentProduct.mainImage && <Image src={currentProduct.mainImage} alt="Thumb 1" fill className="object-cover" />}
                  </div>
                  <div className="relative border border-gray-200 rounded-xl h-20 bg-gray-50 overflow-hidden flex items-center justify-center text-xs font-bold text-gray-400">
                    {currentProduct.gallery?.[1] ? (
                      <Image src={currentProduct.gallery[1]} alt="Thumb 2" fill className="object-cover" />
                    ) : (
                      <span>{isUa ? 'Фото 2' : 'Photo 2'}</span>
                    )}
                  </div>
                  <div className="relative border border-gray-200 rounded-xl h-20 bg-gray-50 overflow-hidden flex items-center justify-center text-xs font-bold text-gray-400">
                    {currentProduct.gallery?.[2] ? (
                      <Image src={currentProduct.gallery[2]} alt="Thumb 3" fill className="object-cover" />
                    ) : (
                      <span>{isUa ? 'Фото 3' : 'Photo 3'}</span>
                    )}
                  </div>

                  <label className="border-2 border-dashed border-gray-200 hover:border-[#104c9a] rounded-xl h-20 flex flex-col items-center justify-center text-xs font-bold text-gray-500 hover:text-[#104c9a] cursor-pointer">
                    <input type="file" accept="image/*" onChange={handleImageFileChange} className="hidden" />
                    <span>+</span>
                    <span>{t('addProduct') || (isUa ? 'Додати' : 'Add')}</span>
                  </label>
                </div>
              </div>

              {/* General Information Details */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col gap-4">
                <h3 className="text-sm font-bold text-[#104c9a] uppercase tracking-wider">
                  {t('generalInformation') || (isUa ? 'Загальна інформація' : 'General Information')}
                </h3>

                <label className="flex flex-col gap-1 text-xs font-bold text-gray-700">
                  {t('productName') || (isUa ? 'Назва товару' : 'Product Name')} <span className="text-red-500">*</span>
                  <input
                    type="text"
                    value={currentProduct.name}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, name: e.target.value })}
                    required
                    placeholder={isUa ? 'Наприклад: Зимова куртка Oversize WarmCELL' : 'e.g. Oversize Winter Jacket WarmCELL'}
                    className="px-4 py-2.5 border border-gray-200 rounded-xl font-medium outline-none text-gray-800 focus:border-[#104c9a] text-sm"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1 text-xs font-bold text-gray-700">
                    {t('productCode') || (isUa ? 'Артикул товару' : 'Product Code')} <span className="text-red-500">*</span>
                    <input
                      type="text"
                      value={currentProduct.code}
                      onChange={(e) => setCurrentProduct({ ...currentProduct, code: e.target.value })}
                      required
                      className="px-4 py-2.5 border border-gray-200 rounded-xl font-medium outline-none text-gray-800 focus:border-[#104c9a] text-sm font-mono"
                    />
                  </label>

                  <label className="flex flex-col gap-1 text-xs font-bold text-gray-700">
                    {t('category') || (isUa ? 'Категорія' : 'Category')}
                    <select
                      value={currentProduct.category}
                      onChange={(e) => setCurrentProduct({ ...currentProduct, category: e.target.value })}
                      className="px-4 py-2.5 border border-gray-200 rounded-xl font-medium outline-none text-gray-800 focus:border-[#104c9a] text-sm bg-white"
                    >
                      <option value="Взуття">Взуття (Shoes)</option>
                      <option value="Верхній одяг">Верхній одяг (Outerwear)</option>
                      <option value="Сукні">Сукні та блузи (Dresses)</option>
                      <option value="Одяг">Одяг (Clothing)</option>
                      <option value="Штани">Штани та джинси (Pants)</option>
                      <option value="Аксесуари">Аксесуари (Accessories)</option>
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <label className="flex flex-col gap-1 text-xs font-bold text-gray-700">
                    {t('price') || (isUa ? 'Ціна (₴)' : 'Price (₴)')} <span className="text-red-500">*</span>
                    <input
                      type="number"
                      value={currentProduct.price}
                      onChange={(e) => setCurrentProduct({ ...currentProduct, price: e.target.value === '' ? '' : Number(e.target.value) })}
                      required
                      placeholder="120"
                      className="px-4 py-2.5 border border-gray-200 rounded-xl font-medium outline-none text-gray-800 focus:border-[#104c9a] text-sm"
                    />
                  </label>

                  <label className="flex flex-col gap-1 text-xs font-bold text-gray-700">
                    {isUa ? 'Стара ціна (₴)' : 'Old Price (₴)'}
                    <input
                      type="number"
                      value={currentProduct.oldPrice ?? ''}
                      onChange={(e) => setCurrentProduct({ ...currentProduct, oldPrice: e.target.value === '' ? '' : Number(e.target.value) })}
                      placeholder="150"
                      className="px-4 py-2.5 border border-gray-200 rounded-xl font-medium outline-none text-gray-800 focus:border-[#104c9a] text-sm"
                    />
                  </label>

                  <label className="flex flex-col gap-1 text-xs font-bold text-gray-700">
                    {t('remainder') || (isUa ? 'Залишок (шт)' : 'Stock (pcs)')}
                    <input
                      type="number"
                      value={currentProduct.stock}
                      onChange={(e) => setCurrentProduct({ ...currentProduct, stock: Number(e.target.value) })}
                      required
                      className="px-4 py-2.5 border border-gray-200 rounded-xl font-medium outline-none text-gray-800 focus:border-[#104c9a] text-sm"
                    />
                  </label>

                  <label className="flex flex-col gap-1 text-xs font-bold text-gray-700">
                    {t('options') || (isUa ? 'Опції' : 'Options')}
                    <input
                      type="text"
                      value={currentProduct.options}
                      onChange={(e) => setCurrentProduct({ ...currentProduct, options: e.target.value })}
                      placeholder="3 опції"
                      className="px-4 py-2.5 border border-gray-200 rounded-xl font-medium outline-none text-gray-800 focus:border-[#104c9a] text-sm"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1 text-xs font-bold text-gray-700">
                  {t('description') || (isUa ? 'Опис товару' : 'Description')}
                  <textarea
                    rows={4}
                    value={currentProduct.description}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, description: e.target.value })}
                    placeholder={isUa ? 'Детальний опис товару, переваг, фасону...' : 'Detailed product description, benefits, fit...'}
                    className="px-4 py-2.5 border border-gray-200 rounded-xl font-medium outline-none text-gray-800 focus:border-[#104c9a] text-sm"
                  />
                </label>
              </div>
            </div>

            {/* Right Column (takes 1/3 space) */}
            <div className="flex flex-col gap-6">
              {/* Product Rating Card */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                  {t('productRating') || (isUa ? 'Рейтинг товару' : 'Product Rating')}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-[#104c9a]">4,8</span>
                  <span className="text-sm text-gray-400 font-medium">/ 5.0</span>
                </div>
                <p className="text-[#ff7400] text-lg mt-1">★★★★★</p>
              </div>

              {/* Sales stats Card */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col gap-3">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                  {t('sellerGeneralOverview') || (isUa ? 'Загальний огляд' : 'General Overview')}
                </h4>
                <div className="flex justify-between text-xs font-semibold text-gray-600 border-b border-gray-50 pb-2">
                  <span>{t('initialQty') || (isUa ? 'Початкова кількість' : 'Initial quantity')}:</span>
                  <strong className="text-gray-900">{currentProduct.stock || 10} шт</strong>
                </div>
                <div className="flex justify-between text-xs font-semibold text-gray-600 border-b border-gray-50 pb-2">
                  <span>{t('soldQty') || (isUa ? 'Продано одиниць' : 'Sold units')}:</span>
                  <strong className="text-gray-900">14 шт</strong>
                </div>
                <div className="flex justify-between text-xs font-semibold text-gray-600">
                  <span>{t('stockAvailability') || (isUa ? 'Наявність на складі' : 'Stock availability')}:</span>
                  <strong className="text-gray-900">{currentProduct.stock || 10} шт</strong>
                </div>
              </div>

              {/* Visibility Card */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col gap-3">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                  {t('visibility') || (isUa ? 'Видимість товару' : 'Visibility')}
                </h4>
                <div className="flex flex-col gap-2.5">
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                    <input
                      type="radio"
                      name="visibility"
                      checked={visibility === 'Published'}
                      onChange={() => setVisibility('Published')}
                      className="accent-[#104c9a]"
                    />
                    {t('published') || (isUa ? 'Опубліковано на вітрині' : 'Published')}
                  </label>
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                    <input
                      type="radio"
                      name="visibility"
                      checked={visibility === 'Draft'}
                      onChange={() => setVisibility('Draft')}
                      className="accent-[#104c9a]"
                    />
                    {t('draft') || (isUa ? 'Чернетка' : 'Draft')}
                  </label>
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                    <input
                      type="radio"
                      name="visibility"
                      checked={visibility === 'Hidden'}
                      onChange={() => setVisibility('Hidden')}
                      className="accent-[#104c9a]"
                    />
                    {t('hidden') || (isUa ? 'Приховано від покупців' : 'Hidden')}
                  </label>
                </div>
              </div>

              {/* Variations / Options Card */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col gap-4">
                <h4 className="text-xs font-bold text-[#104c9a] uppercase tracking-wider mb-1">
                  {t('variations') || (isUa ? 'Варіації та параметри' : 'Variations & Options')}
                </h4>

                {/* Color Selector */}
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-bold text-gray-600">{t('chooseColor') || (isUa ? 'Оберіть кольори' : 'Choose colors')}:</span>
                  <div className="flex gap-2 flex-wrap">
                    {availableColors.map((color) => {
                      const isChecked = (currentProduct.colors || []).includes(color.hex);
                      return (
                        <button
                          key={color.hex}
                          type="button"
                          onClick={() => handleToggleColor(color.hex)}
                          style={{ backgroundColor: color.hex }}
                          className={`w-7 h-7 rounded-full border border-gray-300 transition-all flex items-center justify-center cursor-pointer ${
                            isChecked ? 'ring-2 ring-[#104c9a] ring-offset-2 scale-110 shadow-sm' : 'hover:scale-105'
                          }`}
                          title={isUa ? color.name : color.nameEn}
                        >
                          {isChecked && (
                            <span className={color.hex === '#ffffff' ? 'text-black text-xs font-bold' : 'text-white text-xs font-bold'}>
                              ✓
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size Selector */}
                <div className="flex flex-col gap-2 mt-2">
                  <span className="text-xs font-bold text-gray-600">{t('chooseSize') || (isUa ? 'Оберіть розміри' : 'Choose sizes')}:</span>
                  <div className="grid grid-cols-4 gap-2">
                    {availableSizes.map((size) => {
                      const isChecked = (currentProduct.sizes || []).includes(size);
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => handleToggleSize(size)}
                          className={`py-1.5 border rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                            isChecked
                              ? 'border-[#104c9a] bg-blue-50 text-[#104c9a]'
                              : 'border-gray-200 text-gray-600 hover:border-gray-400 bg-white'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="flex flex-col gap-1 text-xs font-bold text-gray-600 mt-2">
                  {t('season') || (isUa ? 'Сезон' : 'Season')}
                  <input
                    type="text"
                    value={currentProduct.season}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, season: e.target.value })}
                    placeholder={isUa ? 'Зима / Демісезон' : 'Winter / Demi-season'}
                    className="px-3 py-2 border border-gray-200 rounded-xl font-medium outline-none text-gray-800 text-xs focus:border-[#104c9a]"
                  />
                </label>

                <label className="flex flex-col gap-1 text-xs font-bold text-gray-600">
                  {t('material') || (isUa ? 'Матеріал' : 'Material')}
                  <input
                    type="text"
                    value={currentProduct.material}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, material: e.target.value })}
                    placeholder="100% нейлон ripstop"
                    className="px-3 py-2 border border-gray-200 rounded-xl font-medium outline-none text-gray-800 text-xs focus:border-[#104c9a]"
                  />
                </label>
              </div>
            </div>
          </div>
        </form>
      ) : (
        /* PRODUCTS LIST TABLE VIEW */
        <div className="flex flex-col gap-6 animate-fadeIn">
          {/* Top Header Bar */}
          <div className="bg-white rounded-2xl border border-gray-100 px-6 py-4 flex justify-between items-center shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-xl">📦</span>
              <h1 className="text-xl font-extrabold font-dm text-[#104c9a] uppercase tracking-wider">
                {t('sellerProducts') || (isUa ? 'Товари продавця' : 'Seller Products')}
              </h1>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-2 border border-blue-200 hover:bg-blue-50 text-xs font-bold text-[#104c9a] rounded-xl transition-all duration-150 cursor-pointer"
            >
              {t('logOut') || (isUa ? 'Вийти' : 'Log out')}
            </button>
          </div>

          {/* Table search/filter bar */}
          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 px-1">
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm font-bold text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={selectedIds.length === displayedProducts.length && displayedProducts.length > 0}
                  className="rounded border-gray-300 accent-[#104c9a]"
                />
                {t('allProducts') || (isUa ? 'Всі товари' : 'All products')} ({displayedProducts.length})
              </label>

              {selectedIds.length > 0 && (
                <button
                  onClick={handleDeleteSelected}
                  className="text-red-500 hover:text-red-700 text-xs font-bold cursor-pointer underline"
                >
                  {t('deleteSelected') || (isUa ? 'Видалити обрані' : 'Delete selected')} ({selectedIds.length})
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Filter Button opening Slide-Over Drawer (Mobile/Tablet + Desktop) */}
              <button
                type="button"
                onClick={openFilterDrawer}
                className="px-3.5 py-2 border border-[#104c9a] bg-white hover:bg-blue-50 text-[#104c9a] rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
                <span>{t('filter') || (isUa ? 'Фільтр' : 'Filter')}</span>
                {activeFilterCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-[#ff7400] text-white text-[10px] font-extrabold flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Inline quick category filter for larger screens */}
              <select
                value={appliedFilters.category}
                onChange={(e) => {
                  const category = e.target.value;
                  setAppliedFilters((prev) => ({ ...prev, category }));
                  setDraftFilters((prev) => ({ ...prev, category }));
                }}
                className="hidden lg:block px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white font-semibold text-gray-600 outline-none shadow-sm focus:border-[#104c9a]"
              >
                {categoryOptions.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {isUa ? cat.labelUa : cat.labelEn}
                  </option>
                ))}
              </select>

              <input
                type="text"
                placeholder={t('searchPlaceholder') || (isUa ? 'Пошук товару або артикулу...' : 'Search product or code...')}
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-xl text-xs outline-none shadow-sm focus:border-[#104c9a] flex-1 sm:flex-none sm:w-[210px]"
              />

              <button
                onClick={handleAddNew}
                className="px-5 py-2.5 bg-[#ff7400] hover:brightness-110 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <span>+</span>
                <span>{t('addProduct') || (isUa ? 'Додати товар' : 'Add product')}</span>
              </button>
            </div>
          </div>

          {/* Active Filter Chips */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 px-1">
              <span className="text-xs font-bold text-gray-500">
                {isUa ? 'Активні фільтри:' : 'Active filters:'}
              </span>
              {appliedFilters.category !== 'All' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#104c9a] text-xs font-bold border border-blue-100">
                  {appliedFilters.category}
                  <button
                    type="button"
                    onClick={() => setAppliedFilters((prev) => ({ ...prev, category: 'All' }))}
                    className="hover:text-red-500 cursor-pointer"
                  >
                    ✕
                  </button>
                </span>
              )}
              {(appliedFilters.priceFrom !== '' || appliedFilters.priceTo !== '') && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#104c9a] text-xs font-bold border border-blue-100">
                  {appliedFilters.priceFrom || '0'} – {appliedFilters.priceTo || '∞'} ₴
                  <button
                    type="button"
                    onClick={() => setAppliedFilters((prev) => ({ ...prev, priceFrom: '', priceTo: '' }))}
                    className="hover:text-red-500 cursor-pointer"
                  >
                    ✕
                  </button>
                </span>
              )}
              {appliedFilters.stockStatuses.map((st) => (
                <span
                  key={st}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#104c9a] text-xs font-bold border border-blue-100"
                >
                  {st === 'in_stock'
                    ? isUa ? 'В наявності' : 'In stock'
                    : st === 'low_stock'
                    ? isUa ? 'Закінчується' : 'Low stock'
                    : isUa ? 'Немає в наявності' : 'Out of stock'}
                  <button
                    type="button"
                    onClick={() =>
                      setAppliedFilters((prev) => ({
                        ...prev,
                        stockStatuses: prev.stockStatuses.filter((item) => item !== st),
                      }))
                    }
                    className="hover:text-red-500 cursor-pointer"
                  >
                    ✕
                  </button>
                </span>
              ))}
              {appliedFilters.sortBy !== 'newest' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#104c9a] text-xs font-bold border border-blue-100">
                  {appliedFilters.sortBy === 'price_asc'
                    ? isUa ? 'Ціна: низька → висока' : 'Price: low to high'
                    : isUa ? 'Ціна: висока → низька' : 'Price: high to low'}
                  <button
                    type="button"
                    onClick={() => setAppliedFilters((prev) => ({ ...prev, sortBy: 'newest' }))}
                    className="hover:text-red-500 cursor-pointer"
                  >
                    ✕
                  </button>
                </span>
              )}
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs font-bold text-[#ff7400] hover:underline ml-1 cursor-pointer"
              >
                {isUa ? 'Скинути все' : 'Reset all'}
              </button>
            </div>
          )}

          {/* Table Container */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm overflow-x-auto custom-scrollbar">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-[#104c9a] text-white">
                  <th className="py-3.5 px-4 rounded-l-2xl font-bold"></th>
                  <th className="py-3.5 px-4 font-bold">{t('productName') || (isUa ? 'Назва товару' : 'Product Name')}</th>
                  <th className="py-3.5 px-4 font-bold">{t('productCode') || (isUa ? 'Артикул' : 'Code')}</th>
                  <th className="py-3.5 px-4 font-bold">{t('category') || (isUa ? 'Категорія' : 'Category')}</th>
                  <th className="py-3.5 px-4 font-bold">{t('price') || (isUa ? 'Ціна' : 'Price')}</th>
                  <th className="py-3.5 px-4 font-bold">{t('remainder') || (isUa ? 'Залишок' : 'Stock')}</th>
                  <th className="py-3.5 px-4 font-bold">{t('options') || (isUa ? 'Опції' : 'Options')}</th>
                  <th className="py-3.5 px-4 font-bold">{t('implementationStatus') || (isUa ? 'Статус' : 'Status')}</th>
                  <th className="py-3.5 px-4 rounded-r-2xl font-bold text-right">{isUa ? 'Дії' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody>
                {displayedProducts.map((product) => {
                  const isSelected = selectedIds.includes(product.id);
                  return (
                    <tr
                      key={product.id}
                      className={`border-b border-gray-100 hover:bg-blue-50/30 transition-colors cursor-pointer ${
                        isSelected ? 'bg-blue-50/20' : ''
                      }`}
                      onClick={() => handleEdit(product)}
                    >
                      <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleSelectOne(product.id)}
                          className="rounded border-gray-300 accent-[#104c9a]"
                        />
                      </td>
                      <td className="py-4 px-4 font-bold text-gray-800 text-xs leading-snug">
                        <div className="flex items-center gap-3">
                          {product.mainImage && (
                            <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                              <Image src={product.mainImage} alt={product.name} fill className="object-cover" />
                            </div>
                          )}
                          <span className="hover:text-[#104c9a]">{product.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-bold text-gray-600 text-xs font-mono">{product.code}</td>
                      <td className="py-4 px-4 font-semibold text-gray-500 text-xs">{product.category}</td>
                      <td className="py-4 px-4 font-bold text-[#104c9a] text-xs">
                        <span>{product.price} ₴</span>
                        {Number(product.oldPrice) > Number(product.price) && (
                          <span className="block text-[10px] text-gray-400 line-through">{product.oldPrice} ₴</span>
                        )}
                      </td>
                      <td className="py-4 px-4 font-bold text-gray-700 text-xs">{product.stock} шт</td>
                      <td className="py-4 px-4 font-semibold text-gray-500 text-xs">{product.options}</td>
                      <td className="py-4 px-4 font-bold text-xs">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] whitespace-nowrap ${
                            product.status === 'Available to order'
                              ? 'bg-green-50 text-green-700 border border-green-200'
                              : 'bg-red-50 text-red-700 border border-red-200'
                          }`}
                        >
                          {getStatusLabel(product.status)}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5 text-xs font-bold">
                          <button
                            type="button"
                            onClick={() => handleOpenPreview(product, 'list')}
                            className="px-2.5 py-1.5 bg-blue-50 hover:bg-[#104c9a] text-[#104c9a] hover:text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {isUa ? 'Попередній перегляд' : 'Preview'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEdit(product)}
                            className="px-2.5 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {isUa ? 'Редагувати' : 'Edit'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Empty filter result */}
            {displayedProducts.length === 0 && (
              <div className="text-center py-12 text-gray-500 text-sm flex flex-col items-center gap-3">
                <span>{isUa ? 'Товарів не знайдено за вашим запитом.' : 'No products match your filter criteria.'}</span>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-4 py-2 bg-[#104c9a] text-white rounded-xl text-xs font-bold cursor-pointer hover:bg-blue-800"
                  >
                    {isUa ? 'Скинути фільтри' : 'Reset filters'}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Products;
