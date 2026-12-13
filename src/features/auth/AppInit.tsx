'use client';

import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { resetAuthState, setAccessToken } from '@/store/auth/slice';
import { refreshUser } from '@/store/auth/operations';
import { clearAuthHeader, setAuthHeader } from '@/services/api/axiosClient';
import { fetchUserProfile } from '@/store/user/operations';
import { clearUserState } from '@/store/user/slice';
import { fetchCart } from '@/store/cart/operations';
import { fetchFavorites } from '@/store/favorites/operations';
import { isTokenExpired } from '@/utils/jwtRole';

const AppInit = () => {
  const dispatch = useAppDispatch();
  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const lastSyncedTokenRef = useRef<string | null>(null);

  useEffect(() => {
    const storedAccessToken = localStorage.getItem('accessToken');
    const storedRefreshToken = localStorage.getItem('refreshToken');

    if (storedAccessToken) {
      if (isTokenExpired(storedAccessToken)) {
        localStorage.removeItem('accessToken');
        clearAuthHeader();
        if (storedRefreshToken) {
          dispatch(refreshUser());
        }
      } else {
        setAuthHeader(storedAccessToken);
        dispatch(setAccessToken(storedAccessToken));
      }
    } else if (storedRefreshToken) {
      dispatch(refreshUser());
    }

    const handleUnauthorized = () => {
      dispatch(resetAuthState());
      dispatch(clearUserState());
    };

    window.addEventListener('easybuy:unauthorized', handleUnauthorized);
    return () => {
      window.removeEventListener('easybuy:unauthorized', handleUnauthorized);
    };
  }, [dispatch]);

  useEffect(() => {
    if (accessToken) {
      setAuthHeader(accessToken);
      if (lastSyncedTokenRef.current !== accessToken) {
        lastSyncedTokenRef.current = accessToken;
        dispatch(fetchUserProfile());
        dispatch(fetchCart());
        dispatch(fetchFavorites());
      }
    } else {
      lastSyncedTokenRef.current = null;
    }
  }, [accessToken, dispatch]);

  return null;
};

export default AppInit;
