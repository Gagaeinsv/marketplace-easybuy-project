'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchProducts } from '@/store/products/operations';
import { resetFilters } from '@/store/filters/slice';
import FiltersPanel from '@/components/filters/FiltersPanel';
import ProductCard from '@/components/product-card/ProductCard';
import { mockProducts } from '@/data/mockProducts';

const EXTRA_SALE_PRODUCTS = [
  {
    id: 'sale-1',
    titleEn: "Women's belted midi trench coat, beige",
    titleUa: 'Жіночий міді-тренч із поясом, бежевий',
    price: 3490,
    oldPrice: 4890,
    brand: 'Zara',
    isOnSale: true,
    rating: 4.9,
    reviewsCount: 42,
    image: '/img/product/woman-rec.png',
    sizes: ['XS', 'S', 'M', 'L'],
    colorIds: ['beige', 'black'],
    material: 'Бавовна (Cotton)',
    section: 'recommendations',
  },
  {
    id: 'sale-2',
    titleEn: "Men's classic wool blend overcoat, dark grey",
    titleUa: 'Чоловіче класичне пальто з вовни, темно-сіре',
    price: 3890,
    oldPrice: 4900,
    brand: 'Mango',
    isOnSale: true,
    rating: 4.8,
    reviewsCount: 27,
    image: '/img/product/man-rec.png',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colorIds: ['grey', 'black'],
    material: 'Вовна (Wool)',
    section: 'recommendations',
  },
  {
    id: 'sale-3',
    titleEn: "Women's silk satin wrap blouse, ivory",
    titleUa: 'Жіноча шовкова блуза на запах, айворі',
    price: 1650,
    oldPrice: 2450,
    brand: 'H&M',
    isOnSale: true,
    rating: 4.7,
    reviewsCount: 19,
    image: '/img/product/woman2-rec.png',
    sizes: ['XS', 'S', 'M'],
    colorIds: ['white', 'beige'],
    material: 'Шовк (Silk)',
    section: 'recommendations',
  },
  {
    id: 'sale-4',
    titleEn: "Kids' lightweight quilted windbreaker, navy",
    titleUa: 'Дитяча легка стьобана вітровка, синя',
    price: 1490,
    oldPrice: 2190,
    brand: 'Adidas',
    isOnSale: true,
    rating: 4.9,
    reviewsCount: 34,
    image: '/img/product/kid-rec.png',
    sizes: ['XS', 'S', 'M'],
    colorIds: ['blue', 'black'],
    material: 'Синтетика (Polyester)',
    section: 'recommendations',
  },
  {
    id: 'sale-5',
    titleEn: 'Puma RS-X cushioned running sneakers',
    titleUa: 'Кросівки Puma RS-X з амортизацією',
    price: 2890,
    oldPrice: 3990,
    brand: 'Puma',
    isOnSale: true,
    rating: 4.8,
    reviewsCount: 51,
    image: '/img/cross puma.png',
    sizes: ['S', 'M', 'L', 'XL'],
    colorIds: ['white', 'blue', 'black'],
    material: 'Синтетика (Polyester)',
    section: 'recommendations',
  },
  {
    id: 'sale-6',
    titleEn: "Women's two-piece summer beachwear set, emerald",
    titleUa: 'Жіночий літній пляжний комплект, смарагдовий',
    price: 1390,
    oldPrice: 1990,
    brand: 'Wild Fable',
    isOnSale: true,
    rating: 4.6,
    reviewsCount: 23,
    image: '/img/product/woman-rec.png',
    sizes: ['XS', 'S', 'M', 'L'],
    colorIds: ['green', 'black'],
    material: 'Синтетика (Polyester)',
    section: 'recommendations',
  },
  {
    id: 'sale-7',
    titleEn: 'Nike Dri-FIT training hoodie, charcoal',
    titleUa: 'Тренувальне худі Nike Dri-FIT, графітове',
    price: 2290,
    oldPrice: 3190,
    brand: 'Nike',
    isOnSale: true,
    rating: 4.9,
    reviewsCount: 64,
    image: '/img/1.jpg',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colorIds: ['black', 'grey'],
    material: 'Бавовна (Cotton)',
    section: 'top',
  },
  {
    id: 'sale-8',
    titleEn: "Levi's 501 relaxed cotton tee pack, black",
    titleUa: "Набір бавовняних футболок Levi's 501, чорні",
    price: 1190,
    oldPrice: 1690,
    brand: "Levi's",
    isOnSale: true,
    rating: 4.9,
    reviewsCount: 47,
    image: '/img/2.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colorIds: ['black', 'white'],
    material: 'Бавовна (Cotton)',
    section: 'top',
  },
  {
    id: 'sale-9',
    titleEn: 'Resort halter swimwear set, coral red',
    titleUa: 'Купальний комплект Resort з завʼязками, червоний',
    price: 1290,
    oldPrice: 1890,
    brand: 'Wild Fable',
    isOnSale: true,
    rating: 4.8,
    reviewsCount: 29,
    image: '/img/product/woman2-rec.png',
    sizes: ['XS', 'S', 'M'],
    colorIds: ['red', 'beige'],
    material: 'Синтетика (Polyester)',
    section: 'top',
  },
  {
    id: 'sale-10',
    titleEn: 'Mango tailored leather-trim blazer, black',
    titleUa: 'Приталений піджак Mango зі шкіряним оздобленням',
    price: 3290,
    oldPrice: 4490,
    brand: 'Mango',
    isOnSale: true,
    rating: 5.0,
    reviewsCount: 38,
    image: '/img/product/woman-rec.png',
    sizes: ['XS', 'S', 'M', 'L'],
    colorIds: ['black', 'beige'],
    material: 'Шкіра (Leather)',
    section: 'top',
  },
  {
    id: 'sale-11',
    titleEn: 'Adidas Essentials fleece tracksuit, navy',
    titleUa: 'Флісовий спортивний костюм Adidas Essentials, синій',
    price: 2690,
    oldPrice: 3690,
    brand: 'Adidas',
    isOnSale: true,
    rating: 4.9,
    reviewsCount: 55,
    image: '/img/product/man-rec.png',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colorIds: ['blue', 'grey'],
    material: 'Бавовна (Cotton)',
    section: 'top',
  },
  {
    id: 'sale-12',
    titleEn: 'Zara pleated satin evening dress, burgundy',
    titleUa: 'Плісирована сатинова вечірня сукня Zara, бордова',
    price: 2990,
    oldPrice: 4190,
    brand: 'Zara',
    isOnSale: true,
    rating: 4.8,
    reviewsCount: 21,
    image: '/img/3.jpg',
    sizes: ['XS', 'S', 'M', 'L'],
    colorIds: ['red', 'black'],
    material: 'Шовк (Silk)',
    section: 'top',
  },
  {
    id: 'sale-13',
    titleEn: 'A New Day merino knit cardigan, cream',
    titleUa: 'Кардиган A New Day з мериносової вовни, кремовий',
    price: 1790,
    oldPrice: 2590,
    brand: 'A New Day',
    isOnSale: true,
    rating: 4.7,
    reviewsCount: 16,
    image: '/img/product/woman2-rec.png',
    sizes: ['S', 'M', 'L', 'XL'],
    colorIds: ['beige', 'white'],
    material: 'Вовна (Wool)',
    section: 'top',
  },
];

function normalizeMockProducts(locale) {
  const fromSharedMock = (mockProducts || []).map((item, idx) => ({
    id: item.id,
    title: item.title,
    price: Number(item.price) || 0,
    oldPrice: Number(item.oldPrice) || Number(item.price) + 20,
    brand: item.brand === 'Stuff' ? 'Nike' : item.brand || 'EasyBuy',
    isOnSale: true,
    rating: item.rating || 4.5,
    reviewsCount: item.reviewsCount || 10,
    image: item.image,
    sizes: ['S', 'M', 'L', 'XL'],
    colorIds: idx === 2 ? ['red', 'black'] : ['black', 'grey'],
    material: 'Бавовна (Cotton)',
    section: idx < 2 ? 'recommendations' : 'top',
  }));

  const fromExtra = EXTRA_SALE_PRODUCTS.map((item) => ({
    ...item,
    title: locale === 'ua' ? item.titleUa : item.titleEn,
  }));

  return [...fromSharedMock, ...fromExtra];
}

export default function SalePage() {
  const { locale } = useLanguage();
  const isUa = locale === 'ua';
  const dispatch = useAppDispatch();
  const { items: apiProducts } = useAppSelector((state) => state.products);
  const filters = useAppSelector((state) => state.filters);

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [recVisibleCount, setRecVisibleCount] = useState(8);
  const [topVisibleCount, setTopVisibleCount] = useState(8);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const allSaleProducts = useMemo(() => {
    const baseProducts = normalizeMockProducts(locale);

    const discountedApiProducts = (apiProducts || [])
      .filter(
        (item) =>
          item.discountStatus === 'ACTIVE' ||
          (typeof item.discountValue === 'number' && item.discountValue > 0)
      )
      .map((item, index) => {
        const discount = item.discountValue || 15;
        return {
          id: item.id,
          title: item.name,
          price: item.price,
          oldPrice: item.price + discount,
          brand: 'EasyBuy',
          isOnSale: true,
          rating: item.rating || 4.8,
          reviewsCount: item.reviewsCount || 12,
          image: item.mainImageUrl || '/img/1.jpg',
          sizes: ['XS', 'S', 'M', 'L', 'XL'],
          colorIds: ['black', 'blue'],
          material: 'Бавовна (Cotton)',
          section: index % 2 === 0 ? 'recommendations' : 'top',
        };
      })
      .filter((product) => product.oldPrice && product.oldPrice > product.price);

    if (discountedApiProducts.length > 0) {
      return discountedApiProducts;
    }

    return baseProducts.filter(
      (product) => product.oldPrice && product.oldPrice > product.price
    );
  }, [apiProducts, locale]);

  const filteredSaleProducts = useMemo(() => {
    return allSaleProducts.filter((product) => {
      if (product.price < filters.price.min || product.price > filters.price.max) {
        return false;
      }
      if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
        return false;
      }
      if (
        filters.sizes.length > 0 &&
        !product.sizes?.some((size) => filters.sizes.includes(size))
      ) {
        return false;
      }
      if (
        filters.colors.length > 0 &&
        !product.colorIds?.some((color) => filters.colors.includes(color))
      ) {
        return false;
      }
      if (
        filters.materials.length > 0 &&
        !filters.materials.includes(product.material)
      ) {
        return false;
      }
      if (filters.rating !== null && (product.rating || 0) < filters.rating) {
        return false;
      }
      return true;
    });
  }, [allSaleProducts, filters]);

  const recommendedProducts = useMemo(() => {
    const primary = filteredSaleProducts.filter((p) => p.section === 'recommendations');
    const secondary = filteredSaleProducts.filter((p) => p.section !== 'recommendations');
    return [...primary, ...secondary];
  }, [filteredSaleProducts]);

  const topProducts = useMemo(() => {
    return [...filteredSaleProducts].sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }, [filteredSaleProducts]);

  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.sizes.length > 0 ||
    filters.colors.length > 0 ||
    filters.materials.length > 0 ||
    filters.rating !== null ||
    filters.price.min > 0 ||
    filters.price.max < 10000;

  const visibleRecommendations = recommendedProducts.slice(0, recVisibleCount);
  const visibleTopProducts = topProducts.slice(0, topVisibleCount);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#f8f9fb] min-h-screen relative">
      {/* Top Promotional Banner Strip */}
      <div className="w-full min-h-[60px] bg-[#e8edf1] text-[#104c9a] flex items-center justify-center px-4 py-3 font-dm text-[16px] md:text-[20px] font-medium text-center">
        {isUa
          ? 'Сезонні знижки від перевірених брендів — до -40%'
          : 'Seasonal discounts from verified brands — up to 40% off'}
      </div>

      {/* Main Content Layout */}
      <div className="max-w-[1680px] mx-auto px-4 md:px-[60px] py-8 flex flex-col lg:flex-row gap-8 font-dm">
        {/* Left Sidebar */}
        <div className="w-full lg:w-[396px] shrink-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[24px] md:text-[28px] font-oswald text-[#071739] mb-4 lg:mb-0">
              {isUa ? 'Фільтри' : 'Filters'}
            </h2>

            {/* Mobile Filter Drawer Toggle Button (<lg) */}
            <button
              type="button"
              onClick={() => setIsMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#e8edf1] shadow-sm text-[#104c9a] font-medium text-sm hover:bg-[#f0f5fc] transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                />
              </svg>
              <span>{isUa ? 'Відкрити фільтри' : 'Open filters'}</span>
            </button>
          </div>

          {/* Desktop Sidebar Panel */}
          <div className="hidden lg:block mt-4">
            <FiltersPanel />
          </div>
        </div>

        {/* Mobile Filter Drawer */}
        {isMobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
              onClick={() => setIsMobileFiltersOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-10 w-full max-w-[396px] h-full overflow-y-auto bg-[#f8f9fb] p-4 shadow-2xl">
              <FiltersPanel onClose={() => setIsMobileFiltersOpen(false)} />
            </div>
          </div>
        )}

        {/* Right Content Area */}
        <div className="flex-1 min-w-0">
          {filteredSaleProducts.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-[#e8edf1] shadow-sm flex flex-col items-center">
              <p className="text-[20px] font-semibold text-[#071739] mb-2">
                {isUa
                  ? 'За обраними фільтрами акційних товарів не знайдено'
                  : 'No discounted products match your filters'}
              </p>
              <p className="text-sm text-[#787e86] mb-6">
                {isUa
                  ? 'Спробуйте змінити параметри фільтрації або скинути їх.'
                  : 'Try adjusting or resetting your active filters.'}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => dispatch(resetFilters())}
                  className="px-6 py-2.5 bg-[#104c9a] text-white font-semibold rounded-xl text-sm hover:brightness-110 transition-all cursor-pointer"
                >
                  {isUa ? 'Скинути фільтри' : 'Reset filters'}
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Section 1: Recommendations based on your views */}
              <section aria-labelledby="sale-recommendations-heading">
                <h1
                  id="sale-recommendations-heading"
                  className="text-[28px] md:text-[36px] font-oswald font-light text-[#071739] mb-6"
                >
                  {isUa
                    ? 'Рекомендації на основі ваших переглядів'
                    : 'Recommendations based on your views'}
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                  {visibleRecommendations.map((product) => (
                    <ProductCard
                      key={`rec-${product.id}`}
                      id={product.id}
                      isOnSale={product.isOnSale}
                      image={product.image}
                      title={product.title}
                      brand={product.brand}
                      price={product.price}
                      oldPrice={product.oldPrice}
                    />
                  ))}
                </div>

                <div className="mt-6 flex justify-end">
                  {recommendedProducts.length > recVisibleCount ? (
                    <button
                      type="button"
                      onClick={() => setRecVisibleCount((prev) => prev + 4)}
                      className="inline-flex items-center gap-2 text-[#104c9a] hover:text-[#071739] font-medium text-[16px] transition-colors cursor-pointer"
                    >
                      <span>{isUa ? 'Показати ще' : 'Show more'}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  ) : (
                    <Link
                      href="/catalogue"
                      className="inline-flex items-center gap-2 text-[#104c9a] hover:text-[#071739] font-medium text-[16px] transition-colors"
                    >
                      <span>{isUa ? 'Показати ще' : 'Show more'}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </section>

              {/* Section 2: TOP products */}
              <section aria-labelledby="sale-top-products-heading">
                <h2
                  id="sale-top-products-heading"
                  className="text-[28px] md:text-[36px] font-oswald font-light text-[#071739] mt-12 mb-6"
                >
                  {isUa ? 'ТОП товари' : 'TOP products'}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                  {visibleTopProducts.map((product) => (
                    <ProductCard
                      key={`top-${product.id}`}
                      id={product.id}
                      isOnSale={product.isOnSale}
                      image={product.image}
                      title={product.title}
                      brand={product.brand}
                      price={product.price}
                      oldPrice={product.oldPrice}
                    />
                  ))}
                </div>

                <div className="mt-6 flex justify-end">
                  {topProducts.length > topVisibleCount ? (
                    <button
                      type="button"
                      onClick={() => setTopVisibleCount((prev) => prev + 4)}
                      className="inline-flex items-center gap-2 text-[#104c9a] hover:text-[#071739] font-medium text-[16px] transition-colors cursor-pointer"
                    >
                      <span>{isUa ? 'Показати ще' : 'Show more'}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  ) : (
                    <Link
                      href="/catalogue"
                      className="inline-flex items-center gap-2 text-[#104c9a] hover:text-[#071739] font-medium text-[16px] transition-colors"
                    >
                      <span>{isUa ? 'Показати ще' : 'Show more'}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </section>
            </>
          )}
        </div>
      </div>

      {/* Floating Scroll-to-Top Button */}
      <button
        type="button"
        onClick={handleScrollToTop}
        aria-label={isUa ? 'Вгору' : 'Scroll to top'}
        title={isUa ? 'Вгору' : 'Up'}
        className="fixed bottom-6 right-6 z-40 w-[56px] h-[56px] rounded-full bg-white shadow-md border border-[#e8edf1] flex items-center justify-center text-[#104c9a] hover:bg-[#f0f5fc] transition-colors cursor-pointer"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 15l7-7 7 7"
          />
        </svg>
      </button>
    </div>
  );
}
