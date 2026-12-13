'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectUserProfile } from '@/store/user/selectors';
import { logOut } from '@/store/auth/operations';

import {
  CatalogIcon,
  UserIcon,
  DeliveryIcon,
  SupportIcon,
  TagIcon,
  MegaphoneIcon,
  GuideIcon,
} from '@/components/icons/mobile/MenuIcons.jsx';
import OrderIcon from '@/components/icons/mobile/OrderIcon.jsx';
import MessageIcon from '@/components/icons/mobile/MessageIcon.jsx';
import EditIcon from '@/components/icons/mobile/EditIcon.jsx';

const SellerMenu = ({ setActiveSection, activeSection }) => {
  const { t, locale } = useLanguage();
  const isUa = locale === 'ua';
  const dispatch = useAppDispatch();
  const router = useRouter();
  const profile = useAppSelector(selectUserProfile);

  const storeName = profile?.name || (isUa ? 'Мій магазин' : 'My Store');

  const menuItems = {
    home: { label: t('sellerHome') || 'Home panel', icon: <CatalogIcon className="w-5 h-5" /> },
    products: { label: t('sellerProducts') || 'Products', icon: <TagIcon className="w-5 h-5" /> },
    orders: { label: t('sellerOrders') || 'Order', icon: <OrderIcon className="w-5 h-5" /> },
    chat: { label: t('sellerChat') || 'Chat with customers', icon: <MessageIcon className="w-5 h-5" /> },
    reviews: { label: t('sellerReviews') || 'Reviews', icon: <GuideIcon className="w-5 h-5" /> },
    notifications: { label: t('sellerNotifications') || 'Notification', icon: <MegaphoneIcon className="w-5 h-5" /> },
    settings: { label: t('sellerSettings') || 'Profile settings', icon: <EditIcon className="w-5 h-5" /> },
    managers: { label: t('sellerManagers') || 'Managers', icon: <UserIcon className="w-5 h-5" /> },
    promotions: { label: t('sellerPromotions') || 'Promotions', icon: <DeliveryIcon className="w-5 h-5" /> },
    support: { label: t('sellerSupport') || 'Technical support', icon: <SupportIcon className="w-5 h-5" /> },
  };

  const handleLogout = async () => {
    await dispatch(logOut());
    router.push('/');
  };

  return (
    <div className="bg-[#104c9a] text-white flex flex-col h-full py-6">
      {/* Brand/Logo Area */}
      <div className="flex flex-col items-center mb-8 px-6">
        <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center shadow-lg border-2 border-white/20 text-[#104c9a] font-extrabold text-3xl font-dm">
          E
        </div>
        <h2 className="text-white font-extrabold text-lg mt-3 uppercase tracking-wider text-center truncate max-w-full">
          {storeName}
        </h2>
      </div>

      {/* Navigation list */}
      <nav className="flex flex-col flex-grow">
        {Object.entries(menuItems).map(([key, item]) => {
          const isActive = activeSection === key;
          return (
            <button
              key={key}
              onClick={() => setActiveSection(key)}
              className={`relative flex items-center gap-3 w-full px-6 py-3.5 text-left text-sm font-medium transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'text-white font-bold bg-[#0d3d7b]'
                  : 'text-white/80 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className={isActive ? 'text-white' : 'text-white/70'}>
                {item.icon}
              </span>
              <span className="truncate">{item.label}</span>

              {/* Active Tab Vertical Indicator on the Right edge */}
              {isActive && (
                <div className="absolute right-0 top-0 bottom-0 w-1 bg-white" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Controls */}
      <div className="mt-6 pt-4 border-t border-white/15 px-4 flex flex-col gap-2">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
        >
          <span>← {isUa ? 'На головну сайту' : 'Back to Storefront'}</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-red-500/90 hover:bg-red-600 text-white text-xs font-bold transition-colors cursor-pointer"
        >
          <span>{t('logOut') || (isUa ? 'Вийти' : 'Log Out')}</span>
        </button>
      </div>
    </div>
  );
};

export default SellerMenu;
