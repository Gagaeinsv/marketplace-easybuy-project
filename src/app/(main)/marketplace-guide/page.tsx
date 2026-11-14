'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

interface GuideStep {
  id: string;
  number: string;
  title: string;
  description: string;
  tips: string[];
}

const content = {
  en: {
    title: 'Marketplace Guide',
    intro:
      'Welcome to EasyBuy! Whether you are placing your first order or exploring thousands of Ukrainian and international brands, this step-by-step guide explains everything you need to know to shop smoothly, safely, and efficiently on our platform.',
    sectionTitle: 'How to use our marketplace',
    steps: [
      {
        id: 'registration',
        number: '1',
        title: '1. Registration and Account Creation',
        description:
          'Create a personal Buyer or Seller account in less than a minute using your email address and phone number. Your personal account unlocks order tracking, saved delivery addresses, wishlist sharing, and direct messaging with Sellers.',
        tips: [
          'Click "Sign up" in the top-right corner of the header.',
          'Verify your email and complete your shipping details in Profile -> Personal Data.',
        ],
      },
      {
        id: 'search',
        number: '2',
        title: '2. Search for products',
        description:
          'Use the smart search bar or open the Catalogue menu to explore categories. Filter results by price range, size, color, brand, material, rating, or active discounts to find exactly what you need.',
        tips: [
          'Add favorite items to your Wishlist or Compare list to review options side by side.',
          'Check the Sale section for seasonal promotions and category discounts.',
        ],
      },
      {
        id: 'checkout',
        number: '3',
        title: '3. Checkout',
        description:
          'Add your chosen items to the Cart and click "Checkout". You can confirm your contact information, choose a convenient delivery method (Nova Poshta branch/courier, Ukrposhta, or pickup), and apply a promo code.',
        tips: [
          'Double-check the selected size and color before confirming.',
          'Specify another recipient if you are ordering a gift.',
        ],
      },
      {
        id: 'payment',
        number: '4',
        title: '4. Payment',
        description:
          'Pay securely online using Visa, Mastercard, Apple Pay, or Google Pay through PCI-DSS certified payment gateways, or choose cash on delivery where available from the Seller.',
        tips: [
          'All online transactions are encrypted and protected under our Buyer Guarantee.',
          'Save preferred payment methods in your profile for faster future checkouts.',
        ],
      },
      {
        id: 'receiving',
        number: '5',
        title: '5. Receiving your order',
        description:
          'Track your shipment status directly in "My Orders". When the parcel arrives at your chosen branch or courier, inspect the package to ensure everything matches your order before confirming receipt.',
        tips: [
          'Leave a product review to help other shoppers.',
          'If anything is wrong, you have 14 days to submit a return request.',
        ],
      },
    ] as GuideStep[],
    ctaTitle: 'Ready to start shopping?',
    catalogueBtn: 'Explore Catalogue',
    saleBtn: 'View Sale Offers',
  },
  ua: {
    title: 'Гід по маркетплейсу',
    intro:
      'Вітаємо на EasyBuy! Незалежно від того, чи оформлюєте ви своє перше замовлення, чи досліджуєте тисячі товарів від українських та міжнародних брендів, цей покроковий гід допоможе робити покупки зручно, швидко та безпечно.',
    sectionTitle: 'Як користуватися нашим маркетплейсом',
    steps: [
      {
        id: 'registration',
        number: '1',
        title: '1. Реєстрація та створення акаунту',
        description:
          'Створіть особистий кабінет Покупця або Продавця менш ніж за хвилину за допомогою електронної пошти та номера телефону. Акаунт відкриває доступ до відстеження замовлень, збережених адрес, списку бажань і чату з Продавцями.',
        tips: [
          'Натисніть «Зареєструватися» у правому верхньому куті шапки сайту.',
          'Підтвердьте пошту та заповніть адресу доставки в розділі «Особисті дані».',
        ],
      },
      {
        id: 'search',
        number: '2',
        title: '2. Пошук товарів',
        description:
          'Користуйтеся розумним пошуком або відкрийте меню «Каталог», щоб переглянути всі категорії. Фільтруйте товари за ціною, розміром, кольором, брендом, матеріалом, рейтингом або наявністю знижки.',
        tips: [
          'Додавайте вподобані моделі до «Обраного» або «Порівняння», щоб обрати найкраще.',
          'Заглядайте до розділу «Розпродаж» для вигідних сезонних пропозицій.',
        ],
      },
      {
        id: 'checkout',
        number: '3',
        title: '3. Оформлення замовлення',
        description:
          'Додайте обрані товари до кошика та натисніть «Оформити замовлення». Вкажіть контактні дані, оберіть зручний спосіб доставки (відділення чи кур’єр Нової Пошти, Укрпошта або самовивіз) і за потреби застосуйте промокод.',
        tips: [
          'Перевірте обраний розмір та колір перед підтвердженням.',
          'Якщо замовляєте подарунок, можна вказати іншого отримувача.',
        ],
      },
      {
        id: 'payment',
        number: '4',
        title: '4. Оплата',
        description:
          'Оплачуйте замовлення безпечно онлайн картками Visa, Mastercard, через Apple Pay або Google Pay за стандартом PCI-DSS, чи обирайте оплату при отриманні (післяплату), якщо її підтримує Продавець.',
        tips: [
          'Усі онлайн-платежі захищені шифруванням та Гарантією EasyBuy.',
          'Ви можете керувати платіжними методами у власному кабінеті.',
        ],
      },
      {
        id: 'receiving',
        number: '5',
        title: '5. Отримання замовлення',
        description:
          'Відстежуйте статус доставки в розділі «Мої замовлення». Коли посилка прибуде до відділення або кур’єром, огляньте товар на цілісність та відповідність замовленню перед підтвердженням отримання.',
        tips: [
          'Залиште відгук про товар, щоб допомогти іншим покупцям.',
          'За потреби ви маєте 14 днів на оформлення повернення через кабінет.',
        ],
      },
    ] as GuideStep[],
    ctaTitle: 'Готові розпочати покупки?',
    catalogueBtn: 'Перейти до каталогу',
    saleBtn: 'Дивитись розпродаж',
  },
};

export default function MarketplaceGuidePage() {
  const { locale } = useLanguage();
  const data = locale === 'en' ? content.en : content.ua;

  return (
    <div className="bg-[#f8f9fb] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 py-10 md:py-14 font-dm text-[#071739]">
        <h1 className="text-[32px] md:text-[40px] font-bold text-[#104c9a] text-center mb-6">
          {data.title}
        </h1>

        <p className="max-w-[1109px] mx-auto text-center text-[16px] md:text-[18px] leading-relaxed text-[#071739]/90 mb-12">
          {data.intro}
        </p>

        <section className="max-w-[1394px] mx-auto">
          <h2 className="text-[24px] md:text-[30px] font-bold text-[#104c9a] text-center mb-10">
            {data.sectionTitle}
          </h2>

          {/* 2-column staggered layout on desktop */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start justify-items-center">
            {data.steps.map((step, idx) => {
              const isStaggeredRight = idx % 2 === 1;
              return (
                <article
                  key={step.id}
                  id={step.id}
                  className={`w-full md:w-[681px] rounded-[16px] bg-white p-8 shadow-sm border border-[#e8edf1] scroll-mt-24 flex flex-col justify-between gap-4 ${
                    isStaggeredRight ? 'xl:mt-16' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className="w-11 h-11 rounded-full bg-[#104c9a] text-white font-bold text-lg flex items-center justify-center shrink-0">
                      {step.number}
                    </span>
                    <div className="space-y-2.5">
                      <h3 className="text-[20px] md:text-[22px] font-bold text-[#071739]">
                        {step.title}
                      </h3>
                      <p className="text-[15px] md:text-[16px] leading-relaxed text-[#071739]/85">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  <ul className="pl-15 space-y-1.5 text-[14px] text-[#787e86] list-disc">
                    {step.tips.map((tip, tipIdx) => (
                      <li key={tipIdx}>{tip}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        <div className="max-w-[1109px] mx-auto mt-14 bg-white rounded-[16px] border border-[#e8edf1] shadow-sm p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[18px] font-bold text-[#104c9a]">{data.ctaTitle}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/catalogue"
              className="px-6 py-2.5 rounded-[8px] bg-[#104c9a] text-white text-sm font-semibold hover:bg-[#0d3d7d] transition-colors"
            >
              {data.catalogueBtn}
            </Link>
            <Link
              href="/sale"
              className="px-6 py-2.5 rounded-[8px] border border-[#104c9a] text-[#104c9a] text-sm font-semibold hover:bg-[#e8edf1] transition-colors"
            >
              {data.saleBtn}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
