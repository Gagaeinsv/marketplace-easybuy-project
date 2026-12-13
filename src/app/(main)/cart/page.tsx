'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  selectCartItems,
  updateQuantity,
  removeFromCart,
  clearCart,
} from '@/store/cart/slice';
import { addToCartApi, removeFromCartApi } from '@/store/cart/operations';
import { openCheckout } from '@/store/checkout/slice';
import { toggleFavorite, selectFavoriteIds } from '@/store/favorites/slice';
import { addFavoriteApi, removeFavoriteApi } from '@/store/favorites/operations';
import { toggleCompare, selectCompareIds } from '@/store/compare/slice';
import toast from 'react-hot-toast';

const getItemKey = (item: { id: string; size?: string; color?: string }) =>
  `${item.id}-${item.size || ''}-${item.color || ''}`;

export default function CartPage() {
  const { locale, t } = useLanguage();
  const isUa = locale === 'ua';
  const dispatch = useAppDispatch();

  const items = useAppSelector(selectCartItems);
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);
  const favoriteIds = useAppSelector(selectFavoriteIds);
  const compareIds = useAppSelector(selectCompareIds);

  const [selectedKeys, setSelectedKeys] = useState<string[]>(() =>
    items.map(getItemKey)
  );
  const seenKeysRef = useRef<Set<string>>(new Set(items.map(getItemKey)));

  useEffect(() => {
    const currentKeys = items.map(getItemKey);
    const currentSet = new Set(currentKeys);
    setSelectedKeys((prev) => {
      const kept = prev.filter((k) => currentSet.has(k));
      const newlyAdded = currentKeys.filter((k) => !seenKeysRef.current.has(k));
      return [...kept, ...newlyAdded];
    });
    seenKeysRef.current = currentSet;
  }, [items]);

  const allKeys = useMemo(() => items.map(getItemKey), [items]);
  const isAllSelected =
    allKeys.length > 0 && allKeys.every((k) => selectedKeys.includes(k));

  const selectedItems = useMemo(
    () => items.filter((item) => selectedKeys.includes(getItemKey(item))),
    [items, selectedKeys]
  );

  const selectedTotalPrice = useMemo(
    () =>
      selectedItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      ),
    [selectedItems]
  );

  const handleToggleAll = () => {
    if (isAllSelected) {
      setSelectedKeys([]);
    } else {
      setSelectedKeys(allKeys);
    }
  };

  const handleToggleKey = (key: string) => {
    setSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleClearCart = () => {
    const apiIds = items
      .map((i) => i.cartItemId)
      .filter((id): id is string => Boolean(id));
    dispatch(clearCart());
    if (isLoggedIn && apiIds.length > 0) {
      dispatch(removeFromCartApi(apiIds));
    }
    toast.success(isUa ? 'Кошик очищено' : 'Cart cleared');
  };

  const handleToggleFavorite = (itemId: string) => {
    const isFav = favoriteIds.includes(itemId);
    dispatch(toggleFavorite(itemId));
    if (isLoggedIn) {
      if (isFav) {
        dispatch(removeFavoriteApi(itemId));
      } else {
        dispatch(addFavoriteApi(itemId));
      }
    }
  };

  return (
    <div className="bg-[#f8f9fb] min-h-[calc(100vh-112px)] py-6 sm:py-10 font-dm">
      <div className="container mx-auto px-4 max-w-[1280px]">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#104c9a] transition-colors">
            {t('home') || (isUa ? 'Головна' : 'Home')}
          </Link>
          <span>/</span>
          <span className="font-semibold text-gray-900">
            {t('cartTitle') || (isUa ? 'Кошик' : 'Shopping Cart')}
          </span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h1 className="text-[28px] sm:text-[36px] font-bold text-[#104c9a]">
            {t('cartTitle') || (isUa ? 'Кошик' : 'Shopping Cart')}
            {items.length > 0 && (
              <span className="ml-3 text-base font-medium text-gray-500">
                ({items.reduce((acc, i) => acc + i.quantity, 0)}{' '}
                {isUa ? 'шт.' : 'items'})
              </span>
            )}
          </h1>

          {items.length > 0 && (
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={handleToggleAll}
                  className="w-4 h-4 rounded border-gray-300 accent-[#104c9a] cursor-pointer"
                />
                <span>{isUa ? 'Обрати всі' : 'Select all'}</span>
              </label>
              <button
                type="button"
                onClick={handleClearCart}
                className="text-sm font-medium text-red-500 hover:text-red-600 underline cursor-pointer"
              >
                {t('deleteAll') || (isUa ? 'Очистити кошик' : 'Clear all')}
              </button>
            </div>
          )}
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-[24px] p-8 sm:p-14 shadow-xs border border-gray-100 flex flex-col items-center justify-center text-center">
            <div className="w-[220px] sm:w-[280px] h-[220px] sm:h-[280px] relative mb-4">
              <Image
                src="/images/empty-cart-new.svg"
                alt="Empty Cart"
                fill
                sizes="280px"
                className="object-contain"
                priority
              />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#104c9a] mb-2">
              {t('emptyCartTitle') || (isUa ? 'Ваш кошик порожній' : 'Your cart is empty')}
            </h2>
            <p className="text-gray-500 text-sm sm:text-base max-w-md mb-6">
              {t('emptyCartDesc') ||
                (isUa
                  ? 'Перегляньте наш каталог або розділ розпродажу, щоб знайти потрібні товари.'
                  : 'Browse our catalogue or sale section to find products you love.')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm justify-center">
              <Link
                href="/catalogue"
                className="flex-1 py-3 px-6 rounded-xl bg-[#ff7400] hover:bg-[#e66800] text-white font-bold text-sm text-center transition-colors"
              >
                {t('goToCatalog') || (isUa ? 'Перейти до каталогу' : 'Go to Catalogue')}
              </Link>
              <Link
                href="/sale"
                className="flex-1 py-3 px-6 rounded-xl border border-[#104c9a] text-[#104c9a] hover:bg-blue-50 font-bold text-sm text-center transition-colors"
              >
                {t('sale') || (isUa ? 'Розпродаж' : 'Sale')}
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Items Column */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {items.map((item) => {
                const key = getItemKey(item);
                const isFav = favoriteIds.includes(String(item.id));
                const isComp = compareIds.includes(String(item.id));

                return (
                  <div
                    key={key}
                    className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-xs flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
                  >
                    <div className="flex items-start sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                      <input
                        type="checkbox"
                        checked={selectedKeys.includes(key)}
                        onChange={() => handleToggleKey(key)}
                        className="mt-2 sm:mt-0 w-4 h-4 rounded border-gray-300 accent-[#104c9a] cursor-pointer shrink-0"
                      />
                      <Link
                        href={`/product/${item.id}`}
                        className="relative w-20 h-24 sm:w-24 sm:h-28 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 shrink-0"
                      >
                        <Image
                          src={item.image || '/img/1.jpg'}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex flex-col gap-1 min-w-0 flex-1">
                        <Link
                          href={`/product/${item.id}`}
                          className="font-bold text-sm sm:text-base text-gray-900 hover:text-[#104c9a] transition-colors line-clamp-2"
                        >
                          {item.name}
                        </Link>
                        {(item.size || item.color) && (
                          <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                            {item.size && (
                              <span>
                                {isUa ? 'Розмір:' : 'Size:'} <b>{item.size}</b>
                              </span>
                            )}
                            {item.color && (
                              <span>
                                {isUa ? 'Колір:' : 'Color:'} <b>{item.color}</b>
                              </span>
                            )}
                          </div>
                        )}
                        <div className="flex items-center gap-3 mt-2">
                          <button
                            type="button"
                            onClick={() => handleToggleFavorite(String(item.id))}
                            className={`text-xs flex items-center gap-1 cursor-pointer transition-colors ${
                              isFav
                                ? 'text-[#ff7400] font-semibold'
                                : 'text-gray-500 hover:text-[#104c9a]'
                            }`}
                          >
                            <span>♥</span>
                            <span>{isUa ? 'В обране' : 'Wishlist'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              dispatch(toggleCompare(String(item.id)));
                              toast.success(
                                isComp
                                  ? isUa
                                    ? 'Видалено з порівняння'
                                    : 'Removed from compare'
                                  : isUa
                                    ? 'Додано до порівняння'
                                    : 'Added to compare'
                              );
                            }}
                            className={`text-xs flex items-center gap-1 cursor-pointer transition-colors ${
                              isComp
                                ? 'text-[#104c9a] font-semibold'
                                : 'text-gray-500 hover:text-[#104c9a]'
                            }`}
                          >
                            <span>⚖</span>
                            <span>{isUa ? 'Порівняти' : 'Compare'}</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Price + Quantity + Delete */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                      <span className="text-lg font-bold text-[#104c9a]">
                        {(item.price * item.quantity).toFixed(0)} ₴
                      </span>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-gray-300 rounded-full overflow-hidden h-8 bg-white">
                          <button
                            type="button"
                            className="px-3 hover:bg-gray-100 disabled:opacity-40 text-gray-700 cursor-pointer"
                            disabled={item.quantity <= 1}
                            onClick={() =>
                              dispatch(
                                updateQuantity({
                                  id: item.id,
                                  size: item.size,
                                  color: item.color,
                                  quantity: item.quantity - 1,
                                })
                              )
                            }
                          >
                            −
                          </button>
                          <span className="px-2 text-xs font-bold min-w-[24px] text-center text-gray-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className="px-3 hover:bg-gray-100 text-gray-700 cursor-pointer"
                            onClick={() => {
                              dispatch(
                                updateQuantity({
                                  id: item.id,
                                  size: item.size,
                                  color: item.color,
                                  quantity: item.quantity + 1,
                                })
                              );
                              if (isLoggedIn) {
                                dispatch(
                                  addToCartApi({
                                    productId: String(item.id),
                                    quantity: 1,
                                  })
                                );
                              }
                            }}
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            dispatch(
                              removeFromCart({
                                id: item.id,
                                size: item.size,
                                color: item.color,
                              })
                            );
                            if (isLoggedIn && item.cartItemId) {
                              dispatch(removeFromCartApi([item.cartItemId]));
                            }
                          }}
                          aria-label="Remove item"
                          className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2M10 11v6M14 11v6" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary Column */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs sticky top-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                {isUa ? 'Підсумок замовлення' : 'Order Summary'}
              </h2>
              <div className="space-y-2.5 text-sm text-gray-600 pb-4 border-b border-gray-100">
                <div className="flex justify-between">
                  <span>{t('subtotal') || (isUa ? 'Вартість товарів' : 'Subtotal')}</span>
                  <span className="font-medium text-gray-900">
                    {selectedTotalPrice.toFixed(0)} ₴
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{t('discount') || (isUa ? 'Знижка' : 'Discount')}</span>
                  <span className="font-medium text-green-600">0 ₴</span>
                </div>
              </div>
              <div className="flex justify-between items-center py-4 text-lg font-bold text-[#104c9a]">
                <span>{t('total') || (isUa ? 'Разом до сплати' : 'Total')}</span>
                <span>{selectedTotalPrice.toFixed(0)} ₴</span>
              </div>

              <button
                type="button"
                disabled={selectedItems.length === 0}
                onClick={() => dispatch(openCheckout())}
                className="w-full py-3.5 px-6 rounded-xl bg-[#ff7400] hover:bg-[#e66800] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm transition-colors cursor-pointer shadow-sm"
              >
                {t('placeOrder') || (isUa ? 'Оформити замовлення' : 'Place Order')}
              </button>

              <Link
                href="/catalogue"
                className="mt-3 block w-full py-3 px-6 rounded-xl border border-[#104c9a] text-[#104c9a] hover:bg-blue-50 font-bold text-sm text-center transition-colors"
              >
                {t('continueShopping') || (isUa ? 'Продовжити покупки' : 'Continue Shopping')}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
