'use client';

import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setAccessToken } from '@/store/auth/slice';
import { refreshUser } from '@/store/auth/operations';
import { setAuthHeader } from '@/services/api/axiosClient';
import { fetchUserProfile } from '@/store/user/operations';
import { fetchCart } from '@/store/cart/operations';
import { fetchFavorites } from '@/store/favorites/operations';

const AppInit = () => {
  const dispatch = useAppDispatch();
  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const lastSyncedTokenRef = useRef<string | null>(null);

  useEffect(() => {
    const storedAccessToken = localStorage.getItem('accessToken');
    const storedRefreshToken = localStorage.getItem('refreshToken');

    if (storedAccessToken) {
      setAuthHeader(storedAccessToken);
      dispatch(setAccessToken(storedAccessToken));
    } else if (storedRefreshToken) {
      dispatch(refreshUser());
    }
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
