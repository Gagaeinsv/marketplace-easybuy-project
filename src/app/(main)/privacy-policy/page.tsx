'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

interface PolicySection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const content = {
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated: November 2026',
    intro:
      'At EasyBuy, we value your privacy and are committed to protecting your personal data in accordance with the General Data Protection Regulation (GDPR) and the Law of Ukraine "On Personal Data Protection".',
    sections: [
      {
        id: 'general-provisions',
        title: '1. General Provisions',
        paragraphs: [
          '1.1. This Privacy Policy explains how EasyBuy ("we", "our", "Platform") collects, stores, processes, and protects personal data provided by Buyers, Sellers, and visitors when using our website and marketplace services.',
          '1.2. By using EasyBuy, creating an account, or placing an order, you acknowledge the data practices described in this Policy.',
        ],
      },
      {
        id: 'what-data-we-collect',
        title: '2. What Personal Data We Collect',
        paragraphs: [
          'We collect only the information necessary to provide secure and convenient marketplace services:',
        ],
        bullets: [
          'Identity and contact details: full name, email address, phone number, and date of birth (optional).',
          'Delivery and billing data: shipping address, Nova Poshta / Ukrposhta branch details, and order history.',
          'Account and seller verification data: encrypted password, store profile details, business registration info for Sellers.',
          'Technical and usage data: IP address, browser type, device identifiers, session cookies, and viewed product history.',
        ],
      },
      {
        id: 'how-we-use-data',
        title: '3. How We Use Your Personal Data',
        paragraphs: [
          'Your personal data is processed strictly for legitimate operational purposes:',
        ],
        bullets: [
          'Creating and managing your Buyer or Seller account.',
          'Processing orders, facilitating payments, and coordinating parcel delivery with carriers.',
          'Communicating order updates, return statuses, and responding to customer support inquiries.',
          'Preventing fraud, ensuring platform security, and enforcing our User Agreement.',
          'Personalizing product recommendations and sending promotional offers when you have opted in.',
        ],
      },
      {
        id: 'legal-basis',
        title: '4. Legal Basis for Processing Personal Data',
        paragraphs: [
          'Under GDPR and Ukrainian data protection law, we rely on the following legal bases to process your information:',
        ],
        bullets: [
          'Performance of a contract: processing necessary to fulfill your purchases, deliveries, and Seller services.',
          'Legal obligation: compliance with tax, accounting, e-commerce, and consumer protection legislation.',
          'Legitimate interests: platform security, fraud prevention, analytics, and service improvement.',
          'Consent: where you explicitly subscribe to marketing newsletters or optional cookies.',
        ],
      },
      {
        id: 'disclosure-of-data',
        title: '5. Disclosure of Your Personal Data',
        paragraphs: [
          'We never sell your personal data to third parties. We may share necessary information strictly with trusted partners involved in fulfilling your services:',
        ],
        bullets: [
          'Independent Sellers on EasyBuy (only the details required to ship and support your specific order).',
          'Logistics and delivery providers (such as Nova Poshta and Ukrposhta).',
          'Certified payment gateways processing card and digital wallet transactions securely.',
          'State authorities, strictly when required by applicable law or valid court order.',
        ],
      },
      {
        id: 'data-protection-rights',
        title: '6. Your Data Protection Rights',
        paragraphs: [
          'In accordance with GDPR and the Law of Ukraine "On Personal Data Protection", you have the right to:',
        ],
        bullets: [
          'Access your personal data and obtain a copy of the information we hold about you.',
          'Rectify inaccurate or incomplete personal details directly in your profile settings or via support.',
          'Request erasure ("right to be forgotten") when data is no longer needed for legal or contractual purposes.',
          'Restrict or object to certain types of processing, including direct marketing.',
          'Withdraw consent at any time without affecting the lawfulness of prior processing.',
          'Lodge a complaint with the Ukrainian Parliament Commissioner for Human Rights or a relevant EU supervisory authority.',
        ],
      },
      {
        id: 'cookies',
        title: '7. Cookies and Other Tracking Technologies',
        paragraphs: [
          '7.1. EasyBuy uses essential cookies to keep you signed in, preserve your shopping cart and wishlist items, and remember your language preference (UA / EN).',
          '7.2. Analytical and functional cookies help us understand how users interact with the catalogue so we can improve navigation and search relevance. You can manage or disable non-essential cookies in your browser settings at any time.',
        ],
      },
      {
        id: 'security',
        title: '8. Security of Personal Data',
        paragraphs: [
          '8.1. We implement modern technical and organizational safeguards, including HTTPS/TLS encryption, hashed password storage, role-based access controls, and continuous security monitoring.',
          '8.2. Payment card details are processed exclusively through PCI-DSS compliant payment providers and are never stored in plain text on EasyBuy servers.',
        ],
      },
      {
        id: 'retention',
        title: '9. Retention of Personal Data',
        paragraphs: [
          '9.1. We retain your personal data only for as long as your account remains active or as needed to fulfill contractual obligations, resolve disputes, and comply with statutory tax and accounting retention periods.',
          '9.2. When data is no longer required, it is securely deleted or anonymized.',
        ],
      },
      {
        id: 'changes-to-policy',
        title: '10. Changes to this Policy',
        paragraphs: [
          '10.1. We may update this Privacy Policy from time to time to reflect legal updates or new platform capabilities. Any revisions will be posted on this page with an updated effective date.',
        ],
      },
      {
        id: 'contacts',
        title: '11. Contact Information (Public Beta Status)',
        paragraphs: [
          'EasyBuy currently operates in a non-commercial Public Beta testing mode without an active legal entity postal address or telephone hotline yet.',
          'All privacy, data deletion, and user support inquiries are currently accepted through the platform’s internal Help / Support section. Official legal entity and public contact details will be published here prior to commercial launch.',
        ],
        bullets: [
          'Support & Privacy Requests: via the internal Help / Support section in your profile (/profile?section=help)',
          'Operating Mode: Non-commercial Public Beta (0% platform commission)',
        ],
      },
      {
        id: 'additional-provisions',
        title: '12. Additional Provisions',
        paragraphs: [
          '12.1. EasyBuy services are not intended for persons under the age of 18 without parental or guardian consent. If we learn that we have inadvertently collected data from a minor, we will promptly delete it.',
          '12.2. Where personal data is transferred outside Ukraine or the EEA for cloud hosting or payment processing, EasyBuy ensures appropriate safeguards such as Standard Contractual Clauses.',
        ],
      },
    ] as PolicySection[],
    closingTitle: 'Thank you for using EasyBuy!',
    closingSubtitle: 'Your trust and security are our top priority.',
    agreementLinkLabel: 'Read User Agreement',
  },
  ua: {
    title: 'Політика конфіденційності',
    updated: 'Останнє оновлення: листопад 2026',
    intro:
      'У EasyBuy ми цінуємо вашу приватність та зобов’язуємося захищати ваші персональні дані відповідно до Загального регламенту про захист даних (GDPR) та Закону України «Про захист персональних даних».',
    sections: [
      {
        id: 'general-provisions',
        title: '1. Загальні положення',
        paragraphs: [
          '1.1. Ця Політика конфіденційності описує, як EasyBuy («ми», «Платформа») збирає, зберігає, обробляє та захищає персональні дані Покупців, Продавців і відвідувачів під час користування вебсайтом та сервісами маркетплейсу.',
          '1.2. Користуючись EasyBuy, створюючи обліковий запис або оформлюючи замовлення, ви підтверджуєте ознайомлення з правилами обробки даних, викладеними в цій Політиці.',
        ],
      },
      {
        id: 'what-data-we-collect',
        title: '2. Які персональні дані ми збираємо',
        paragraphs: [
          'Ми збираємо лише ті дані, які необхідні для надання безпечних і зручних сервісів маркетплейсу:',
        ],
        bullets: [
          'Ідентифікаційні та контактні дані: ім’я та прізвище, електронна пошта, номер телефону, дата народження (за бажанням).',
          'Дані для доставки та оплати: адреса доставки, відділення Нової Пошти або Укрпошти, історія замовлень.',
          'Дані облікового запису та верифікації Продавця: зашифрований пароль, профіль магазину, реєстраційні дані підприємця.',
          'Технічні дані: IP-адреса, тип браузера, ідентифікатори пристрою, файли cookie та історія переглянутих товарів.',
        ],
      },
      {
        id: 'how-we-use-data',
        title: '3. Як ми використовуємо ваші персональні дані',
        paragraphs: [
          'Ваші персональні дані використовуються виключно для законних операційних цілей:',
        ],
        bullets: [
          'Створення та адміністрування вашого кабінету Покупця або Продавця.',
          'Обробка замовлень, проведення платежів та організація доставки поштовими операторами.',
          'Надсилання повідомлень про статус замовлення чи повернення, а також відповіді на звернення до підтримки.',
          'Запобігання шахрайству, забезпечення кібербезпеки та виконання Угоди користувача.',
          'Персоналізація рекомендацій і надсилання акційних пропозицій за вашою згодою.',
        ],
      },
      {
        id: 'legal-basis',
        title: '4. Правові підстави обробки персональних даних',
        paragraphs: [
          'Відповідно до GDPR та законодавства України ми обробляємо персональні дані на таких підставах:',
        ],
        bullets: [
          'Виконання договору: обробка, необхідна для оформлення покупок, доставки та роботи сервісів Продавця.',
          'Юридичний обов’язок: дотримання вимог податкового, бухгалтерського законодавства та захисту прав споживачів.',
          'Законний інтерес: захист платформи від зловживань, аналітика та покращення якості сервісу.',
          'Згода користувача: для маркетингових розсилок або необов’язкових аналітичних файлів cookie.',
        ],
      },
      {
        id: 'disclosure-of-data',
        title: '5. Передача та розкриття персональних даних',
        paragraphs: [
          'Ми ніколи не продаємо ваші персональні дані третім особам. Необхідна інформація може передаватися виключно перевіреним партнерам для виконання вашого замовлення:',
        ],
        bullets: [
          'Незалежним Продавцям на EasyBuy (лише дані, потрібні для відправки конкретного замовлення).',
          'Службам доставки та логістичним операторам (Нова Пошта, Укрпошта тощо).',
          'Сертифікованим платіжним сервісам для безпечного проведення оплат.',
          'Державним органам виключно у випадках, прямо передбачених законом.',
        ],
      },
      {
        id: 'data-protection-rights',
        title: '6. Ваші права щодо захисту персональних даних',
        paragraphs: [
          'Згідно з GDPR та Законом України «Про захист персональних даних» ви маєте право:',
        ],
        bullets: [
          'Отримувати доступ до своїх персональних даних та запитувати їх копію.',
          'Виправляти неточні чи неповні дані в налаштуваннях профілю або через службу підтримки.',
          'Вимагати видалення даних («право на забуття»), якщо немає законних підстав для їх подальшого зберігання.',
          'Обмежувати обробку даних або заперечувати проти прямого маркетингу.',
          'Відкликати надану згоду в будь-який момент.',
          'Звертатися зі скаргою до Уповноваженого Верховної Ради України з прав людини або наглядового органу ЄС.',
        ],
      },
      {
        id: 'cookies',
        title: '7. Файли cookie та інші технології відстеження',
        paragraphs: [
          '7.1. EasyBuy використовує необхідні файли cookie для збереження авторизації, товарів у кошику та списку бажань, а також обраної мови інтерфейсу (UA / EN).',
          '7.2. Аналітичні cookie допомагають нам покращувати навігацію та релевантність пошуку. Ви можете керувати налаштуваннями cookie у своєму браузері в будь-який час.',
        ],
      },
      {
        id: 'security',
        title: '8. Безпека персональних даних',
        paragraphs: [
          '8.1. Ми застосовуємо сучасні технічні та організаційні заходи захисту, зокрема шифрування HTTPS/TLS, хешування паролів, розмежування доступу та постійний моніторинг безпеки.',
          '8.2. Реквізити платіжних карток обробляються виключно сертифікованими за стандартом PCI-DSS платіжними провайдерами і не зберігаються на серверах EasyBuy у відкритому вигляді.',
        ],
      },
      {
        id: 'retention',
        title: '9. Зберігання персональних даних',
        paragraphs: [
          '9.1. Персональні дані зберігаються протягом строку активності вашого облікового запису або періоду, необхідного для виконання договірних зобов’язань, врегулювання спорів та дотримання вимог податкового законодавства.',
          '9.2. Після завершення строку зберігання дані безпечно видаляються або знеособлюються.',
        ],
      },
      {
        id: 'changes-to-policy',
        title: '10. Зміни до цієї Політики',
        paragraphs: [
          '10.1. Ми можемо час від часу оновлювати цю Політику конфіденційності відповідно до змін у законодавстві або нових можливостей Платформи. Актуальна версія завжди доступна на цій сторінці.',
        ],
      },
      {
        id: 'contacts',
        title: '11. Контактна інформація (Статус Public Beta)',
        paragraphs: [
          'Наразі платформа EasyBuy працює в некомерційному тестовому режимі Public Beta та ще не має активної юридичної адреси чи телефонної гарячої лінії.',
          'Усі звернення щодо конфіденційності, видалення персональних даних і підтримки приймаються через внутрішній розділ «Підтримка та FAQ» на платформі. Офіційні юридичні реквізити та публічні контакти будуть опубліковані до комерційного запуску.',
        ],
        bullets: [
          'Звернення з питань підтримки та приватності: через внутрішній розділ «Підтримка та FAQ» (/profile?section=help)',
          'Режим роботи: некомерційна Public Beta (0% комісії платформи)',
        ],
      },
      {
        id: 'additional-provisions',
        title: '12. Додаткові положення',
        paragraphs: [
          '12.1. Сервіси EasyBuy не призначені для осіб віком до 18 років без згоди батьків або законних опікунів. Якщо нам стане відомо про випадковий збір даних неповнолітньої особи, ми негайно їх видалимо.',
          '12.2. У разі транскордонної передачі даних для хостингу чи платіжних операцій EasyBuy забезпечує належний рівень захисту відповідно до міжнародних стандартів.',
        ],
      },
    ] as PolicySection[],
    closingTitle: 'Дякуємо за користування EasyBuy!',
    closingSubtitle: 'Ваша довіра та безпека — наш головний пріоритет.',
    agreementLinkLabel: 'Переглянути Угоду користувача',
  },
};

export default function PrivacyPolicyPage() {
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
              <section key={section.id} id={section.id} className="space-y-3 scroll-mt-24">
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
            <div>
              <p className="text-[18px] font-bold text-[#104c9a]">{data.closingTitle}</p>
              <p className="text-sm text-[#787e86] mt-1">{data.closingSubtitle}</p>
            </div>
            <Link
              href="/user-agreement"
              className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-[8px] bg-[#104c9a] text-white text-sm font-semibold hover:bg-[#0d3d7d] transition-colors"
            >
              {data.agreementLinkLabel}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
