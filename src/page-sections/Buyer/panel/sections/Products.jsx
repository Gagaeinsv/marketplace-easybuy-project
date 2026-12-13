'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  addSampleCompareItems,
  clearCompare,
  removeFromCompare,
  selectCompareIds,
} from '@/store/compare/slice';
import { selectFavoriteIds, toggleFavorite } from '@/store/favorites/slice';
import { addToCart, openCart } from '@/store/cart/slice';
import { mockProducts } from '@/data/mockProducts';
import StarRating from '@/components/star-rating/StarRating';
import FavoriteIcon from '@/components/icons/FavoriteIcon';
import FavoriteNotIcon from '@/components/icons/FavoriteNotIcon';

const SAMPLE_COMPARE_PRODUCTS = [
  {
    id: '1',
    art: '1001',
    titleEn: "Men's spring/autumn 4-zip tracksuit with zipped jacket, black",
    titleUa: 'Чоловічий весняно-осінній спортивний костюм на 4 блискавках, чорний',
    descriptionEn:
      'Lightweight breathable cotton-blend tracksuit with four zippered pockets, ribbed cuffs, and comfortable everyday fit.',
    descriptionUa:
      'Легкий дихаючий спортивний костюм із бавовняної суміші з чотирма кишенями на блискавці та зручною посадкою.',
    price: 1850,
    oldPrice: 2200,
    rating: 4,
    reviewsCount: 15,
    image: '/img/1.jpg',
    brand: 'A New Day',
  },
  {
    id: '2',
    art: '1002',
    titleEn: "Set of men's T-shirts COTTON BASIC black 2 pcs",
    titleUa: 'Набір чоловічих футболок COTTON BASIC чорні 2 шт',
    descriptionEn:
      '100% combed cotton crew-neck T-shirts in a convenient 2-pack. Soft breathable jersey fabric that keeps its shape after washing.',
    descriptionUa:
      "Базові футболки зі 100% гребінної бавовни в наборі з 2 штук. М'який дихаючий трикотаж, що тримає форму після прання.",
    price: 650,
    oldPrice: 850,
    rating: 4.5,
    reviewsCount: 32,
    image: '/img/2.jpg',
    brand: 'Stuff',
  },
  {
    id: '3',
    art: '1003',
    titleEn: "Women's summer maxi dress SAFARI red",
    titleUa: 'Жіноча літня максі-сукня SAFARI червона',
    descriptionEn:
      'Flowing summer maxi dress with adjustable waist tie and airy viscose fabric, ideal for warm weather and evening walks.',
    descriptionUa:
      'Легка літня максі-сукня з поясом на талії з дихаючої віскози для теплої погоди та вечірніх прогулянок.',
    price: 2450,
    oldPrice: 2950,
    rating: 5,
    reviewsCount: 8,
    image: '/img/3.jpg',
    brand: 'H&M',
  },
];

const TrashIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

const formatPrice = (value) => {
  const numeric = Number(value) || 0;
  return Number.isInteger(numeric) ? numeric.toString() : numeric.toFixed(2);
};

const Products = () => {
  const { t, locale } = useLanguage();
  const dispatch = useAppDispatch();
  const compareIds = useAppSelector(selectCompareIds);
  const favoriteIds = useAppSelector(selectFavoriteIds);
  const storeProducts = useAppSelector((state) => state.products.items);

  const [sortBy, setSortBy] = useState('price');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isUa = locale === 'ua';

  const compareProducts = useMemo(() => {
    const resolved = compareIds
      .map((id) => {
        const stringId = String(id);
        const fromStore = storeProducts.find((item) => String(item.id) === stringId);
        if (fromStore) {
          return {
            id: String(fromStore.id),
            art: fromStore.art || String(fromStore.id),
            title: fromStore.name,
            description:
              fromStore.description ||
              (isUa
                ? 'Якісний товар з актуального каталогу EasyBuy.'
                : 'Quality item from the current EasyBuy catalogue.'),
            price: Number(fromStore.price) || 0,
            oldPrice: fromStore.discountValue
              ? Number(fromStore.price) + Number(fromStore.discountValue)
              : undefined,
            rating: Number(fromStore.rating) || 4.5,
            reviewsCount: Number(fromStore.reviewsCount) || 0,
            image: fromStore.mainImageUrl || '/img/1.jpg',
          };
        }

        const fromMock = mockProducts.find((item) => String(item.id) === stringId);
        if (fromMock) {
          return {
            id: String(fromMock.id),
            art: String(fromMock.id),
            title: fromMock.title,
            description: `${fromMock.brand ? `${fromMock.brand} — ` : ''}${
              isUa
                ? 'Стильна модель з високою оцінкою покупців.'
                : 'Stylish item highly rated by EasyBuy shoppers.'
            }`,
            price: Number(fromMock.price) || 0,
            oldPrice: fromMock.oldPrice ? Number(fromMock.oldPrice) : undefined,
            rating: Number(fromMock.rating) || 4.5,
            reviewsCount: Number(fromMock.reviewsCount) || 0,
            image: fromMock.image || '/img/1.jpg',
          };
        }

        const fromSample = SAMPLE_COMPARE_PRODUCTS.find((item) => item.id === stringId);
        if (fromSample) {
          return {
            id: fromSample.id,
            art: fromSample.art,
            title: isUa ? fromSample.titleUa : fromSample.titleEn,
            description: isUa ? fromSample.descriptionUa : fromSample.descriptionEn,
            price: fromSample.price,
            oldPrice: fromSample.oldPrice,
            rating: fromSample.rating,
            reviewsCount: fromSample.reviewsCount,
            image: fromSample.image,
          };
        }

        return null;
      })
      .filter(Boolean);

    return [...resolved].sort((a, b) => {
      if (sortBy === 'rating') {
        return b.rating - a.rating || a.price - b.price;
      }
      return a.price - b.price || b.rating - a.rating;
    });
  }, [compareIds, storeProducts, isUa, sortBy]);

  const handleBuy = (product) => {
    dispatch(
      addToCart({
        id: product.id,
        art: product.art || product.id,
        name: product.title,
        price: product.price,
        image: product.image,
        quantity: 1,
      })
    );
    dispatch(openCart());
  };

  if (!mounted) {
    return <div className="w-full min-h-[320px]" />;
  }

  if (compareProducts.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20 px-4 animate-fadeIn">
        <div className="w-[280px] h-[280px] md:w-[320px] md:h-[320px] relative mb-6">
          <Image
            src="/images/catalog-illustration.svg"
            alt={t('nothingToCompare') || 'Nothing to compare'}
            fill
            sizes="400px"
            className="object-contain"
          />
        </div>
        <h3 className="text-xl font-bold text-[#104c9a] mb-2 text-center">
          {t('nothingToCompare') || 'Nothing to compare'}
        </h3>
        <p className="text-sm text-[#104c9a] opacity-70 mb-8 text-center max-w-md">
          {t('nothingToCompareDesc') ||
            "You haven't added any products to compare yet. Browse our catalogue to find items you'd like to compare side-by-side."}
        </p>
        <div className="flex flex-col items-center gap-3">
          <Link href="/catalogue">
            <button
              type="button"
              className="bg-gradient-to-b from-[#4b99ff] to-[#071739] text-white font-bold py-3 px-8 rounded-xl hover:brightness-110 shadow-md transition-all text-sm cursor-pointer"
            >
              {t('catalogue') || 'Catalogue'}
            </button>
          </Link>
          <button
            type="button"
            onClick={() => dispatch(addSampleCompareItems())}
            className="text-sm font-medium text-[#104c9a] hover:text-[#4b99ff] underline underline-offset-4 transition-colors cursor-pointer"
          >
            {isUa ? 'Завантажити приклади для порівняння' : 'Load sample items to compare'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full font-dm animate-fadeIn">
      {/* Top Control Bar */}
      <div className="max-w-[1186px] flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <span className="text-[18px] text-[#071739] font-medium">
            {isUa ? 'Порівняти за' : 'Compare by'}
          </span>
          <div
            role="group"
            aria-label={isUa ? 'Порівняти за' : 'Compare by'}
            className="inline-flex items-center rounded-[10px] bg-[#f4f7fa] p-1 border border-[#e8edf1]"
          >
            <button
              type="button"
              onClick={() => setSortBy('price')}
              aria-pressed={sortBy === 'price'}
              className={`px-4 py-1.5 rounded-[8px] text-[14px] transition-all cursor-pointer ${
                sortBy === 'price'
                  ? 'bg-white text-[#104c9a] font-semibold shadow-sm'
                  : 'text-[#787e86] hover:text-[#071739]'
              }`}
            >
              {isUa ? 'Ціна' : 'Price'}
            </button>
            <button
              type="button"
              onClick={() => setSortBy('rating')}
              aria-pressed={sortBy === 'rating'}
              className={`px-4 py-1.5 rounded-[8px] text-[14px] transition-all cursor-pointer ${
                sortBy === 'rating'
                  ? 'bg-white text-[#104c9a] font-semibold shadow-sm'
                  : 'text-[#787e86] hover:text-[#071739]'
              }`}
            >
              {isUa ? 'Рейтинг' : 'Rating'}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => dispatch(clearCompare())}
          className="text-sm font-medium text-[#787e86] hover:text-[#104c9a] transition-colors cursor-pointer"
        >
          {isUa ? 'Очистити все' : 'Clear all'}
        </button>
      </div>

      {/* Horizontal Product Comparison Cards */}
      <div className="flex flex-col gap-4">
        {compareProducts.map((product) => {
          const isFavorite = favoriteIds.includes(product.id);
          return (
            <div
              key={product.id}
              className="max-w-[1186px] w-full rounded-[16px] bg-white p-4 shadow-sm border border-[#e8edf1] flex flex-col md:flex-row items-center justify-between gap-4"
            >
              {/* Left / Center: Image + Details */}
              <div className="flex flex-col sm:flex-row items-center gap-5 flex-1 w-full min-w-0">
                <Link
                  href={`/product/${product.id}`}
                  className="w-full sm:w-[203px] h-[139px] rounded-[12px] overflow-hidden relative shrink-0 bg-[#f4f7fa] block"
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 203px"
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                <div className="flex flex-col gap-1.5 flex-1 min-w-0 w-full">
                  <Link
                    href={`/product/${product.id}`}
                    className="text-[18px] font-bold text-[#071739] hover:text-[#104c9a] transition-colors line-clamp-2"
                  >
                    {product.title}
                  </Link>

                  <div className="flex items-center gap-2">
                    <StarRating
                      initialRating={Math.round(product.rating || 5)}
                      activeColor="#F59E0B"
                    />
                    {product.reviewsCount > 0 && (
                      <span className="text-xs text-[#787e86]">({product.reviewsCount})</span>
                    )}
                  </div>

                  <p className="text-[14px] text-[#787e86] line-clamp-2 max-w-[475px]">
                    {product.description}
                  </p>

                  <div className="flex items-baseline gap-2.5 mt-0.5">
                    <span className="text-[24px] font-bold text-[#104c9a]">
                      {formatPrice(product.price)} ₴
                    </span>
                    {product.oldPrice && product.oldPrice > product.price && (
                      <span className="text-sm text-[#787e86] line-through">
                        {formatPrice(product.oldPrice)} ₴
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right: Buy CTA + Favorite & Delete icons */}
              <div className="flex flex-col sm:flex-row items-center justify-between md:justify-end gap-4 w-full md:w-auto shrink-0">
                <button
                  type="button"
                  onClick={() => handleBuy(product)}
                  className="w-full sm:w-[133px] h-[40px] rounded-[8px] bg-gradient-to-b from-[#4b99ff] to-[#071739] text-white font-medium text-[15px] hover:brightness-110 transition-all shrink-0 cursor-pointer"
                >
                  {isUa ? 'Купити' : 'Buy'}
                </button>

                <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => dispatch(toggleFavorite(product.id))}
                    aria-label={
                      isFavorite
                        ? isUa
                          ? 'Видалити з обраного'
                          : 'Remove from favorites'
                        : isUa
                        ? 'Додати в обране'
                        : 'Add to favorites'
                    }
                    className="w-10 h-10 rounded-full border border-[#e8edf1] flex items-center justify-center hover:bg-[#f4f7fa] transition-colors cursor-pointer"
                  >
                    {isFavorite ? <FavoriteIcon /> : <FavoriteNotIcon />}
                  </button>

                  <button
                    type="button"
                    onClick={() => dispatch(removeFromCompare(product.id))}
                    aria-label={isUa ? 'Видалити з порівняння' : 'Remove from comparison'}
                    className="w-10 h-10 rounded-full border border-[#e8edf1] text-[#787e86] flex items-center justify-center hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <TrashIcon />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;
