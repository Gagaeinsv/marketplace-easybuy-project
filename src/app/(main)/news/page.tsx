'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import {
  getNewsByCategory,
  newsCategoryTitles,
  NewsArticle,
  NewsCategory,
} from '@/data/mockNews';

function NewsCardArtwork({ article }: { article: NewsArticle }) {
  return (
    <div
      className="relative mb-5 flex h-[156px] w-full items-center justify-between overflow-hidden rounded-[12px] px-6 py-5"
      style={{
        background: `linear-gradient(135deg, #f3f8ff 0%, #e4effd 60%, ${article.accentColor}22 100%)`,
      }}
    >
      <div className="z-10 flex flex-col gap-2">
        <span className="inline-flex w-fit items-center rounded-full bg-white/90 px-3 py-1 text-[12px] font-semibold text-[#104c9a] shadow-xs">
          {article.date}
        </span>
        <span className="text-[13px] font-medium text-[#4d5664]">EasyBuy News</span>
      </div>

      <div
        className="z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm"
        aria-hidden="true"
      >
        {article.id === 'wishlist-feature' && (
          <svg className="h-8 w-8 text-[#4b99ff]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        )}
        {article.id === 'mobile-app' && (
          <svg
            className="h-8 w-8 text-[#104c9a]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
            <line x1="12" y1="18" x2="12.01" y2="18" />
          </svg>
        )}
        {article.id === 'seller-account-update' && (
          <svg
            className="h-8 w-8 text-[#071739]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
        )}
        {article.id === 'brand-collaboration' && (
          <svg
            className="h-8 w-8 text-[#4b99ff]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        )}
        {article.id === 'ukrainian-brands-support' && (
          <svg
            className="h-8 w-8 text-[#104c9a]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        )}
        {article.id === 'logistics-partnership' && (
          <svg
            className="h-8 w-8 text-[#071739]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="1" y="3" width="15" height="13" />
            <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
            <circle cx="5.5" cy="18.5" r="2.5" />
            <circle cx="18.5" cy="18.5" r="2.5" />
          </svg>
        )}
      </div>

      <div
        className="pointer-events-none absolute -right-8 -bottom-8 h-32 w-32 rounded-full opacity-20"
        style={{ backgroundColor: article.accentColor }}
      />
    </div>
  );
}

function NewsSectionCarousel({
  category,
  lang,
}: {
  category: NewsCategory;
  lang: 'ua' | 'en';
}) {
  const articles = getNewsByCategory(category);
  const [startIndex, setStartIndex] = useState(0);

  const visibleArticles =
    articles.length > 0
      ? articles.map((_, idx) => articles[(startIndex + idx) % articles.length])
      : [];

  const handlePrev = () => {
    if (articles.length === 0) return;
    setStartIndex((prev) => (prev - 1 + articles.length) % articles.length);
  };

  const handleNext = () => {
    if (articles.length === 0) return;
    setStartIndex((prev) => (prev + 1) % articles.length);
  };

  const sectionTitle = newsCategoryTitles[category][lang];
  const readMoreLabel = lang === 'ua' ? 'Читати далі' : 'Read more';

  return (
    <section className="mb-16 last:mb-0">
      <h2 className="text-[28px] md:text-[36px] font-oswald text-[#104c9a] text-center mb-10 leading-tight">
        {sectionTitle}
      </h2>

      <div className="relative flex items-center">
        <button
          type="button"
          onClick={handlePrev}
          aria-label={lang === 'ua' ? 'Попередні новини' : 'Previous news'}
          className="hidden lg:flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#e8edf1] bg-white text-[#104c9a] shadow-sm transition-all hover:border-[#4b99ff] hover:bg-[#f3f8ff] mr-4 cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="20"
            fill="none"
            viewBox="0 0 14 24"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M10.666.852.847 10.748a1.78 1.78 0 0 0 0 2.505l9.819 9.896a1.75 1.75 0 0 0 1.914.384 1.76 1.76 0 0 0 .79-.652 1.8 1.8 0 0 0 .295-.984V2.105a1.8 1.8 0 0 0-.296-.984 1.76 1.76 0 0 0-.789-.652 1.745 1.745 0 0 0-1.914.383"
            />
          </svg>
        </button>

        <div className="grid flex-1 grid-cols-1 md:grid-cols-3 gap-8">
          {visibleArticles.map((article) => {
            const content = article[lang];
            return (
              <article
                key={article.id}
                className="min-h-[480px] rounded-[16px] bg-white p-7 shadow-sm border border-[#e8edf1] flex flex-col justify-between transition-shadow hover:shadow-md"
              >
                <div>
                  <NewsCardArtwork article={article} />
                  <span className="mb-2 inline-block text-[12px] font-semibold uppercase tracking-wider text-[#4b99ff]">
                    {content.badge}
                  </span>
                  <h3 className="mb-3 text-[20px] md:text-[22px] font-bold leading-snug text-[#071739]">
                    {content.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#4d5664]">
                    {content.excerpt}
                  </p>
                </div>

                <div className="pt-6">
                  <Link
                    href={`/news/${article.id}`}
                    className="inline-flex h-[44px] w-full items-center justify-center rounded-[8px] border border-[#104c9a] text-[15px] font-semibold text-[#104c9a] transition-all hover:bg-gradient-to-b hover:from-[#4b99ff] hover:to-[#071739] hover:border-transparent hover:text-white"
                  >
                    {readMoreLabel}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label={lang === 'ua' ? 'Наступні новини' : 'Next news'}
          className="hidden lg:flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#e8edf1] bg-white text-[#104c9a] shadow-sm transition-all hover:border-[#4b99ff] hover:bg-[#f3f8ff] ml-4 cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="20"
            fill="none"
            viewBox="0 0 14 24"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="m3.334 23.148 9.819-9.896a1.78 1.78 0 0 0 0-2.505L3.334.852A1.75 1.75 0 0 0 1.42.468a1.76 1.76 0 0 0-.789.652 1.8 1.8 0 0 0-.296.984v19.791c0 .35.103.693.296.984s.468.518.79.652a1.745 1.745 0 0 0 1.914-.383"
            />
          </svg>
        </button>
      </div>

      {/* Mobile / Tablet Pagination Controls */}
      <div className="mt-6 flex items-center justify-center gap-4 lg:hidden">
        <button
          type="button"
          onClick={handlePrev}
          aria-label={lang === 'ua' ? 'Попередні новини' : 'Previous news'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e8edf1] bg-white text-[#104c9a] shadow-xs cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="10"
            height="16"
            fill="none"
            viewBox="0 0 14 24"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M10.666.852.847 10.748a1.78 1.78 0 0 0 0 2.505l9.819 9.896a1.75 1.75 0 0 0 1.914.384 1.76 1.76 0 0 0 .79-.652 1.8 1.8 0 0 0 .295-.984V2.105a1.8 1.8 0 0 0-.296-.984 1.76 1.76 0 0 0-.789-.652 1.745 1.745 0 0 0-1.914.383"
            />
          </svg>
        </button>
        <div className="flex items-center gap-2">
          {articles.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setStartIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                startIndex === idx ? 'w-6 bg-[#104c9a]' : 'w-2.5 bg-[#d5dde6]'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={handleNext}
          aria-label={lang === 'ua' ? 'Наступні новини' : 'Next news'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e8edf1] bg-white text-[#104c9a] shadow-xs cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="10"
            height="16"
            fill="none"
            viewBox="0 0 14 24"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="m3.334 23.148 9.819-9.896a1.78 1.78 0 0 0 0-2.505L3.334.852A1.75 1.75 0 0 0 1.42.468a1.76 1.76 0 0 0-.789.652 1.8 1.8 0 0 0-.296.984v19.791c0 .35.103.693.296.984s.468.518.79.652a1.745 1.745 0 0 0 1.914-.383"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}

export default function NewsPage() {
  const { locale } = useLanguage() as { locale?: 'ua' | 'en' };
  const lang: 'ua' | 'en' = locale === 'ua' ? 'ua' : 'en';

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      <div className="max-w-[1680px] mx-auto px-4 md:px-[80px] xl:px-[120px] py-10 font-dm">
        <NewsSectionCarousel category="features" lang={lang} />
        <NewsSectionCarousel category="partners" lang={lang} />
      </div>
    </div>
  );
}
