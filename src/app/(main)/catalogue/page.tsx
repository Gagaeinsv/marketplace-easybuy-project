'use client';

import { useEffect, useState, useRef, useMemo, Suspense } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchProducts } from '@/store/products/operations';
import {
  setPriceRange,
  toggleBrand,
  toggleSize,
  toggleColor,
  toggleOnlyDiscount,
  setSort,
  resetFilters,
} from '@/store/filters/slice';
import ProductGrid from '@/components/product-grid/ProductGrid';
import FilterPillsBar from '@/components/filters/FilterPillsBar';
import { useLanguage } from '@/context/LanguageContext';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import Link from 'next/link';
import { catalogData } from '@/data/catalogData';
import { catalogTranslations } from '@/data/catalogTranslations';
import { ANALYTICS_EVENTS, trackEvent } from '@/lib/analytics';

interface CatalogNode {
  id: string;
  label: string;
  children?: CatalogNode[];
}

function findCategoryTrail(nodes: CatalogNode[], targetId: string): CatalogNode[] {
  for (const node of nodes) {
    if (node.id === targetId) {
      return [node];
    }
    if (node.children && node.children.length > 0) {
      const subTrail = findCategoryTrail(node.children, targetId);
      if (subTrail.length > 0) {
        return [node, ...subTrail];
      }
    }
  }
  return [];
}

export default function CataloguePageWrapper({
  initialCategoryId,
}: {
  initialCategoryId?: string;
} = {}) {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-center text-[#104c9a] font-bold">Завантаження каталогу...</div>
      }
    >
      <CataloguePage initialCategoryId={initialCategoryId} />
    </Suspense>
  );
}

function CataloguePage({ initialCategoryId }: { initialCategoryId?: string }) {
  const dispatch = useAppDispatch();
  const { items: products, isLoading, error } = useAppSelector((state) => state.products);
  const filters = useAppSelector((state) => state.filters);
  const { locale, t } = useLanguage();
  const isUa = locale === 'ua';

  const [currentPage, setCurrentPage] = useState(1);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isInitialized = useRef(false);

  const activeCategoryId = initialCategoryId || searchParams?.get('category') || '';
  const searchQuery = (searchParams?.get('search') || '').trim();

  const categoryTrail = useMemo(() => {
    if (!activeCategoryId) return [];
    return findCategoryTrail(catalogData as CatalogNode[], activeCategoryId);
  }, [activeCategoryId]);

  const getCategoryLabel = (label: string) => {
    if (isUa) {
      return (catalogTranslations as Record<string, string>)[label] || label;
    }
    return label;
  };

  // Load initial filters from URL on mount
  useEffect(() => {
    if (!isInitialized.current) {
      const min = parseInt(searchParams?.get('minPrice') || '0');
      const max = parseInt(searchParams?.get('maxPrice') || '10000');
      if (min !== 0 || max !== 10000) dispatch(setPriceRange({ min, max }));
      isInitialized.current = true;
    }
  }, [searchParams, dispatch]);

  useEffect(() => {
    const queryParams: Record<string, string> = {};
    const urlCategory = searchParams?.get('category');
    if (urlCategory) queryParams.category = urlCategory;
    if (searchQuery) queryParams.search = searchQuery;
    if (filters.brands.length) queryParams.brands = filters.brands.join(',');
    if (filters.sizes.length) queryParams.sizes = filters.sizes.join(',');
    if (filters.colors.length) queryParams.colors = filters.colors.join(',');
    if (filters.price.min > 0) queryParams.minPrice = filters.price.min.toString();
    if (filters.price.max < 10000) queryParams.maxPrice = filters.price.max.toString();
    if (filters.sort && filters.sort !== 'newest') queryParams.sort = filters.sort;

    dispatch(fetchProducts(queryParams));

    if (isInitialized.current) {
      const params = new URLSearchParams(queryParams);
      const queryStr = params.toString();
      router.replace(queryStr ? `${pathname}?${queryStr}` : pathname, { scroll: false });
    }
  }, [dispatch, filters, pathname, router, searchParams, searchQuery]);

  // Client-side filtering logic
  let filteredProducts = products.filter((product) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchesName = product.name?.toLowerCase().includes(q);
      const matchesDesc = product.description?.toLowerCase().includes(q);
      const matchesArt = product.art?.toLowerCase().includes(q);
      if (!matchesName && !matchesDesc && !matchesArt) {
        return false;
      }
    }
    if (product.price < filters.price.min || product.price > filters.price.max) {
      return false;
    }
    if (filters.onlyDiscount && product.discountStatus !== 'ACTIVE' && !product.discountValue) {
      return false;
    }
    if (filters.rating && (product.rating || 5) < filters.rating) {
      return false;
    }
    return true;
  });

  // Client-side sorting logic
  filteredProducts = [...filteredProducts].sort((a, b) => {
    if (filters.sort === 'price_asc') return a.price - b.price;
    if (filters.sort === 'price_desc') return b.price - a.price;
    if (filters.sort === 'popular') return (b.rating || 0) - (a.rating || 0);
    return 0;
  });

  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.sizes.length > 0 ||
    filters.colors.length > 0 ||
    filters.materials.length > 0 ||
    filters.onlyDiscount ||
    filters.rating !== null ||
    filters.price.min > 0 ||
    filters.price.max < 10000;

  const activeFiltersCount =
    filters.brands.length +
    filters.sizes.length +
    filters.colors.length +
    filters.materials.length +
    (filters.onlyDiscount ? 1 : 0) +
    (filters.rating !== null ? 1 : 0) +
    (filters.price.min > 0 || filters.price.max < 10000 ? 1 : 0);

  const lastTrackedViewRef = useRef('');
  const lastTrackedSearchRef = useRef('');

  useEffect(() => {
    if (isLoading) return;
    const signature = `${activeCategoryId}|${activeFiltersCount}|${filteredProducts.length}|${locale}`;
    if (lastTrackedViewRef.current !== signature) {
      lastTrackedViewRef.current = signature;
      trackEvent(ANALYTICS_EVENTS.CATALOGUE_VIEWED, {
        category_id: activeCategoryId || 'all',
        filters_count: activeFiltersCount,
        results_count: filteredProducts.length,
        lang: locale,
      });
    }
  }, [isLoading, activeCategoryId, activeFiltersCount, filteredProducts.length, locale]);

  useEffect(() => {
    if (isLoading || !searchQuery) return;
    const signature = `${searchQuery}|${filteredProducts.length}`;
    if (lastTrackedSearchRef.current !== signature) {
      lastTrackedSearchRef.current = signature;
      trackEvent(ANALYTICS_EVENTS.SEARCH_PERFORMED, {
        query: searchQuery,
        results_count: filteredProducts.length,
        is_zero_results: filteredProducts.length === 0,
      });
    }
  }, [isLoading, searchQuery, filteredProducts.length]);

  const handleClearSearch = () => {
    const params = new URLSearchParams(searchParams?.toString() || '');
    params.delete('search');
    const queryStr = params.toString();
    router.replace(queryStr ? `${pathname}?${queryStr}` : pathname, { scroll: false });
  };

  const handleResetAll = () => {
    dispatch(resetFilters());
    if (searchQuery) {
      handleClearSearch();
    }
  };

  const activeLeafCategory =
    categoryTrail.length > 0 ? categoryTrail[categoryTrail.length - 1] : null;

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-16">
      {/* Top Filter Bar Strip */}
      <div className="bg-[#E9EEF4] border-b border-gray-200 py-3 mb-8">
        <div className="container mx-auto px-4 max-w-[1440px] flex flex-col gap-3">
          {/* Row 1: Breadcrumbs, Sort, and Subscribe */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            {/* Breadcrumbs */}
            <nav className="flex flex-wrap items-center gap-2 text-xs text-gray-600 font-normal">
              <Link href="/" className="hover:text-[#104c9a]">
                {t('home') || (isUa ? 'Головна' : 'Home')}
              </Link>
              <span>/</span>
              {categoryTrail.length === 0 ? (
                <span className="font-semibold text-gray-800">
                  {t('catalogue') || (isUa ? 'Каталог' : 'Catalogue')}
                </span>
              ) : (
                <>
                  <Link href="/catalogue" className="hover:text-[#104c9a]">
                    {t('catalogue') || (isUa ? 'Каталог' : 'Catalogue')}
                  </Link>
                  {categoryTrail.map((cat, idx) => {
                    const isLast = idx === categoryTrail.length - 1;
                    return (
                      <span key={cat.id} className="inline-flex items-center gap-2">
                        <span>/</span>
                        {isLast ? (
                          <span className="font-semibold text-gray-800">
                            {getCategoryLabel(cat.label)}
                          </span>
                        ) : (
                          <Link href={`/category/${cat.id}`} className="hover:text-[#104c9a]">
                            {getCategoryLabel(cat.label)}
                          </Link>
                        )}
                      </span>
                    );
                  })}
                </>
              )}
            </nav>

            {/* Right Controls: Sort & Subscribe */}
            <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
              {/* Sort Control */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-600 flex items-center gap-1 font-medium">
                  <svg
                    className="w-4 h-4 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
                    />
                  </svg>
                  {t('sortBy') || (isUa ? 'Сортувати за:' : 'Sort by:')}
                </span>
                <select
                  value={filters.sort}
                  onChange={(e) => dispatch(setSort(e.target.value as any))}
                  className="bg-transparent border-none text-xs font-bold text-gray-800 cursor-pointer focus:outline-none hover:text-[#104c9a]"
                >
                  <option value="popular">
                    {t('sortPopular') || (isUa ? 'За популярністю' : 'Popular')}
                  </option>
                  <option value="newest">
                    {t('sortNewest') || (isUa ? 'Новинки' : 'Newest')}
                  </option>
                  <option value="price_asc">
                    {t('sortPriceAsc') || (isUa ? 'Від дешевих' : 'Price: Low to High')}
                  </option>
                  <option value="price_desc">
                    {t('sortPriceDesc') || (isUa ? 'Від дорогих' : 'Price: High to Low')}
                  </option>
                </select>
              </div>

              {/* Subscribe Button */}
              <button
                onClick={() => setIsSubscribed(!isSubscribed)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                  isSubscribed
                    ? 'bg-[#104c9a] text-white border-[#104c9a]'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-[#104c9a] hover:text-[#104c9a]'
                }`}
              >
                <svg
                  className={`w-4 h-4 ${isSubscribed ? 'fill-white' : 'fill-none'}`}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                <span>
                  {isSubscribed
                    ? t('subscribedToSearch') || (isUa ? 'Ви підписані' : 'Subscribed')
                    : t('subscribeToSearch') ||
                      (isUa ? 'Підписатися на пошук' : 'Subscribe to search')}
                </span>
              </button>
            </div>
          </div>

          {/* Row 2: Horizontal Filter Pills Bar */}
          <FilterPillsBar />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="container mx-auto px-4 max-w-[1440px]">
        {/* Category Header if a specific category/subcategory was selected */}
        {activeLeafCategory && (
          <div className="flex items-center justify-between mb-6 bg-white px-5 py-4 rounded-xl border border-gray-200 shadow-xs">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#104c9a]">
                {getCategoryLabel(activeLeafCategory.label)}
              </h1>
              <p className="text-xs text-gray-500 mt-0.5">
                {categoryTrail.map((c) => getCategoryLabel(c.label)).join(' • ')}
              </p>
            </div>
            <Link
              href="/catalogue"
              className="text-xs font-semibold text-[#2080c0] hover:text-[#104c9a] underline"
            >
              {isUa ? 'Усі категорії' : 'All categories'}
            </Link>
          </div>
        )}

        {/* Active Filter Chips */}
        {(hasActiveFilters || Boolean(searchQuery)) && (
          <div className="flex flex-wrap items-center gap-2 mb-6 bg-white p-3 rounded-xl border border-gray-200 shadow-xs">
            <span className="text-xs font-bold text-gray-500 mr-2">
              {t('selectedFilters') || (isUa ? 'Обрані фільтри:' : 'Selected filters:')}
            </span>
            {searchQuery && (
              <span
                onClick={handleClearSearch}
                className="bg-blue-50 text-[#104c9a] border border-blue-200 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 cursor-pointer hover:bg-blue-100"
              >
                {isUa ? 'Пошук' : 'Search'}: &ldquo;{searchQuery}&rdquo; <span className="font-bold">✕</span>
              </span>
            )}
            {(filters.price.min > 0 || filters.price.max < 10000) && (
              <span
                onClick={() => dispatch(setPriceRange({ min: 0, max: 10000 }))}
                className="bg-blue-50 text-[#104c9a] border border-blue-200 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 cursor-pointer hover:bg-blue-100"
              >
                {t('price') || (isUa ? 'Ціна' : 'Price')}: {filters.price.min} -{' '}
                {filters.price.max} ₴ <span className="font-bold">✕</span>
              </span>
            )}
            {filters.brands.map((b) => (
              <span
                key={b}
                onClick={() => dispatch(toggleBrand(b))}
                className="bg-gray-100 text-gray-800 border border-gray-300 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 cursor-pointer hover:bg-gray-200"
              >
                {b} <span className="font-bold">✕</span>
              </span>
            ))}
            {filters.sizes.map((s) => (
              <span
                key={s}
                onClick={() => dispatch(toggleSize(s))}
                className="bg-gray-100 text-gray-800 border border-gray-300 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 cursor-pointer hover:bg-gray-200"
              >
                {t('size') || (isUa ? 'Розмір' : 'Size')}: {s}{' '}
                <span className="font-bold">✕</span>
              </span>
            ))}
            {filters.colors.map((c) => (
              <span
                key={c}
                onClick={() => dispatch(toggleColor(c))}
                className="bg-gray-100 text-gray-800 border border-gray-300 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 cursor-pointer hover:bg-gray-200"
              >
                {t('color') || (isUa ? 'Колір' : 'Color')}: {c}{' '}
                <span className="font-bold">✕</span>
              </span>
            ))}
            {filters.onlyDiscount && (
              <span
                onClick={() => dispatch(toggleOnlyDiscount())}
                className="bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 cursor-pointer hover:bg-amber-100"
              >
                {t('discount') || (isUa ? 'Знижка' : 'Discount')} 🏷️{' '}
                <span className="font-bold">✕</span>
              </span>
            )}
            <button
              onClick={handleResetAll}
              className="text-xs text-red-500 font-bold hover:underline ml-auto"
            >
              {t('resetAll') || (isUa ? 'Скинути все' : 'Reset all')}
            </button>
          </div>
        )}

        {/* 5-Column Product Grid */}
        <main className="w-full flex flex-col gap-8">
          {error && (
            <div className="bg-red-50 text-red-500 p-4 rounded-xl border border-red-200 text-sm">
              {isUa ? 'Помилка завантаження товарів:' : 'Error loading products:'} {error}
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl p-16 text-center border border-gray-200 shadow-sm flex flex-col items-center">
              <div className="text-4xl mb-3">🔍</div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">
                {t('noProductsFound') || (isUa ? 'Товарів не знайдено' : 'No products found')}
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                {t('tryResettingFilters') ||
                  (isUa
                    ? 'Спробуйте змінити або скинути обрані фільтри'
                    : 'Try changing or resetting your selected filters')}
              </p>
              <button
                onClick={handleResetAll}
                className="px-6 py-2.5 bg-[#104c9a] text-white font-bold rounded-xl text-xs hover:brightness-110 shadow-md"
              >
                {t('resetAll') || (isUa ? 'Скинути всі фільтри' : 'Reset all filters')}
              </button>
            </div>
          ) : (
            <>
              {/* Product Grid */}
              <ProductGrid products={filteredProducts} isLoading={isLoading} />

              {/* Centered Pagination < 1 2 3 4 5 > */}
              <div className="flex justify-center items-center gap-2 py-8">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors text-sm"
                >
                  ‹
                </button>
                {[1, 2, 3, 4, 5].map((pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-8 h-8 rounded-lg text-xs font-medium transition-all border ${
                      currentPage === pageNum
                        ? 'bg-white text-gray-900 border-gray-400 font-bold shadow-sm'
                        : 'bg-transparent text-gray-600 border-transparent hover:bg-gray-200'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, 5))}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors text-sm"
                >
                  ›
                </button>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
