'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import SearchIcon from '@/components/icons/SearchIcon.jsx';
import { useLanguage } from '@/context/LanguageContext';

const SearchBox = () => {
  const { locale, t } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get('search') || '');
  }, [pathname]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/catalogue?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push('/catalogue');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center w-full" role="search">
      <div className="relative flex-grow bg-[#fff9f6] rounded-[4px] md:rounded-l-[8px] md:rounded-r-none h-[28px] md:h-[48px] flex items-center focus-within:[&_input::placeholder]:text-brand-700 focus-within:[&_svg_path]:stroke-brand-700">
        <SearchIcon className="absolute top-1/2 left-[12px] md:left-[16px] -translate-y-1/2 pointer-events-none w-[16px] h-[16px] [&_path]:fill-transparent [&_path]:stroke-[#829cbc] [&_path]:transition-colors" />
        <input
          className="text-[12px] leading-[1.25] w-full h-full py-[6px] pl-[36px] pr-[12px] bg-transparent text-text placeholder:text-[#829cbc] placeholder:transition-colors md:text-[16px] md:py-[12px] md:pl-[48px] md:pr-[16px] outline-none rounded-[4px] md:rounded-none md:rounded-l-[8px]"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={locale === 'ua' ? 'Пошук товарів' : 'Search products'}
          placeholder={
            locale === 'ua'
              ? 'Пошук'
              : 'Search'
          }
        />
      </div>
      <button
        type="submit"
        className="bg-gradient-accent hover:brightness-110
        rounded-l-none
        hidden md:flex items-center justify-center font-medium text-[16px] text-[#fff5ee] rounded-r-[8px]
        px-[16px] py-[7px] h-[48px] w-[104px] cursor-pointer
        transition-all duration-300 shrink-0
      "
      >
        {t('searchButton')}
      </button>
    </form>
  );
};

export default SearchBox;
