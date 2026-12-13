'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { extractUserRoles } from '@/utils/jwtRole';

const PrivateRoute = ({ children, allowedRoles, allowGuest = false }) => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const accessToken = useSelector((state) => state.auth.accessToken);
  const router = useRouter();
  const { t, locale } = useLanguage();
  const isUa = locale === 'ua';

  const [hasCheckedStorage, setHasCheckedStorage] = useState(false);
  const [storedToken, setStoredToken] = useState(null);

  const bypassGuard =
    process.env.NODE_ENV === 'development' ||
    process.env.NEXT_PUBLIC_BYPASS_AUTH_GUARD === 'true';

  useEffect(() => {
    const token =
      typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
    setStoredToken(token);
    setHasCheckedStorage(true);
  }, [isLoggedIn, accessToken]);

  const activeToken = accessToken || storedToken;
  const isAuthenticated = isLoggedIn || Boolean(activeToken);

  useEffect(() => {
    if (
      hasCheckedStorage &&
      !allowGuest &&
      !bypassGuard &&
      !isAuthenticated
    ) {
      router.replace('/login');
    }
  }, [hasCheckedStorage, allowGuest, bypassGuard, isAuthenticated, router]);

  if (!allowGuest && !bypassGuard && (!hasCheckedStorage || !isAuthenticated)) {
    return (
      <div className="min-h-[400px] flex items-center justify-center text-sm font-semibold text-[#104c9a]">
        {t('loading') || (isUa ? 'Завантаження...' : 'Loading...')}
      </div>
    );
  }

  if (
    !bypassGuard &&
    isAuthenticated &&
    Array.isArray(allowedRoles) &&
    allowedRoles.length > 0
  ) {
    const userRoles = extractUserRoles(activeToken);
    const normalizedAllowed = allowedRoles.map((role) =>
      String(role).trim().toUpperCase()
    );

    if (
      userRoles.length > 0 &&
      !userRoles.some((role) => normalizedAllowed.includes(role))
    ) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center px-4 py-12 bg-[#f8f9fb] font-dm">
          <div className="max-w-md w-full bg-white rounded-2xl border border-[#e8edf1] shadow-sm p-8 text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-50 text-red-600 flex items-center justify-center text-xl font-bold">
              403
            </div>
            <h1 className="text-2xl font-bold text-[#104c9a] mb-2">
              {isUa ? 'Доступ заборонено' : 'Access Forbidden'}
            </h1>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              {isUa
                ? 'У вашого облікового запису недостатньо прав для перегляду цієї сторінки. Перейдіть на головну або увійдіть під іншим акаунтом.'
                : 'Your account does not have permission to access this section. Return to the storefront or sign in with a different account.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/"
                className="px-5 py-2.5 rounded-xl bg-[#104c9a] text-white text-sm font-bold hover:bg-blue-800 transition-colors"
              >
                {isUa ? 'На головну' : 'Back to Home'}
              </Link>
              <Link
                href="/login"
                className="px-5 py-2.5 rounded-xl border border-[#104c9a] text-[#104c9a] text-sm font-bold hover:bg-blue-50 transition-colors"
              >
                {isUa ? 'Змінити акаунт' : 'Switch Account'}
              </Link>
            </div>
          </div>
        </div>
      );
    }
  }

  return <>{children}</>;
};

export default PrivateRoute;
