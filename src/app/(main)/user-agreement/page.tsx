'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

interface AgreementSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const content = {
  en: {
    title: 'User Agreement',
    updated: 'Last updated: November 2026',
    intro:
      'Welcome to EasyBuy! This User Agreement governs your access to and use of the EasyBuy marketplace platform, including all services, tools, and features made available to Buyers and Sellers.',
    sections: [
      {
        id: 'general-provisions',
        title: '1. General Provisions',
        paragraphs: [
          '1.1. This User Agreement (hereinafter referred to as the "Agreement") is a public offer and a legally binding contract between the EasyBuy marketplace administration (hereinafter referred to as the "Platform") and any individual or legal entity using the website and its services (hereinafter referred to as the "User").',
          '1.2. By registering an account, browsing the catalogue, placing an order, or listing products on EasyBuy, you confirm your full and unconditional acceptance of the terms of this Agreement.',
          '1.3. The Platform operates in a non-commercial Public Beta (0% platform commission) regime connecting independent Sellers and Buyers in compliance with the applicable laws of Ukraine, including the Civil Code of Ukraine, the Law of Ukraine "On Electronic Commerce", and the Law of Ukraine "On Consumer Protection". During Public Beta, the Platform does not charge or hold user funds online.',
        ],
      },
      {
        id: 'registration-and-account',
        title: '2. Registration and Account',
        paragraphs: [
          '2.1. Visitors may browse the catalogue, compare items, and place orders via Guest Checkout without mandatory registration. Registration is optional and unlocks personal order history, saved wishlists, messaging, and Seller dashboard tools when accurate, current information is provided.',
          '2.2. Users must be at least 18 years old or have full civil legal capacity to enter into binding transactions.',
        ],
        bullets: [
          'You are solely responsible for maintaining the confidentiality of your login credentials and password.',
          'All actions performed through your account are deemed to be performed by you personally.',
          'You must immediately notify EasyBuy Support if you suspect any unauthorized access to your account.',
          'Creating duplicate accounts to abuse promotions, reviews, or platform rules is strictly prohibited.',
        ],
      },
      {
        id: 'rights-and-responsibilities',
        title: '3. Rights and Responsibilities of the Parties',
        paragraphs: [
          '3.1. The Buyer has the right to browse products, compare prices and characteristics, receive reliable product information from Sellers, place orders, and exercise consumer return and warranty rights.',
          '3.2. The Seller is obliged to provide accurate descriptions, valid prices, up-to-date stock availability, and deliver goods of proper quality within the agreed timeframes.',
          '3.3. The Platform reserves the right to moderate listings, request verification documents from Sellers, temporarily restrict access in case of policy violations, and facilitate dispute resolution between Buyers and Sellers.',
        ],
      },
      {
        id: 'data-protection',
        title: '4. Data Protection',
        paragraphs: [
          '4.1. EasyBuy processes personal data in strict accordance with our Privacy Policy, the Law of Ukraine "On Personal Data Protection", and applicable GDPR standards.',
          '4.2. Personal data collected during registration and order fulfillment (such as name, phone number, email address, and delivery details) is used solely to provide marketplace services, process deliveries, and improve user experience.',
          '4.3. By accepting this Agreement, the User also acknowledges and agrees to the terms outlined in the EasyBuy Privacy Policy.',
        ],
      },
      {
        id: 'platform-use',
        title: '5. Platform Use',
        paragraphs: [
          '5.1. Users agree to use EasyBuy solely for lawful purposes and in a manner that does not infringe upon the rights of third parties or disrupt the technical operation of the Platform.',
        ],
        bullets: [
          'Publishing false, misleading, counterfeit, or prohibited product listings is forbidden.',
          'Scraping, automated data harvesting, reverse engineering, or attempting to bypass security mechanisms is prohibited.',
          'Posting offensive, defamatory, or fraudulent reviews and messages is not allowed.',
        ],
      },
      {
        id: 'payments-and-refunds',
        title: '6. Payments and Refunds',
        paragraphs: [
          '6.1. Prices on the Platform are displayed in Ukrainian Hryvnia (UAH, ₴) as indicated at checkout and include applicable taxes unless stated otherwise by the Seller.',
          '6.2. During Public Beta (0% platform commission), EasyBuy does not charge cards or hold funds online. Payment occurs on delivery (cash on delivery) or directly with the Seller after order confirmation.',
          '6.3. Refunds, exchanges, or cancellations for orders settled directly with the Seller or upon delivery are handled by the respective Seller in accordance with the Product Return Policy and applicable consumer protection legislation.',
        ],
      },
      {
        id: 'limitation-of-liability',
        title: '7. Limitation of Liability',
        paragraphs: [
          '7.1. EasyBuy acts as an intermediary marketplace platform and is not the direct manufacturer or owner of goods listed by independent Sellers, unless explicitly indicated otherwise.',
          '7.2. The Platform is not liable for indirect losses, lost profits, or temporary technical interruptions caused by force majeure, internet provider failures, or scheduled maintenance.',
          '7.3. Sellers bear direct legal responsibility for product safety, authenticity, warranty compliance, and accuracy of product listings.',
        ],
      },
      {
        id: 'intellectual-property',
        title: '8. Intellectual Property',
        paragraphs: [
          '8.1. All trademarks, logos, interface designs, source code, text materials, graphics, and compilations belonging to EasyBuy are protected by intellectual property laws and remain the exclusive property of the Platform or its licensors.',
          '8.2. Users may not copy, reproduce, distribute, or commercially exploit any Platform content without prior written authorization from EasyBuy.',
        ],
      },
      {
        id: 'termination-of-use',
        title: '9. Termination of Use',
        paragraphs: [
          '9.1. A User may delete their account and discontinue using the Platform at any time, subject to the completion of all pending orders and financial obligations.',
          '9.2. EasyBuy reserves the right to suspend or permanently terminate access to an account without prior notice in the event of material breaches of this Agreement, fraudulent activity, or repeated consumer complaints.',
        ],
      },
      {
        id: 'changes-to-agreement',
        title: '10. Changes to the Agreement',
        paragraphs: [
          '10.1. EasyBuy may update or amend this User Agreement periodically to reflect changes in legislation, platform features, or security requirements.',
          '10.2. The updated version takes effect upon publication on this page. Continued use of the Platform after changes are posted constitutes acceptance of the revised Agreement.',
        ],
      },
      {
        id: 'dispute-resolution',
        title: '11. Dispute Resolution',
        paragraphs: [
          '11.1. Any disputes arising between Buyers and Sellers or between a User and the Platform should first be addressed through pre-trial negotiations and EasyBuy Customer Support.',
          '11.2. If a dispute cannot be resolved amicably within 30 calendar days, it shall be settled in the competent courts in accordance with the current legislation of Ukraine.',
        ],
      },
    ] as AgreementSection[],
    closingNotice:
      'By continuing to browse or use EasyBuy, you acknowledge that this User Agreement is legally binding and agree to comply with all of its provisions.',
    privacyLinkLabel: 'Read Privacy Policy',
  },
  ua: {
    title: 'Угода користувача',
    updated: 'Останнє оновлення: листопад 2026',
    intro:
      'Вітаємо на EasyBuy! Ця Угода користувача регулює ваш доступ та використання маркетплейсу EasyBuy, включно з усіма сервісами, інструментами та функціями, доступними для Покупців і Продавців.',
    sections: [
      {
        id: 'general-provisions',
        title: '1. Загальні положення',
        paragraphs: [
          '1.1. Ця Угода користувача (далі — «Угода») є публічною офертою та юридично зобов’язуючим договором між адміністрацією маркетплейсу EasyBuy (далі — «Платформа») та будь-якою фізичною або юридичною особою, яка використовує вебсайт і його сервіси (далі — «Користувач»).',
          '1.2. Реєструючи обліковий запис, переглядаючи каталог, оформлюючи замовлення або розміщуючи товари на EasyBuy, ви підтверджуєте повну та безумовну згоду з умовами цієї Угоди.',
          '1.3. Платформа функціонує в некомерційному тестовому режимі Public Beta (0% комісії платформи), об’єднуючи незалежних Продавців і Покупців відповідно до чинного законодавства України, зокрема Цивільного кодексу України, Закону України «Про електронну комерцію» та Закону України «Про захист прав споживачів». На етапі Public Beta Платформа не списує та не утримує кошти користувачів онлайн.',
        ],
      },
      {
        id: 'registration-and-account',
        title: '2. Реєстрація та обліковий запис',
        paragraphs: [
          '2.1. Відвідувачі можуть вільно переглядати каталог, порівнювати товари та оформлювати замовлення через швидкий гостьовий чекаут (Guest Checkout) без обов’язкової реєстрації. Реєстрація є добровільною та відкриває доступ до історії замовлень, списку бажань, чатів і кабінету Продавця за умови надання достовірних даних.',
          '2.2. Користувач підтверджує, що досяг 18-річного віку та має повну цивільну дієздатність для укладення правочинів.',
        ],
        bullets: [
          'Ви несете повну відповідальність за збереження конфіденційності логіна та пароля.',
          'Усі дії, вчинені через ваш обліковий запис, вважаються вчиненими вами особисто.',
          'У разі підозри на несанкціонований доступ ви зобов’язані негайно повідомити службу підтримки EasyBuy.',
          'Заборонено створювати дублікати акаунтів для зловживання акціями, відгуками чи правилами платформи.',
        ],
      },
      {
        id: 'rights-and-responsibilities',
        title: "3. Права та обов'язки сторін",
        paragraphs: [
          '3.1. Покупець має право переглядати товари, порівнювати ціни та характеристики, отримувати достовірну інформацію про товар від Продавців, оформлювати замовлення та реалізовувати права споживача на повернення й гарантію.',
          '3.2. Продавець зобов’язаний надавати точні описи товарів, актуальні ціни та залишки на складі, а також забезпечувати своєчасну доставку товарів належної якості.',
          '3.3. Платформа залишає за собою право модерувати оголошення, запитувати документи верифікації у Продавців, тимчасово обмежувати доступ у разі порушень та сприяти врегулюванню спорів між Покупцями і Продавцями.',
        ],
      },
      {
        id: 'data-protection',
        title: '4. Захист персональних даних',
        paragraphs: [
          '4.1. EasyBuy обробляє персональні дані у суворій відповідності до Політики конфіденційності, Закону України «Про захист персональних даних» та застосовних стандартів GDPR.',
          '4.2. Персональні дані, зібрані під час реєстрації та оформлення замовлень (ім’я, номер телефону, електронна пошта, адреса доставки), використовуються виключно для надання сервісів маркетплейсу, організації доставки та покращення користувацького досвіду.',
          '4.3. Приймаючи цю Угоду, Користувач також підтверджує ознайомлення та згоду з Політикою конфіденційності EasyBuy.',
        ],
      },
      {
        id: 'platform-use',
        title: '5. Використання платформи',
        paragraphs: [
          '5.1. Користувачі зобов’язуються використовувати EasyBuy виключно у законних цілях та у спосіб, що не порушує права третіх осіб і не перешкоджає стабільній технічній роботі Платформи.',
        ],
        bullets: [
          'Заборонено публікувати неправдиві, оманливі, контрафактні або заборонені законом товари.',
          'Заборонено автоматизований збір даних (скрейпінг), реверс-інжиніринг або спроби обходу систем безпеки.',
          'Заборонено залишати образливі, наклепницькі чи шахрайські відгуки та повідомлення.',
        ],
      },
      {
        id: 'payments-and-refunds',
        title: '6. Оплата та повернення коштів',
        paragraphs: [
          '6.1. Ціни на Платформі вказуються в українських гривнях (UAH, ₴) відповідно до інформації під час оформлення замовлення.',
          '6.2. У тестовому режимі Public Beta (0% комісії платформи) EasyBuy не списує та не утримує кошти онлайн: оплата відбувається при отриманні (післяплата) або напряму Продавцю після підтвердження замовлення.',
          '6.3. Повернення або скасування замовлень, оплачених при отриманні чи напряму Продавцю, здійснюється безпосередньо Продавцем відповідно до правил повернення товарів та законодавства України.',
        ],
      },
      {
        id: 'limitation-of-liability',
        title: '7. Обмеження відповідальності',
        paragraphs: [
          '7.1. EasyBuy виступає як посередницька онлайн-платформа і не є безпосереднім виробником чи власником товарів, розміщених незалежними Продавцями, якщо прямо не зазначено інше.',
          '7.2. Платформа не несе відповідальності за непрямі збитки, упущену вигоду або тимчасові технічні збої, спричинені форс-мажорними обставинами, перебоями інтернет-провайдерів чи плановим обслуговуванням.',
          '7.3. Продавці несуть пряму юридичну відповідальність за якість, безпечність, автентичність товарів та відповідність їхніх характеристик опису.',
        ],
      },
      {
        id: 'intellectual-property',
        title: '8. Інтелектуальна власність',
        paragraphs: [
          '8.1. Усі торговельні марки, логотипи, елементи дизайну інтерфейсу, програмний код, тексти та графічні матеріали EasyBuy захищені законодавством про інтелектуальну власність і належать Платформі або її ліцензіарам.',
          '8.2. Користувачам заборонено копіювати, відтворювати, поширювати або використовувати в комерційних цілях будь-які матеріали Платформи без попередньої письмової згоди EasyBuy.',
        ],
      },
      {
        id: 'termination-of-use',
        title: '9. Припинення використання',
        paragraphs: [
          '9.1. Користувач має право видалити свій обліковий запис і припинити користування Платформою в будь-який момент за умови завершення всіх активних замовлень і фінансових розрахунків.',
          '9.2. EasyBuy залишає за собою право призупинити або остаточно заблокувати обліковий запис без попередження у разі грубого порушення цієї Угоди, шахрайських дій або систематичних обґрунтованих скарг.',
        ],
      },
      {
        id: 'changes-to-agreement',
        title: '10. Зміни до Угоди',
        paragraphs: [
          '10.1. EasyBuy може періодично оновлювати або змінювати цю Угоду користувача у зв’язку зі змінами законодавства, розвитком функціоналу платформи або вимогами безпеки.',
          '10.2. Оновлена редакція набуває чинності з моменту її публікації на цій сторінці. Подальше використання Платформи означає згоду Користувача з оновленими умовами.',
        ],
      },
      {
        id: 'dispute-resolution',
        title: '11. Вирішення спорів',
        paragraphs: [
          '11.1. Усі спори між Покупцями та Продавцями або між Користувачем і Платформою першочергово вирішуються шляхом переговорів та звернення до служби підтримки EasyBuy.',
          '11.2. Якщо спір не вдається врегулювати у досудовому порядку протягом 30 календарних днів, він підлягає розгляду у компетентному суді відповідно до чинного законодавства України.',
        ],
      },
    ] as AgreementSection[],
    closingNotice:
      'Продовжуючи користуватися платформою EasyBuy, ви підтверджуєте, що ця Угода користувача є обов’язковою до виконання, та погоджуєтеся дотримуватися всіх її положень.',
    privacyLinkLabel: 'Переглянути Політику конфіденційності',
  },
};

export default function UserAgreementPage() {
  const { locale } = useLanguage();
  const data = locale === 'en' ? content.en : content.ua;

  return (
    <div className="bg-[#f8f9fb] min-h-screen">
      <div className="max-w-[1109px] mx-auto px-4 py-10 md:py-14 font-dm text-[#071739]">
        <h1 className="text-[32px] md:text-[40px] font-bold text-[#104c9a] mb-8">
          {data.title}
        </h1>

        <div className="bg-white rounded-[16px] border border-[#e8edf1] shadow-sm p-6 md:p-10 space-y-8">
          <div className="border-b border-[#e8edf1] pb-6 space-y-3">
            <p className="text-sm font-medium text-[#787e86]">{data.updated}</p>
            <p className="text-[16px] leading-relaxed text-[#071739]">{data.intro}</p>
          </div>

          <div className="space-y-8">
            {data.sections.map((section) => (
              <section key={section.id} id={section.id} className="space-y-3">
                <h2 className="text-[20px] md:text-[22px] font-bold text-[#104c9a]">
                  {section.title}
                </h2>
                <div className="space-y-2.5 text-[15px] md:text-[16px] leading-relaxed text-[#071739]/90">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="list-disc pl-6 space-y-1.5 text-[15px] md:text-[16px] leading-relaxed text-[#071739]/90 pt-1">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#e8edf1] bg-[#f8f9fb] rounded-[12px] p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[15px] font-medium text-[#071739] leading-relaxed">
              {data.closingNotice}
            </p>
            <Link
              href="/privacy-policy"
              className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-[8px] bg-[#104c9a] text-white text-sm font-semibold hover:bg-[#0d3d7d] transition-colors"
            >
              {data.privacyLinkLabel}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
