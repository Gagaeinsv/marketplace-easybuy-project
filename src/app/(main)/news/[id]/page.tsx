'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { getNewsById, NewsHighlightIcon, newsCategoryTitles } from '@/data/mockNews';

function HighlightCardIcon({ icon }: { icon: NewsHighlightIcon }) {
  const commonProps = {
    className: 'h-8 w-8 text-[#104c9a]',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (icon) {
    case 'gift':
      return (
        <svg {...commonProps}>
          <polyline points="20 12 20 22 4 22 4 12" />
          <rect x="2" y="7" width="20" height="5" />
          <line x1="12" y1="22" x2="12" y2="7" />
          <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
          <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
        </svg>
      );
    case 'discount':
      return (
        <svg {...commonProps}>
          <line x1="19" y1="5" x2="5" y2="19" />
          <circle cx="6.5" cy="6.5" r="2.5" />
          <circle cx="17.5" cy="17.5" r="2.5" />
        </svg>
      );
    case 'planning':
      return (
        <svg {...commonProps}>
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      );
    case 'speed':
      return (
        <svg {...commonProps}>
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'chat':
      return (
        <svg {...commonProps}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...commonProps}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'analytics':
      return (
        <svg {...commonProps}>
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case 'orders':
      return (
        <svg {...commonProps}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      );
    case 'stock':
      return (
        <svg {...commonProps}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      );
    case 'verified':
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 'global':
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    case 'delivery':
      return (
        <svg {...commonProps}>
          <rect x="1" y="3" width="15" height="13" />
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      );
  }
}

export default function NewsDetailPage() {
  const params = useParams();
  const { locale } = useLanguage() as { locale?: 'ua' | 'en' };
  const lang: 'ua' | 'en' = locale === 'ua' ? 'ua' : 'en';

  const rawId = params?.id;
  const articleId = Array.isArray(rawId) ? rawId[0] : rawId ?? '';
  const article = getNewsById(articleId);

  const newsLabel = lang === 'ua' ? 'Новини' : 'News';

  if (!article) {
    return (
      <div className="bg-[#f8fafc] min-h-[70vh] font-dm">
        <div className="max-w-[1680px] mx-auto px-4 md:px-[120px] pt-6">
          <nav aria-label="Breadcrumb" className="text-[14px] text-[#787e86]">
            <Link href="/news" className="hover:text-[#104c9a] transition-colors">
              {newsLabel}
            </Link>
          </nav>
        </div>
        <div className="max-w-[857px] mx-auto px-4 py-16 text-center">
          <h1 className="text-[32px] md:text-[40px] font-oswald text-[#104c9a] mb-4">
            {lang === 'ua' ? 'Новину не знайдено' : 'Article not found'}
          </h1>
          <p className="text-[16px] text-[#4d5664] mb-8">
            {lang === 'ua'
              ? 'Запитана стаття не існує або була переміщена.'
              : 'The requested news article could not be found or may have been moved.'}
          </p>
          <Link
            href="/news"
            className="inline-flex h-[48px] px-8 items-center justify-center rounded-[8px] bg-gradient-to-b from-[#4b99ff] to-[#071739] text-white font-medium transition-all hover:brightness-110"
          >
            {lang === 'ua' ? 'Повернутися до новин' : 'Back to News'}
          </Link>
        </div>
      </div>
    );
  }

  const content = article[lang];
  const categoryLabel = newsCategoryTitles[article.category][lang];

  return (
    <div className="bg-[#f8fafc] min-h-screen font-dm text-[#071739]">
      {/* Breadcrumbs */}
      <div className="max-w-[1680px] mx-auto px-4 md:px-[120px] pt-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[14px] text-[#787e86]"
        >
          <Link href="/news" className="hover:text-[#104c9a] transition-colors font-medium">
            {newsLabel}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#071739] font-medium truncate max-w-full">
            {content.title}
          </span>
        </nav>
      </div>

      {/* Top Article Intro & Sections */}
      <article className="px-4 pb-16">
        <div className="max-w-[857px] mx-auto py-8">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-full bg-[#e8f1ff] px-3.5 py-1 text-[13px] font-semibold text-[#104c9a]">
              {categoryLabel}
            </span>
            <span className="text-[14px] text-[#787e86]">{article.date}</span>
          </div>

          <h1 className="text-[32px] md:text-[40px] font-oswald text-[#104c9a] mb-6 leading-tight">
            {content.title}
          </h1>

          <p className="text-[17px] md:text-[18px] leading-relaxed text-[#071739] mb-8">
            {content.intro}
          </p>

          {content.sections.map((section) => (
            <section key={section.heading} className="mb-8 last:mb-0">
              <h2 className="text-[24px] md:text-[28px] font-oswald text-[#071739] mb-4">
                {section.heading}
              </h2>
              <div className="space-y-4">
                {section.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[16px] leading-relaxed text-[#4d5664]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* 3-Column Highlight Row */}
        <div className="max-w-[1394px] mx-auto my-10">
          <h2 className="text-[24px] md:text-[28px] font-oswald text-[#104c9a] text-center mb-8">
            {content.highlightsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-[16px] bg-white p-6 shadow-sm border border-[#e8edf1] text-center flex flex-col items-center"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f3f8ff]">
                  <HighlightCardIcon icon={item.icon} />
                </div>
                <h3 className="text-[20px] font-bold text-[#071739] mb-2">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#4d5664]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Step-by-Step Guide & Bottom CTA */}
        <div className="max-w-[857px] mx-auto py-8">
          <section className="mb-12">
            <h2 className="text-[24px] md:text-[28px] font-oswald text-[#071739] mb-6">
              {content.stepsTitle}
            </h2>
            <ol className="space-y-4">
              {content.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="flex items-start gap-4 rounded-[16px] bg-white p-5 shadow-sm border border-[#e8edf1]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e8f1ff] text-[16px] font-bold text-[#104c9a]">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-[18px] font-bold text-[#071739] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#4d5664]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Bottom CTA Block */}
          <section className="rounded-[16px] bg-white p-8 md:p-10 shadow-sm border border-[#e8edf1] text-center">
            <h2 className="text-[26px] md:text-[32px] font-oswald text-[#104c9a] mb-3">
              {content.closingTitle}
            </h2>
            <p className="text-[16px] md:text-[18px] text-[#4d5664] mb-7">
              {content.closingText}
            </p>
            <div className="flex justify-center">
              <Link
                href={article.ctaHref}
                className="inline-flex w-[306px] max-w-full h-[48px] items-center justify-center rounded-[8px] bg-gradient-to-b from-[#4b99ff] to-[#071739] text-white font-semibold text-[16px] transition-all hover:brightness-110"
              >
                {content.ctaLabel}
              </Link>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
