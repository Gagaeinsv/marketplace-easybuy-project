'use client';

import GoogleAuthIcon from '@/components/icons/GoogleAuthIcon';
import FacebookAuthIcon from '@/components/icons/FacebookAuthIcon';
import AppleAuthIcon from '@/components/icons/AppleAuthIcon';
import ArrRAuth from '@/components/icons/ArrRAuth';
import { useLanguage } from '@/context/LanguageContext';

export default function SignInSocials() {
  const { locale } = useLanguage();
  const isUa = locale === 'ua';

  if (process.env.NEXT_PUBLIC_SOCIAL_AUTH_ENABLED !== 'true') {
    return null;
  }

  const providers = [
    { name: 'Google', icon: GoogleAuthIcon },
    { name: 'Facebook', icon: FacebookAuthIcon },
    { name: 'Apple', icon: AppleAuthIcon },
  ];

  return (
    <div className="w-full mt-4">
      <div className="relative flex items-center justify-center h-[24px] mb-[24px]">
        <div className="w-full border-t border-[#e2e2e2]"></div>
        <span className="absolute bg-white px-[12px] font-sans font-normal text-[16px] text-[#787e86]">
          {isUa ? 'Або' : 'Or'}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-[13px] w-full">
        {providers.map((p) => {
          const Icon = p.icon;
          return (
            <button
              key={p.name}
              type="button"
              className="flex items-center justify-between w-full h-[44px] px-[12px] py-[10px] bg-[#e8edf1] rounded-[8px] hover:brightness-95 active:scale-[0.99] transition-all cursor-pointer border-none"
            >
              <div className="flex items-center gap-[8px]">
                <span className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                  <Icon />
                </span>
                <span className="font-dm font-medium text-[14px] leading-[20px] text-[#252a31] whitespace-nowrap">
                  {p.name}
                </span>
              </div>
              <span className="w-[20px] h-[20px] flex items-center justify-center shrink-0">
                <ArrRAuth />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
