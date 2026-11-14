'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const content = {
  en: {
    title: 'Guarantee',
    intro:
      'Your peace of mind is our priority. EasyBuy provides a comprehensive Buyer Protection Guarantee across all verified stores on our marketplace so you can shop with confidence every single time.',
    sections: {
      coverage: {
        title: 'What Does Our Warranty Cover?',
        items: [
          {
            heading: 'Compliance with Description',
            text: 'Every product delivered to you must accurately match the photos, dimensions, materials, color, and specifications stated on the product card.',
          },
          {
            heading: 'Quality Guarantee',
            text: 'We require Sellers to supply genuine, defect-free items that meet manufacturer standards and applicable consumer safety requirements.',
          },
          {
            heading: 'Protection Against Damage',
            text: 'If your order arrives damaged, broken, or incomplete due to transit or improper packaging, you are protected and entitled to a replacement or full refund.',
          },
          {
            heading: 'Easy Returns',
            text: 'In accordance with the Law of Ukraine "On Consumer Protection", eligible items can be returned or exchanged within 14 calendar days without unnecessary bureaucracy.',
          },
        ],
      },
      situations: {
        title: 'In What Situations Can I Return a Product?',
        intro: 'You can initiate a guaranteed return or claim under the following circumstances:',
        bullets: [
          'The delivered item has manufacturing defects, tears, stains, or mechanical malfunctions.',
          'You received the wrong size, color, model, or an incomplete set compared to your order.',
          'The product does not fit or meet your expectations and remains unused with original tags and packaging within 14 days.',
          'The parcel was damaged during shipping and documented at the delivery carrier branch.',
        ],
      },
      compliance: {
        title: 'How Do We Ensure Compliance?',
        items: [
          {
            heading: 'Seller Monitoring',
            text: 'Every Seller undergoes verification before publishing products, and EasyBuy continuously tracks order fulfillment metrics, delivery timeliness, and customer ratings.',
          },
          {
            heading: 'Customer Support',
            text: 'Our dedicated dispute resolution team is available 7 days a week to mediate between Buyers and Sellers and resolve warranty claims fairly.',
          },
          {
            heading: 'Transparent Procedures',
            text: 'Clear timelines, documented return statuses in your Buyer dashboard, and upfront refund terms ensure full transparency at every step.',
          },
        ],
      },
      howToUse: {
        title: 'How to Use the Warranty?',
        steps: [
          {
            step: '1',
            heading: 'Document the Issue',
            text: 'Inspect your order upon receipt. Take clear photos or a short video showing the defect, damage, or discrepancy with the product description.',
          },
          {
            step: '2',
            heading: 'Submit a Request',
            text: 'Open "My Orders" in your EasyBuy profile, choose the relevant order, and click "Refunds" or message the Seller directly to describe the issue.',
          },
          {
            step: '3',
            heading: 'Send the Product Back',
            text: 'Follow the return shipping instructions provided by the Seller or Support team and enter the tracking number in your return request.',
          },
          {
            step: '4',
            heading: 'Receive Replacement or Refund',
            text: 'Once the item is received and verified, we issue a full refund to your payment method within 3–7 business days or dispatch a replacement.',
          },
        ],
      },
      whyImportant: {
        title: 'Why Is This Important?',
        text: 'Trust is the foundation of online shopping. By enforcing strict Seller accountability and offering clear Buyer Protection, EasyBuy eliminates the risks of online marketplace purchases, supports honest Ukrainian and international brands, and ensures every customer receives exactly what they paid for.',
      },
    },
    returnBtn: 'Product Return Rules',
    guideBtn: 'Marketplace Guide',
  },
  ua: {
    title: 'Гарантія',
    intro:
      'Ваш спокій — наш пріоритет. EasyBuy надає комплексну гарантію захисту покупців для замовлень у всіх перевірених магазинах на нашому маркетплейсі, щоб ви могли купувати з упевненістю.',
    sections: {
      coverage: {
        title: 'Що покриває наша гарантія?',
        items: [
          {
            heading: 'Відповідність опису',
            text: 'Кожен доставлений товар повинен точно відповідати фотографіям, розмірам, матеріалам, кольору та характеристикам, зазначеним у картці товару.',
          },
          {
            heading: 'Гарантія якості',
            text: 'Ми вимагаємо від Продавців постачати оригінальні товари без дефектів, які відповідають стандартам виробника та вимогам безпеки.',
          },
          {
            heading: 'Захист від пошкоджень',
            text: 'Якщо замовлення прибуло пошкодженим, зламаним або неповним через транспортування чи неналежне пакування, ви маєте право на заміну або повне повернення коштів.',
          },
          {
            heading: 'Зручне повернення',
            text: 'Відповідно до Закону України «Про захист прав споживачів», належні товари можна повернути або обміняти протягом 14 календарних днів без зайвої бюрократії.',
          },
        ],
      },
      situations: {
        title: 'У яких ситуаціях можна повернути товар?',
        intro: 'Ви можете ініціювати гарантоване повернення або звернення в таких випадках:',
        bullets: [
          'Отриманий товар має виробничий брак, пошкодження, плями або технічні несправності.',
          'Вам надіслали не той розмір, колір, модель або неповну комплектацію замовлення.',
          'Товар не підійшов і не був у використанні — збережено товарний вигляд, бірки та оригінальне пакування протягом 14 днів.',
          'Посилка була пошкоджена під час доставки, що зафіксовано актом у відділенні перевізника.',
        ],
      },
      compliance: {
        title: 'Як ми забезпечуємо дотримання гарантії?',
        items: [
          {
            heading: 'Моніторинг продавців',
            text: 'Кожен Продавець проходить перевірку перед публікацією товарів, а EasyBuy постійно контролює якість виконання замовлень, швидкість доставки та оцінки покупців.',
          },
          {
            heading: 'Служба підтримки клієнтів',
            text: 'Наша команда вирішення спорів працює 7 днів на тиждень, щоб виступати арбітром між Покупцем і Продавцем та справедливо вирішувати гарантійні звернення.',
          },
          {
            heading: 'Прозорі процедури',
            text: 'Чіткі терміни розгляду, відстеження статусу повернення в особистому кабінеті та зрозумілі умови відшкодування гарантують повну прозорість на кожному етапі.',
          },
        ],
      },
      howToUse: {
        title: 'Як скористатися гарантією?',
        steps: [
          {
            step: '1',
            heading: 'Зафіксуйте проблему',
            text: 'Огляньте замовлення при отриманні. Зробіть чіткі фото або коротке відео, що демонструють дефект, пошкодження чи невідповідність опису.',
          },
          {
            step: '2',
            heading: 'Подайте заявку',
            text: 'Відкрийте «Мої замовлення» у своєму профілі EasyBuy, оберіть потрібне замовлення та натисніть «Повернення» або напишіть Продавцю в чат.',
          },
          {
            step: '3',
            heading: 'Надішліть товар назад',
            text: 'Скористайтеся інструкціями щодо зворотної доставки від Продавця чи підтримки та вкажіть номер ТТН у заявці на повернення.',
          },
          {
            step: '4',
            heading: 'Отримайте заміну або кошти',
            text: 'Після отримання та перевірки товару кошти повертаються на вашу картку протягом 3–7 робочих днів або надсилається товар на заміну.',
          },
        ],
      },
      whyImportant: {
        title: 'Чому це важливо?',
        text: 'Довіра — основа онлайн-шопінгу. Забезпечуючи сувору відповідальність Продавців і зрозумілий захист Покупців, EasyBuy усуває ризики покупок в інтернеті, підтримує добросовісні українські та світові бренди й гарантує, що кожен клієнт отримає саме те, за що заплатив.',
      },
    },
    returnBtn: 'Умови повернення товару',
    guideBtn: 'Гід по маркетплейсу',
  },
};

export default function GuaranteePage() {
  const { locale } = useLanguage();
  const data = locale === 'en' ? content.en : content.ua;

  return (
    <div className="bg-[#f8f9fb] min-h-screen">
      <div className="max-w-[1109px] mx-auto px-4 py-10 md:py-14 font-dm text-[#071739]">
        <h1 className="text-[32px] md:text-[40px] font-bold text-[#104c9a] text-center mb-6">
          {data.title}
        </h1>

        <p className="max-w-[841px] mx-auto text-center text-[16px] md:text-[18px] leading-relaxed text-[#071739]/90 mb-12">
          {data.intro}
        </p>

        <div className="max-w-[841px] mx-auto space-y-10">
          {/* Section 1: What Does Our Warranty Cover? */}
          <section className="space-y-5">
            <h2 className="text-[22px] md:text-[26px] font-bold text-[#104c9a]">
              {data.sections.coverage.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {data.sections.coverage.items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-[16px] border border-[#e8edf1] shadow-sm p-6 space-y-2"
                >
                  <h3 className="text-[18px] font-bold text-[#071739]">{item.heading}</h3>
                  <p className="text-[15px] leading-relaxed text-[#787e86]">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: In What Situations Can I Return a Product? */}
          <section className="bg-white rounded-[16px] border border-[#e8edf1] shadow-sm p-6 md:p-8 space-y-4">
            <h2 className="text-[22px] md:text-[26px] font-bold text-[#104c9a]">
              {data.sections.situations.title}
            </h2>
            <p className="text-[15px] md:text-[16px] text-[#071739]/90">
              {data.sections.situations.intro}
            </p>
            <ul className="list-disc pl-6 space-y-2 text-[15px] md:text-[16px] leading-relaxed text-[#071739]/90">
              {data.sections.situations.bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </section>

          {/* Section 3: How Do We Ensure Compliance? */}
          <section className="space-y-5">
            <h2 className="text-[22px] md:text-[26px] font-bold text-[#104c9a]">
              {data.sections.compliance.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {data.sections.compliance.items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-[16px] border border-[#e8edf1] shadow-sm p-6 space-y-2"
                >
                  <h3 className="text-[18px] font-bold text-[#071739]">{item.heading}</h3>
                  <p className="text-[15px] leading-relaxed text-[#787e86]">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: How to Use the Warranty? (4 numbered steps) */}
          <section className="space-y-5">
            <h2 className="text-[22px] md:text-[26px] font-bold text-[#104c9a]">
              {data.sections.howToUse.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {data.sections.howToUse.steps.map((s) => (
                <div
                  key={s.step}
                  className="bg-white rounded-[16px] border border-[#e8edf1] shadow-sm p-6 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-[#104c9a] text-white font-bold flex items-center justify-center shrink-0 text-lg">
                    {s.step}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-[17px] font-bold text-[#071739]">{s.heading}</h3>
                    <p className="text-[15px] leading-relaxed text-[#787e86]">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Why Is This Important? */}
          <section className="bg-white rounded-[16px] border border-[#e8edf1] shadow-sm p-6 md:p-8 space-y-3">
            <h2 className="text-[22px] md:text-[26px] font-bold text-[#104c9a]">
              {data.sections.whyImportant.title}
            </h2>
            <p className="text-[15px] md:text-[16px] leading-relaxed text-[#071739]/90">
              {data.sections.whyImportant.text}
            </p>
            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/product-return"
                className="px-5 py-2.5 rounded-[8px] bg-[#104c9a] text-white text-sm font-semibold hover:bg-[#0d3d7d] transition-colors"
              >
                {data.returnBtn}
              </Link>
              <Link
                href="/marketplace-guide"
                className="px-5 py-2.5 rounded-[8px] border border-[#104c9a] text-[#104c9a] text-sm font-semibold hover:bg-[#e8edf1] transition-colors"
              >
                {data.guideBtn}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
