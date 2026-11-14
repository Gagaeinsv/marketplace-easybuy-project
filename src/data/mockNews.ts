export type NewsCategory = 'features' | 'partners';

export type NewsHighlightIcon =
  | 'gift'
  | 'discount'
  | 'planning'
  | 'speed'
  | 'chat'
  | 'shield'
  | 'analytics'
  | 'orders'
  | 'stock'
  | 'verified'
  | 'global'
  | 'delivery';

export interface NewsSection {
  heading: string;
  paragraphs: string[];
}

export interface NewsHighlight {
  icon: NewsHighlightIcon;
  title: string;
  description: string;
}

export interface NewsStep {
  title: string;
  description: string;
}

export interface NewsLocalizedContent {
  title: string;
  excerpt: string;
  badge: string;
  intro: string;
  sections: NewsSection[];
  highlightsTitle: string;
  highlights: NewsHighlight[];
  stepsTitle: string;
  steps: NewsStep[];
  closingTitle: string;
  closingText: string;
  ctaLabel: string;
}

export interface NewsArticle {
  id: string;
  category: NewsCategory;
  date: string;
  ctaHref: string;
  accentColor: string;
  en: NewsLocalizedContent;
  ua: NewsLocalizedContent;
}

export const newsCategoryTitles: Record<NewsCategory, { en: string; ua: string }> = {
  features: {
    en: 'News about new features and capabilities',
    ua: 'Новини про нові функції та можливості',
  },
  partners: {
    en: 'News about partners and cooperation',
    ua: 'Новини про партнерів та співпрацю',
  },
};

export const mockNews: NewsArticle[] = [
  {
    id: 'wishlist-feature',
    category: 'features',
    date: '14.11.2026',
    ctaHref: '/catalogue',
    accentColor: '#4b99ff',
    en: {
      title: 'New: the ability to add products to your wish list!',
      excerpt:
        'Now you can add your favorite products to your wishlist and return to them at any time! All your favorite products are stored in your personal account. Just click on the heart ❤️ next to the product.',
      badge: 'New Feature',
      intro:
        'Shopping online is even more convenient on EasyBuy. We have launched a dedicated wish list so you never lose track of items you love, seasonal outfits, or gift ideas while browsing the marketplace.',
      sections: [
        {
          heading: 'What is a wish list and why is it needed?',
          paragraphs: [
            'A wish list is your personal collection of saved products inside your EasyBuy account. Instead of keeping dozens of open browser tabs or searching for the same item again, you can save any product in one click and return to it whenever you are ready to buy.',
            'Your saved products stay synced with your account across devices, making it effortless to compare options, track price drops, and move selected items straight into your shopping cart.',
          ],
        },
      ],
      highlightsTitle: 'Who benefits most from the wish list?',
      highlights: [
        {
          icon: 'gift',
          title: 'For those looking for gifts',
          description:
            'Save birthday, holiday, and special-occasion ideas in advance and pick the best option without rushing.',
        },
        {
          icon: 'discount',
          title: 'For those waiting for discounts',
          description:
            'Keep an eye on desired products and order them immediately when seasonal sales or special promotions start.',
        },
        {
          icon: 'planning',
          title: 'For convenient planning',
          description:
            'Organize upcoming wardrobe updates or home purchases in one place and add everything to your cart when ready.',
        },
      ],
      stepsTitle: 'How do I add a product to my wishlist?',
      steps: [
        {
          title: 'Find a product you like',
          description:
            'Browse the catalogue, sale section, or search results to open any product card or product detail page.',
        },
        {
          title: 'Click the heart icon',
          description:
            'Tap or click the heart icon next to the product title or on the top-right corner of the product card.',
        },
        {
          title: 'Open your wishlist anytime',
          description:
            'Click the heart icon in the header or open the Wishlist tab in your personal Buyer account to review saved items.',
        },
        {
          title: 'Move items to cart in one click',
          description:
            'When you are ready to order, add individual items or your entire saved list directly to the shopping cart.',
        },
      ],
      closingTitle: 'Start using your wish list today!',
      closingText: 'Take the first step — add your first item to your wishlist!',
      ctaLabel: 'Go to shopping',
    },
    ua: {
      title: 'Новинка: можливість додавати товари до списку бажань!',
      excerpt:
        'Тепер ви можете додавати улюблені товари до списку бажань і повертатися до них у будь-який момент! Усі вподобані товари зберігаються у вашому особистому кабінеті. Просто натисніть на сердечко ❤️ поруч із товаром.',
      badge: 'Нова функція',
      intro:
        'Покупки на EasyBuy стали ще зручнішими. Ми запустили повноцінний список бажань, щоб ви більше ніколи не губили вподобані речі, ідеї для подарунків або сезонні образи під час перегляду маркетплейсу.',
      sections: [
        {
          heading: 'Що таке список бажань і для чого він потрібен?',
          paragraphs: [
            'Список бажань — це ваша персональна добірка збережених товарів у кабінеті EasyBuy. Замість десятків відкритих вкладок у браузері або повторного пошуку ви можете зберегти будь-який товар в один клік і повернутися до нього в будь-який зручний час.',
            'Усі збережені позиції зберігаються у вашому профілі, тож ви легко зможете порівняти варіанти, дочекатися вигідної знижки та перенести обрані товари до кошика.',
          ],
        },
      ],
      highlightsTitle: 'Кому особливо стане у пригоді список бажань?',
      highlights: [
        {
          icon: 'gift',
          title: 'Для тих, хто шукає подарунки',
          description:
            'Зберігайте ідеї подарунків до свят і днів народжень заздалегідь, щоб обрати найкраще без поспіху.',
        },
        {
          icon: 'discount',
          title: 'Для тих, хто чекає на знижки',
          description:
            'Відстежуйте обрані товари та оформлюйте замовлення одразу, щойно на них з’являться акційні пропозиції.',
        },
        {
          icon: 'planning',
          title: 'Для зручного планування',
          description:
            'Формуйте список майбутніх покупок чи оновлення гардеробу в одному місці та купуйте, коли будете готові.',
        },
      ],
      stepsTitle: 'Як додати товар до списку бажань?',
      steps: [
        {
          title: 'Оберіть товар, який вам сподобався',
          description:
            'Перегляньте каталог, сторінку розпродажу або результати пошуку та знайдіть потрібну модель.',
        },
        {
          title: 'Натисніть на іконку сердечка',
          description:
            'Клікніть на сердечко на картці товару або безпосередньо на сторінці опису товару.',
        },
        {
          title: 'Переглядайте збережене будь-коли',
          description:
            'Відкрийте сторінку «Обране» у шапці сайту або розділ «Список бажань» у вашому кабінеті покупця.',
        },
        {
          title: 'Переносьте товари в кошик в один клік',
          description:
            'Коли будете готові до покупки, додайте окремий товар або весь список бажань прямо до кошика.',
        },
      ],
      closingTitle: 'Почніть користуватися списком бажань вже сьогодні!',
      closingText: 'Зробіть перший крок — додайте свій перший товар до списку бажань!',
      ctaLabel: 'До покупок',
    },
  },
  {
    id: 'mobile-app',
    category: 'features',
    date: '10.11.2026',
    ctaHref: '/catalogue',
    accentColor: '#104c9a',
    en: {
      title: 'Meet the new marketplace mobile app!',
      excerpt:
        'We are pleased to introduce our new mobile app! Now you can buy products even faster and more conveniently, view orders and communicate with sellers right from your mobile phone. Download the app from Google Play and the App Store.',
      badge: 'Mobile App',
      intro:
        'EasyBuy is now always at your fingertips. Our new iOS and Android mobile application brings the full marketplace experience to your smartphone with faster checkout, instant notifications, and direct seller messaging.',
      sections: [
        {
          heading: 'Everything you need for shopping on the go',
          paragraphs: [
            'The mobile app mirrors your EasyBuy web account: your cart, wishlist, saved delivery addresses, and order history synchronize automatically in real time.',
            'Push notifications keep you updated on shipment statuses, seller replies, and flash discounts so you never miss important updates.',
          ],
        },
      ],
      highlightsTitle: 'Key advantages of the EasyBuy mobile app',
      highlights: [
        {
          icon: 'speed',
          title: 'Fast mobile checkout',
          description:
            'Place orders in seconds with saved delivery details and instant online card or wallet payment.',
        },
        {
          icon: 'chat',
          title: 'Direct chat with sellers',
          description:
            'Ask about sizing, materials, or shipping directly in the built-in messenger and receive instant replies.',
        },
        {
          icon: 'shield',
          title: 'Real-time order tracking',
          description:
            'Follow every stage of your parcel delivery from seller confirmation to pickup at your branch.',
        },
      ],
      stepsTitle: 'How to get started with the app?',
      steps: [
        {
          title: 'Download EasyBuy',
          description:
            'Find EasyBuy on Google Play or the App Store and install the latest version on your smartphone.',
        },
        {
          title: 'Sign in to your account',
          description:
            'Log in with your existing EasyBuy email or phone number to sync your wishlist and orders.',
        },
        {
          title: 'Enable notifications',
          description:
            'Allow order and promotion alerts so you always know when your parcel arrives or a price drops.',
        },
      ],
      closingTitle: 'Take EasyBuy with you everywhere!',
      closingText: 'Take the first step — add your first item to your wishlist!',
      ctaLabel: 'Go to shopping',
    },
    ua: {
      title: 'Зустрічайте новий мобільний додаток маркетплейсу!',
      excerpt:
        'Ми раді представити наш новий мобільний додаток! Тепер купувати товари стало ще швидше та зручніше, а переглядати замовлення й спілкуватися з продавцями можна прямо з телефона. Завантажуйте додаток у Google Play та App Store.',
      badge: 'Мобільний додаток',
      intro:
        'EasyBuy тепер завжди під рукою. Наш новий мобільний додаток для iOS та Android об’єднує всі можливості маркетплейсу у вашому смартфоні: миттєвий пошук, швидке оформлення замовлень та прямий чат із продавцями.',
      sections: [
        {
          heading: 'Усе необхідне для комфортних покупок зі смартфона',
          paragraphs: [
            'Мобільний додаток повністю синхронізується з вашим веб-акаунтом EasyBuy: кошик, список бажань, адреси доставки та історія замовлень оновлюються автоматично.',
            'Push-сповіщення миттєво інформують про зміну статусу доставки, відповіді продавців та старт нових розпродажів.',
          ],
        },
      ],
      highlightsTitle: 'Головні переваги мобільного додатку',
      highlights: [
        {
          icon: 'speed',
          title: 'Швидке оформлення замовлення',
          description:
            'Оформлюйте покупки за кілька секунд завдяки збереженим адресам доставки та зручній онлайн-оплаті.',
        },
        {
          icon: 'chat',
          title: 'Прямий зв’язок із продавцями',
          description:
            'Уточнюйте розміри, склад тканини або терміни відправки у вбудованому чаті без зайвих дзвінків.',
        },
        {
          icon: 'shield',
          title: 'Відстеження посилок наживо',
          description:
            'Контролюйте кожен етап доставки — від підтвердження замовлення до прибуття у відділення.',
        },
      ],
      stepsTitle: 'Як почати користуватися додатком?',
      steps: [
        {
          title: 'Завантажте EasyBuy',
          description:
            'Знайдіть EasyBuy у Google Play або App Store та встановіть додаток на ваш смартфон.',
        },
        {
          title: 'Увійдіть у свій профіль',
          description:
            'Виконайте вхід за вашим email або номером телефону, щоб синхронізувати список бажань та замовлення.',
        },
        {
          title: 'Увімкніть сповіщення',
          description:
            'Отримуйте важливі оновлення щодо статусів доставки, нових повідомлень та персональних знижок.',
        },
      ],
      closingTitle: 'Відкривайте EasyBuy там, де вам зручно!',
      closingText: 'Зробіть перший крок — додайте свій перший товар до списку бажань!',
      ctaLabel: 'До покупок',
    },
  },
  {
    id: 'seller-account-update',
    category: 'features',
    date: '04.11.2026',
    ctaHref: '/catalogue',
    accentColor: '#071739',
    en: {
      title: 'Personal account update: more opportunities for sellers!',
      excerpt:
        "Now managing your store has become even easier! We've added new tools for sellers to your account: real-time sales analytics, detailed order reports, and a convenient stock management system. Manage your business more efficiently!",
      badge: 'Seller Tools',
      intro:
        'We continue to expand the EasyBuy Seller Dashboard so store owners and brand managers can monitor revenue, manage inventory, and process customer orders faster from a single workspace.',
      sections: [
        {
          heading: 'Smarter analytics and streamlined store operations',
          paragraphs: [
            'The updated Seller Cabinet introduces real-time conversion metrics, 7-day and 30-day revenue summaries, and structured order tables with instant payment and delivery filters.',
            'Sellers can also adjust product variations, stock quantities, and promotional campaigns in seconds without external spreadsheets.',
          ],
        },
      ],
      highlightsTitle: 'What is included in the Seller update?',
      highlights: [
        {
          icon: 'analytics',
          title: 'Real-time sales analytics',
          description:
            'Track store views, add-to-cart rates, and completed orders with clear period comparisons.',
        },
        {
          icon: 'orders',
          title: 'Detailed order reports',
          description:
            'Filter orders by payment or shipment status and export reports for accounting in one click.',
        },
        {
          icon: 'stock',
          title: 'Convenient stock management',
          description:
            'Update available sizes, colors, and stock remainders across your entire product catalogue effortlessly.',
        },
      ],
      stepsTitle: 'How to explore the new Seller tools?',
      steps: [
        {
          title: 'Open your Seller Dashboard',
          description:
            'Sign in as a seller and go to the General Overview panel in your dashboard.',
        },
        {
          title: 'Review performance metrics',
          description:
            'Switch between 7-day and 30-day ranges to analyze order volume, views, and store rating.',
        },
        {
          title: 'Update inventory and promotions',
          description:
            'Use the Products and Promotions tabs to keep stock accurate and launch seasonal discounts.',
        },
      ],
      closingTitle: 'Grow your store with EasyBuy!',
      closingText: 'Take the first step — explore the marketplace and discover top products today!',
      ctaLabel: 'Go to shopping',
    },
    ua: {
      title: 'Оновлення особистого кабінету: більше можливостей для продавців!',
      excerpt:
        'Керувати власним магазином стало ще простіше! Ми додали нові інструменти для продавців у вашому кабінеті: аналітику продажів у реальному часі, детальні звіти щодо замовлень та зручну систему керування складом. Розвивайте бізнес ефективніше!',
      badge: 'Для продавців',
      intro:
        'Ми продовжуємо вдосконалювати кабінет продавця EasyBuy, щоб власники магазинів та менеджери брендів могли контролювати продажі, залишки й замовлення в єдиному зручному просторі.',
      sections: [
        {
          heading: 'Глибша аналітика та швидше керування магазином',
          paragraphs: [
            'В оновленому кабінеті з’явилися показники переглядів, статистика додавань до кошика та порівняння результатів за 7 і 30 днів, а також розширені фільтри для таблиці замовлень.',
            'Продавці можуть швидко редагувати варіації товарів, залишки на складі та запускати акційні кампанії без сторонніх таблиць.',
          ],
        },
      ],
      highlightsTitle: 'Що з’явилося в новому кабінеті продавця?',
      highlights: [
        {
          icon: 'analytics',
          title: 'Аналітика продажів наживо',
          description:
            'Відстежуйте перегляди товарів, конверсію в кошик та динаміку доходу за обраний період.',
        },
        {
          icon: 'orders',
          title: 'Детальні звіти по замовленнях',
          description:
            'Фільтруйте замовлення за статусом оплати й доставки та формуйте експорт даних в один клік.',
        },
        {
          icon: 'stock',
          title: 'Зручний контроль залишків',
          description:
            'Оновлюйте доступні розміри, кольори та кількість товару на складі по всьому асортименту.',
        },
      ],
      stepsTitle: 'Як скористатися новими інструментами?',
      steps: [
        {
          title: 'Перейдіть у кабінет продавця',
          description:
            'Увійдіть у профіль продавця та відкрийте розділ «Загальний огляд» на головній панелі.',
        },
        {
          title: 'Проаналізуйте ключові метрики',
          description:
            'Перемикайте періоди на 7 або 30 днів, щоб оцінити кількість замовлень та рейтинг магазину.',
        },
        {
          title: 'Керуйте товарами та акціями',
          description:
            'Використовуйте вкладки «Товари» та «Акції» для оновлення залишків і створення вигідних пропозицій.',
        },
      ],
      closingTitle: 'Масштабуйте продажі разом з EasyBuy!',
      closingText: 'Зробіть перший крок — перегляньте актуальні пропозиції маркетплейсу вже зараз!',
      ctaLabel: 'До покупок',
    },
  },
  {
    id: 'brand-collaboration',
    category: 'partners',
    date: '12.11.2026',
    ctaHref: '/catalogue',
    accentColor: '#4b99ff',
    en: {
      title: 'New collaboration with famous brands!',
      excerpt:
        'We are happy to welcome new partners to our marketplace! We now have products from such famous brands as Nike, Adidas, Samsung and Apple available. Buy original products from leading manufacturers from all over the world!',
      badge: 'Global Partners',
      intro:
        'EasyBuy continues to expand its network of official brand partners. Starting this month, verified flagship collections from Nike, Adidas, Samsung, and Apple are officially available in our catalogue.',
      sections: [
        {
          heading: '100% original products from official partners',
          paragraphs: [
            'Every partner store undergoes strict verification so shoppers can purchase authentic footwear, sportswear, smartphones, and accessories with full manufacturer warranty.',
            'Alongside global leaders, EasyBuy continues to highlight independent Ukrainian designers and local manufacturers on equal footing.',
          ],
        },
      ],
      highlightsTitle: 'What our brand partnerships guarantee',
      highlights: [
        {
          icon: 'verified',
          title: 'Verified authenticity',
          description:
            'All products from partner stores include official manufacturer certification and quality guarantees.',
        },
        {
          icon: 'global',
          title: 'Latest global collections',
          description:
            'Get early access to seasonal drops, flagship electronics, and exclusive limited-edition releases.',
        },
        {
          icon: 'delivery',
          title: 'Fast nationwide delivery',
          description:
            'Orders from official partner warehouses ship within 1–3 business days across the country.',
        },
      ],
      stepsTitle: 'How to shop official brand collections?',
      steps: [
        {
          title: 'Open the Catalogue or Sale page',
          description:
            'Navigate to the Catalogue or Sale section from the top menu to browse all current offers.',
        },
        {
          title: 'Filter by Brand',
          description:
            'Use the Brand filter in the left sidebar to select Nike, Adidas, Samsung, Apple, or other favorite labels.',
        },
        {
          title: 'Order with buyer protection',
          description:
            'Enjoy secure payment, 14-day easy returns, and official warranty coverage on every purchase.',
        },
      ],
      closingTitle: 'Discover original brands on EasyBuy!',
      closingText: 'Take the first step — add your first item to your wishlist!',
      ctaLabel: 'Go to shopping',
    },
    ua: {
      title: 'Нова співпраця з відомими брендами!',
      excerpt:
        'Ми раді вітати нових партнерів на нашому маркетплейсі! Відтепер у нас доступні товари від таких відомих брендів, як Nike, Adidas, Samsung та Apple. Купуйте оригінальну продукцію провідних світових виробників!',
      badge: 'Світові бренди',
      intro:
        'EasyBuy продовжує розширювати мережу офіційних партнерів. Відтепер у нашому каталозі представлені перевірені колекції світових брендів Nike, Adidas, Samsung та Apple із гарантією оригінальності.',
      sections: [
        {
          heading: '100% оригінальні товари від офіційних партнерів',
          paragraphs: [
            'Кожен партнерський магазин проходить ретельну перевірку документів, щоб покупці отримували виключно автентичний одяг, взуття, електроніку та аксесуари з офіційною гарантією виробника.',
            'Поряд зі світовими лідерами, EasyBuy продовжує активно підтримувати українські бренди та локальних виробників.',
          ],
        },
      ],
      highlightsTitle: 'Що гарантує партнерство з відомими брендами',
      highlights: [
        {
          icon: 'verified',
          title: 'Перевірена оригінальність',
          description:
            'Усі товари від офіційних партнерів мають сертифікати якості та гарантію від виробника.',
        },
        {
          icon: 'global',
          title: 'Актуальні світові колекції',
          description:
            'Отримуйте швидкий доступ до нових сезонних релізів, флагманських гаджетів та ексклюзивних лінійок.',
        },
        {
          icon: 'delivery',
          title: 'Швидка доставка по країні',
          description:
            'Замовлення зі складів офіційних партнерів відправляються протягом 1–3 робочих днів.',
        },
      ],
      stepsTitle: 'Як знайти товари офіційних брендів?',
      steps: [
        {
          title: 'Відкрийте Каталог або Розпродаж',
          description:
            'Перейдіть до розділу «Каталог» чи «Розпродаж» у головному меню сайту.',
        },
        {
          title: 'Скористайтеся фільтром за брендом',
          description:
            'Оберіть потрібний бренд у бічній панелі фільтрів, щоб побачити доступний асортимент.',
        },
        {
          title: 'Замовляйте із захистом покупця',
          description:
            'Оформлюйте покупку з безпечною оплатою, гарантією та можливістю повернення протягом 14 днів.',
        },
      ],
      closingTitle: 'Обирайте оригінальні бренди на EasyBuy!',
      closingText: 'Зробіть перший крок — додайте свій перший товар до списку бажань!',
      ctaLabel: 'До покупок',
    },
  },
  {
    id: 'ukrainian-brands-support',
    category: 'partners',
    date: '06.11.2026',
    ctaHref: '/catalogue',
    accentColor: '#104c9a',
    en: {
      title: 'Supporting Ukrainian brands: 50+ local makers joined EasyBuy!',
      excerpt:
        'More than 50 Ukrainian clothing, footwear, and accessory manufacturers have opened their official storefronts on EasyBuy. Discover unique local collections with fast nationwide delivery.',
      badge: 'Local Makers',
      intro:
        'We are proud to partner with independent Ukrainian brands that combine high-quality natural fabrics, modern tailoring, and thoughtful everyday comfort.',
      sections: [
        {
          heading: 'A dedicated showcase for Ukrainian manufacturers',
          paragraphs: [
            'From Kyiv and Lviv to Kharkiv and Odesa, local workshops now have direct access to thousands of EasyBuy shoppers without intermediary markups.',
            'Every local partner storefront displays verified production details, customer reviews, and direct messaging with the brand team.',
          ],
        },
      ],
      highlightsTitle: 'Why shop Ukrainian brands on EasyBuy?',
      highlights: [
        {
          icon: 'verified',
          title: 'Direct from manufacturers',
          description:
            'Fair pricing without extra retail markups and transparent information about materials and sizing.',
        },
        {
          icon: 'planning',
          title: 'Unique limited collections',
          description:
            'Discover capsule drops and seasonal knitwear crafted in small batches by local designers.',
        },
        {
          icon: 'delivery',
          title: 'Express dispatch',
          description:
            'Most local partner warehouses ship orders placed before 14:00 on the very same day.',
        },
      ],
      stepsTitle: 'How to discover local partner stores?',
      steps: [
        {
          title: 'Visit the Home or Catalogue page',
          description:
            'Look for the Ukrainian Brands showcase block or browse categories in the catalogue.',
        },
        {
          title: 'Open any brand storefront',
          description:
            'Click a seller name on a product card to view their full store profile, rating, and catalog.',
        },
        {
          title: 'Subscribe for new arrivals',
          description:
            'Follow your favorite local sellers to receive alerts whenever new collections launch.',
        },
      ],
      closingTitle: 'Support local creators with every order!',
      closingText: 'Take the first step — add your first item to your wishlist!',
      ctaLabel: 'Go to shopping',
    },
    ua: {
      title: 'Підтримка українських брендів: понад 50 локальних виробників на EasyBuy!',
      excerpt:
        'Понад 50 українських виробників одягу, взуття та аксесуарів відкрили свої офіційні магазини на EasyBuy. Відкривайте унікальні локальні колекції зі швидкою доставкою по всій Україні.',
      badge: 'Українські бренди',
      intro:
        'Ми пишаємося співпрацею з незалежними українськими брендами, які поєднують якісні матеріали, сучасний крій та увагу до кожної деталі.',
      sections: [
        {
          heading: 'Окрема вітрина для українських виробників',
          paragraphs: [
            'Виробники з Києва, Львова, Харкова, Одеси та інших міст отримали прямий доступ до тисяч покупців EasyBuy без зайвих націнок посередників.',
            'У кожному магазині партнера доступні перевірені дані про компанію, відгуки покупців та прямий чат із представниками бренду.',
          ],
        },
      ],
      highlightsTitle: 'Чому варто обирати українські бренди на EasyBuy?',
      highlights: [
        {
          icon: 'verified',
          title: 'Напряму від виробника',
          description:
            'Чесні ціни без додаткових націнок та точна інформація про склад матеріалів і розмірну сітку.',
        },
        {
          icon: 'planning',
          title: 'Унікальні лімітовані речі',
          description:
            'Знаходьте капсульні колекції та сезонний трикотаж, створені невеликими партіями українськими дизайнерами.',
        },
        {
          icon: 'delivery',
          title: 'Швидке відправлення',
          description:
            'Більшість локальних партнерів відправляють замовлення, оформлені до 14:00, у той самий день.',
        },
      ],
      stepsTitle: 'Як знайти магазини українських брендів?',
      steps: [
        {
          title: 'Перегляньте добірку на головній або в каталозі',
          description:
            'Зверніть увагу на секцію «Українські бренди» або відкрийте загальний каталог товарів.',
        },
        {
          title: 'Перейдіть на сторінку магазину',
          description:
            'Натисніть на назву продавця в картці товару, щоб побачити весь асортимент і відгуки.',
        },
        {
          title: 'Підписуйтеся на новинки',
          description:
            'Стежте за улюбленими брендами, щоб першими дізнаватися про свіжі колекції.',
        },
      ],
      closingTitle: 'Підтримуйте українське з кожною покупкою!',
      closingText: 'Зробіть перший крок — додайте свій перший товар до списку бажань!',
      ctaLabel: 'До покупок',
    },
  },
  {
    id: 'logistics-partnership',
    category: 'partners',
    date: '01.11.2026',
    ctaHref: '/catalogue',
    accentColor: '#071739',
    en: {
      title: 'Expanded logistics partnership for faster nationwide delivery!',
      excerpt:
        'EasyBuy has strengthened cooperation with leading delivery operators to cut transit times and offer more pickup branches and parcel lockers across the country.',
      badge: 'Logistics',
      intro:
        'Reliable and predictable delivery is at the core of great online shopping. Our expanded logistics partnership introduces shorter dispatch windows and wider parcel locker coverage.',
      sections: [
        {
          heading: 'Faster shipping and flexible pickup options',
          paragraphs: [
            'Buyers can now choose between Nova Poshta branches, 24/7 parcel lockers, courier delivery to their doorstep, or Ukrposhta branches during checkout.',
            'Automated tracking syncs directly with your EasyBuy profile so you receive instant notifications the moment your order arrives.',
          ],
        },
      ],
      highlightsTitle: 'How the delivery upgrade improves your orders',
      highlights: [
        {
          icon: 'delivery',
          title: '1–3 day standard delivery',
          description:
            'Optimized sorting routes ensure most in-stock orders reach major cities within 24 to 48 hours.',
        },
        {
          icon: 'global',
          title: 'Thousands of parcel lockers',
          description:
            'Pick up packages at any hour near your home or office without waiting in branch queues.',
        },
        {
          icon: 'shield',
          title: 'Protected cash-on-delivery',
          description:
            'Inspect your items upon arrival before confirming payment with full buyer protection.',
        },
      ],
      stepsTitle: 'How to select your preferred delivery method?',
      steps: [
        {
          title: 'Add items to your cart',
          description:
            'Choose your desired products and click Checkout from the cart drawer or profile cart page.',
        },
        {
          title: 'Pick your delivery operator',
          description:
            'At the Delivery step, choose branch pickup, parcel locker, or courier delivery and enter your city.',
        },
        {
          title: 'Track your parcel in My Orders',
          description:
            'Monitor dispatch and arrival updates right inside your Buyer account.',
        },
      ],
      closingTitle: 'Enjoy fast and convenient delivery on EasyBuy!',
      closingText: 'Take the first step — add your first item to your wishlist!',
      ctaLabel: 'Go to shopping',
    },
    ua: {
      title: 'Розширення логістичного партнерства для ще швидшої доставки!',
      excerpt:
        'EasyBuy поглибив співпрацю з провідними логістичними операторами, щоб скоротити час доставки та додати ще більше доступних відділень і поштоматів по всій країні.',
      badge: 'Логістика',
      intro:
        'Швидка та передбачувана доставка — основа комфортного онлайн-шопінгу. Завдяки розширеному партнерству з перевізниками замовлення надходять ще оперативніше.',
      sections: [
        {
          heading: 'Більше способів отримання та менше очікування',
          paragraphs: [
            'Під час оформлення замовлення покупці можуть обрати доставку у відділення або цілодобовий поштомат Нової Пошти, кур’єрську доставку до дверей чи відділення Укрпошти.',
            'Трекінг посилки автоматично підтягується до вашого кабінету, а повідомлення про прибуття надходять миттєво.',
          ],
        },
      ],
      highlightsTitle: 'Переваги оновленої логістики EasyBuy',
      highlights: [
        {
          icon: 'delivery',
          title: 'Доставка за 1–3 дні',
          description:
            'Оптимізована маршрутизація дозволяє доставляти більшість замовлень між великими містами за 1–2 доби.',
        },
        {
          icon: 'global',
          title: 'Тисячі поштоматів поруч',
          description:
            'Забирайте посилки у зручний для вас час біля дому чи офісу без черг у відділеннях.',
        },
        {
          icon: 'shield',
          title: 'Безпечна післяплата',
          description:
            'Оглядайте товар під час отримання перед остаточним розрахунком із повним захистом покупця.',
        },
      ],
      stepsTitle: 'Як обрати зручний спосіб доставки?',
      steps: [
        {
          title: 'Додайте обрані товари до кошика',
          description:
            'Перейдіть до оформлення замовлення з бічного кошика або відповідної вкладки профілю.',
        },
        {
          title: 'Оберіть перевізника та відділення',
          description:
            'На кроці «Доставка» вкажіть місто, зручне відділення, поштомат або адресу для кур’єра.',
        },
        {
          title: 'Стежте за статусом у «Моїх замовленнях»',
          description:
            'Контролюйте рух посилки в реальному часі прямо з особистого кабінету.',
        },
      ],
      closingTitle: 'Отримуйте замовлення швидко та без турбот!',
      closingText: 'Зробіть перший крок — додайте свій перший товар до списку бажань!',
      ctaLabel: 'До покупок',
    },
  },
];

export function getNewsByCategory(category: NewsCategory): NewsArticle[] {
  return mockNews.filter((item) => item.category === category);
}

export function getNewsById(id: string): NewsArticle | undefined {
  return mockNews.find((item) => item.id === id);
}
