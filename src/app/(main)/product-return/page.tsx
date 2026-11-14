'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

interface FaqItem {
  question: string;
  answer: string;
}

const content = {
  en: {
    title: 'Product return',
    intro:
      'At EasyBuy, we strive to make every purchase safe and worry-free. If an item does not fit, differs from your expectations, or has a defect, you can easily return or exchange it in accordance with the Law of Ukraine "On Consumer Protection" and our marketplace rules.',
    termsTitle: 'Terms of return of goods',
    termsItems: [
      {
        heading: '14 Days Return Period',
        text: 'You have 14 calendar days from the date of receiving your order (excluding the day of purchase) to initiate a return or exchange of a product of proper quality.',
      },
      {
        heading: 'Intact Condition & Packaging',
        text: 'The product must remain unused, retain its marketable appearance, consumer properties, original seals, factory labels, tags, and complete packaging along with proof of purchase.',
      },
      {
        heading: 'Non-Returnable Categories',
        text: 'According to Ukrainian legislation, certain categories of goods of proper quality cannot be returned: underwear, hosiery, swimwear, bedding, personal hygiene products, cosmetics, perfumery, and custom-made items.',
      },
    ],
    importantTitle: 'Important points',
    importantItems: [
      {
        heading: 'Return Shipping',
        text: 'If the product is of proper quality (e.g., wrong size or color), return shipping via Nova Poshta or Ukrposhta is paid by the Buyer. If the item is defective, damaged in transit, or differs from the order, shipping costs are fully covered by the Seller.',
      },
      {
        heading: 'Return Status Tracking',
        text: 'You can submit a return request and track every stage of review and parcel inspection directly in your personal account under "My Orders".',
      },
      {
        heading: 'Automatic Notification',
        text: 'EasyBuy sends automatic notifications via email and in your account dashboard as soon as the Seller receives your parcel, approves the inspection, and initiates the refund.',
      },
    ],
    faqTitle: 'FAQ',
    faqItems: [
      {
        question: '1. How do I submit a product return request on EasyBuy?',
        answer:
          'Go to your Buyer Account -> My Orders, locate the relevant order, and click "Refunds". Select the item, specify the reason for return, attach photos if needed, and submit the form.',
      },
      {
        question: '2. How long does it take to receive a refund?',
        answer:
          'Once the Seller receives and inspects the returned item (usually within 1–3 business days), the refund is issued to your bank card within 3–7 business days depending on your bank.',
      },
      {
        question: '3. Can I exchange an item for a different size or color?',
        answer:
          'Yes! When submitting your request or messaging the Seller directly via order chat, indicate that you prefer an exchange. If the desired size or color is in stock, the Seller will dispatch a replacement.',
      },
      {
        question: '4. What should I do if I received a damaged or wrong product?',
        answer:
          'Please inspect your parcel at the delivery branch and take photos if damage is visible. Contact the Seller or EasyBuy Support within 24 hours, and we will arrange a free return and full refund.',
      },
      {
        question: '5. What if the Seller does not respond to my return request?',
        answer:
          'If a Seller fails to respond within 48 hours, EasyBuy Customer Support steps in automatically to mediate the dispute and protect your funds under our Buyer Guarantee.',
      },
    ] as FaqItem[],
    ctaText: 'Need to review warranty coverage or marketplace instructions?',
    guaranteeBtn: 'View Guarantee',
    catalogueBtn: 'Go to Catalogue',
  },
  ua: {
    title: 'Повернення товару',
    intro:
      'У EasyBuy ми прагнемо зробити кожну покупку безпечною та комфортною. Якщо товар не підійшов за розміром, не виправдав очікувань або має недолік, ви можете легко повернути чи обміняти його відповідно до Закону України «Про захист прав споживачів».',
    termsTitle: 'Умови повернення товару',
    termsItems: [
      {
        heading: '14 днів на повернення',
        text: 'Ви маєте 14 календарних днів з моменту отримання замовлення (не враховуючи дня купівлі), щоб оформити повернення або обмін товару належної якості.',
      },
      {
        heading: 'Збережений товарний вигляд',
        text: 'Товар не повинен бути у використанні. Мають бути збережені його товарний вигляд, споживчі властивості, пломби, фабричні ярлики, бірки, оригінальне пакування та розрахунковий документ.',
      },
      {
        heading: 'Товари, що не підлягають поверненню',
        text: 'Згідно із законодавством України, поверненню не підлягають товари належної якості з таких категорій: натільна білизна, панчішно-шкарпеткові вироби, купальники, постільна білизна, косметика, парфумерія, засоби гігієни та товари, виготовлені за індивідуальним замовленням.',
      },
    ],
    importantTitle: 'Важливі моменти',
    importantItems: [
      {
        heading: 'Доставка при поверненні',
        text: 'У разі повернення товару належної якості (наприклад, не підійшов розмір або колір) зворотну доставку Новою Поштою чи Укрпоштою оплачує Покупець. Якщо товар має брак або не відповідає замовленню — доставку повністю оплачує Продавець.',
      },
      {
        heading: 'Статус повернення',
        text: 'Ви можете оформити заявку на повернення та відстежувати кожен етап її розгляду й перевірки посилки безпосередньо у своєму особистому кабінеті в розділі «Мої замовлення».',
      },
      {
        heading: 'Автоматичне сповіщення',
        text: 'EasyBuy автоматично надсилає сповіщення на електронну пошту та в особистий кабінет, щойно Продавець отримає повернення, підтвердить перевірку товару та здійснить переказ коштів.',
      },
    ],
    faqTitle: 'Часті запитання (FAQ)',
    faqItems: [
      {
        question: '1. Як оформити заявку на повернення товару на EasyBuy?',
        answer:
          'Перейдіть у кабінет Покупця → «Мої замовлення», знайдіть потрібне замовлення та натисніть «Повернення». Оберіть товар, вкажіть причину повернення, за потреби додайте фото та надішліть заявку.',
      },
      {
        question: '2. Скільки часу займає повернення коштів?',
        answer:
          'Після отримання та перевірки товару Продавцем (зазвичай протягом 1–3 робочих днів) кошти повертаються на вашу банківську картку протягом 3–7 робочих днів залежно від регламенту вашого банку.',
      },
      {
        question: '3. Чи можу я обміняти товар на інший розмір або колір?',
        answer:
          'Так! Під час оформлення заявки або в чаті з Продавцем на сторінці замовлення зазначте, що бажаєте обмін. Якщо потрібний розмір або колір є в наявності, Продавець надішле заміну.',
      },
      {
        question: '4. Що робити, якщо товар прийшов пошкодженим або не той, що я замовляв?',
        answer:
          'Оглядайте посилку у відділенні перевізника та зафіксуйте пошкодження на фото. Зверніться до Продавця або служби підтримки EasyBuy протягом 24 годин — ми організуємо безкоштовне повернення та повне відшкодування.',
      },
      {
        question: '5. Що робити, якщо Продавець не відповідає на запит про повернення?',
        answer:
          'Якщо Продавець не відповідає протягом 48 годин, служба підтримки EasyBuy автоматично підключається до вирішення ситуації та гарантує захист ваших коштів.',
      },
    ] as FaqItem[],
    ctaText: 'Потрібно дізнатися більше про гарантію або правила платформи?',
    guaranteeBtn: 'Переглянути Гарантію',
    catalogueBtn: 'Перейти до каталогу',
  },
};

export default function ProductReturnPage() {
  const { locale } = useLanguage();
  const data = locale === 'en' ? content.en : content.ua;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="bg-[#f8f9fb] min-h-screen">
      <div className="max-w-[1109px] mx-auto px-4 py-10 md:py-14 font-dm text-[#071739]">
        <h1 className="text-[32px] md:text-[40px] font-bold text-[#104c9a] text-center mb-6">
          {data.title}
        </h1>

        <p className="text-[16px] md:text-[18px] leading-relaxed text-[#071739]/90 text-center max-w-[841px] mx-auto mb-10 md:mb-12">
          {data.intro}
        </p>

        {/* Terms of return of goods */}
        <section className="mb-10">
          <h2 className="text-[22px] md:text-[26px] font-bold text-[#104c9a] mb-5">
            {data.termsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {data.termsItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-[16px] border border-[#e8edf1] shadow-sm p-6 flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-[#e8edf1] text-[#104c9a] font-bold flex items-center justify-center text-lg">
                  {idx + 1}
                </div>
                <h3 className="text-[18px] font-bold text-[#071739]">{item.heading}</h3>
                <p className="text-[15px] leading-relaxed text-[#787e86]">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Important points */}
        <section className="mb-12">
          <h2 className="text-[22px] md:text-[26px] font-bold text-[#104c9a] mb-5">
            {data.importantTitle}
          </h2>
          <div className="bg-white rounded-[16px] border border-[#e8edf1] shadow-sm divide-y divide-[#e8edf1]">
            {data.importantItems.map((item, idx) => (
              <div key={idx} className="p-6 flex flex-col md:flex-row md:items-start gap-3 md:gap-6">
                <h3 className="md:w-[240px] shrink-0 text-[17px] font-bold text-[#104c9a]">
                  {item.heading}
                </h3>
                <p className="text-[15px] md:text-[16px] leading-relaxed text-[#071739]/90">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="max-w-[1109px] mx-auto scroll-mt-24">
          <h2 className="text-[24px] md:text-[28px] font-bold text-[#104c9a] text-center mb-6">
            {data.faqTitle}
          </h2>
          <div className="space-y-3">
            {data.faqItems.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-[16px] border border-[#e8edf1] shadow-sm overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#f8f9fb]/60 transition-colors"
                  >
                    <span className="text-[16px] md:text-[17px] font-bold text-[#071739]">
                      {faq.question}
                    </span>
                    <span
                      className={`shrink-0 w-8 h-8 rounded-full bg-[#e8edf1] text-[#104c9a] flex items-center justify-center font-bold text-lg transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-[15px] md:text-[16px] leading-relaxed text-[#071739]/85 border-t border-[#e8edf1]/70">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-12 bg-white rounded-[16px] border border-[#e8edf1] shadow-sm p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[16px] font-medium text-[#071739] text-center md:text-left">
            {data.ctaText}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/guarantee"
              className="px-5 py-2.5 rounded-[8px] border border-[#104c9a] text-[#104c9a] font-semibold text-sm hover:bg-[#e8edf1] transition-colors"
            >
              {data.guaranteeBtn}
            </Link>
            <Link
              href="/catalogue"
              className="px-5 py-2.5 rounded-[8px] bg-[#104c9a] text-white font-semibold text-sm hover:bg-[#0d3d7d] transition-colors"
            >
              {data.catalogueBtn}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
