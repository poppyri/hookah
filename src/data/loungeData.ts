export type HookahStrength = 'light' | 'medium' | 'strong';
export type StrengthFilter = 'all' | HookahStrength;
export type MenuCategory = 'hookah' | 'tea' | 'snacks';
export type ZoneId = 'main' | 'vip' | 'veranda';

export interface HookahItem {
  id: string;
  name: string;
  strength: HookahStrength;
  strengthLabel: string;
  brands: string;
  price: string;
  description: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
}

export interface ZoneInfo {
  id: ZoneId;
  tabLabel: string;
  tabIcon: string;
  title: string;
  bookingName: string;
  availability: string;
  capacity: string;
  description: string;
  deposit: string;
  slots: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface PromoItem {
  id: string;
  schedule: string;
  badgeValue: string;
  title: string;
  description: string;
  ctaLabel: string;
  defaultZone?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface MetroStation {
  id: string;
  name: string;
  shortName: string;
  walkTime: string;
  cx: number;
  cy: number;
  color: string;
}

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDD4MLUqTuFuD-v5I5xso6V9ig4XX_4VdgDoqWmjQx1NrY99nSpwpCO5Pa7TKF8LzWXz7ntOfAgkt83aOLPrFJZyBTDbak61C3pgTPbPNzsZ_B1YnxCrV2Hp7yfPuXiE1quP8w-FBZ27rKBI-gb8lbYYVh6S7AWK7R47eWfg5HUowphoa-HEjitg6LFKhM8JtJUuHemKuqtjXRaIKE-D8Bh-OZzIdEJ-EsXDA0UmP9q9bv8wZx5';

export const TEA_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDatEb_8VCCb4BWxAgq4R09xzcE-KCQJa5RY0aufrNf1pfbUKcSu72nsVBrWnmSFTWnl562KUgUZj5bNQKM8vWMxt-yMb8tBochNn2_ag-wMuci11h62VH1z16uY6iGSaB4-Fv5igS1N70NQd83h_oZl_kqXh0ERvdFxcU7wN_8Za3n513Ox2JcUiHfzgLBI4YJ6_HpMQObL52QupBD95nyXtRUhDZuMiVpCNvuK8pefhlOROXqtQ';

export const HOOKAH_ITEMS: HookahItem[] = [
  {
    id: 'smoky-grape',
    name: 'Дымный Виноград',
    strength: 'medium',
    strengthLabel: 'Средняя',
    brands: 'Darkside / Musthave',
    price: '1 900 ₽',
    description:
      'Терпкий красный виноград, лист чёрной смородины и мягкий хвойный оттенок на глиняной чаше.',
  },
  {
    id: 'white-peach-jasmine',
    name: 'Белый Персик и Жасмин',
    strength: 'light',
    strengthLabel: 'Лёгкая',
    brands: 'Daily Hookah / Element Air',
    price: '1 800 ₽',
    description:
      'Деликатный цветочный профиль с сочным персиком и лёгкой цитрусовой кислинкой на фанеле.',
  },
  {
    id: 'cedar-black-fig',
    name: 'Кедр и Чёрный Инжир',
    strength: 'strong',
    strengthLabel: 'Крепкая',
    brands: 'Tangiers / Satyr',
    price: '2 300 ₽',
    description:
      'Плотный сигарный лист с нотами копчёного инжира, древесной смолы и пряного кардамона.',
  },
  {
    id: 'spicy-grapefruit',
    name: 'Пряный Грейпфрут',
    strength: 'medium',
    strengthLabel: 'Средняя',
    brands: 'Blackburn / Overdose',
    price: '1 900 ₽',
    description:
      'Горьковатая цедра красного грейпфрута, розмарин и капля лесной ягоды на прямотоке.',
  },
  {
    id: 'whiskey-cherry-bark',
    name: 'Виски и Вишнёвая Кора',
    strength: 'strong',
    strengthLabel: 'Крепкая',
    brands: 'Trofimoff’s / Bonche',
    price: '2 600 ₽',
    description:
      'Выдержанный дуб, дикая вишня и тёплый табачный лист без искусственной сладости.',
  },
  {
    id: 'pear-bergamot',
    name: 'Груша в Бергамоте',
    strength: 'light',
    strengthLabel: 'Лёгкая',
    brands: 'Spectrum / Sebero',
    price: '1 800 ₽',
    description:
      'Сладкая запечённая груша, чай Эрл Грей и тонкий медовый шлейф.',
  },
];

export const TEA_BAR_ITEMS: MenuItem[] = [
  {
    id: 'da-hong-pao',
    name: 'Да Хун Пао',
    price: '950 ₽',
    description:
      'Утёсный улун сильной прожарки с нотами жареного ореха и карамели. Подача 800 мл на свече.',
  },
  {
    id: 'shu-puer-2016',
    name: 'Шу Пуэр 2016',
    price: '1 100 ₽',
    description:
      'Глубокий землистый настой с древесным послевкусием. Идеально к крепким табакам.',
  },
  {
    id: 'blackberry-thyme',
    name: 'Ежевика — Тимьян',
    price: '650 ₽',
    description:
      'Авторский домашний лимонад 450 мл на свежем пюре ежевики с веткой тимьяна.',
  },
  {
    id: 'matcha-tonic',
    name: 'Матча Тоник',
    price: '590 ₽',
    description:
      'Церемониальный зелёный чай Удзи с сухим цитрусовым тоником и льдом.',
  },
];

export const SNACK_ITEMS: MenuItem[] = [
  {
    id: 'cheese-platter',
    name: 'Сырное плато',
    price: '1 250 ₽',
    description:
      'Выдержанный пармезан, горгонзола, трюфельный мёд, пекан и инжир.',
  },
  {
    id: 'roastbeef-bruschetta',
    name: 'Брускетта с ростбифом',
    price: '780 ₽',
    description:
      'Тартин на закваске, томлёный ростбиф, вяленые томаты и соус тоннато.',
  },
  {
    id: 'chocolate-ganache',
    name: 'Шоколадный ганаш',
    price: '620 ₽',
    description:
      'Тёмный бельгийский шоколад 72% с морской солью и оливковым маслом.',
  },
];

export const ZONES: ZoneInfo[] = [
  {
    id: 'main',
    tabLabel: 'Основной зал',
    tabIcon: 'weekend',
    title: 'Основной зал',
    bookingName: 'Основной зал',
    availability: 'Свободно 4 стола',
    capacity: '2–6 гостей',
    description:
      'Мягкие кожаные ложи с высокой звукоизоляцией, приглушённый свет медных светильников и бесшумная приточная вентиляция.',
    deposit: 'Без депозита',
    slots: ['19:00', '20:30', '22:00'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDWP_wOgmqtlFCq0QtwZLEzxM6HlHOm9izYF7sxG6K93LedlJ1d5tmMjCU_2e0Gxqeb5ol4gO7P3YkIvSOu6XLr7NUnWhb_OPM5yx6h48rjrr9VX3WiPCF-jhNH_U-q4pCf06myk2RQ8ZOyPe_bLgbJKY0LJ3jPs_BX72FGHPgvZprD5FRJZiz-rYaBfSQojFxs01mWYz6YYJzyOIuNDITMUZ9MnZ481pmmwnqvGEgyvNyNb-HOAEqALg',
    imageAlt: 'Основной зал кальянной ПЕПЕЛ с кожаными диванами',
  },
  {
    id: 'vip',
    tabLabel: 'VIP-комната',
    tabIcon: 'meeting_room',
    title: 'VIP-комната «Кедр»',
    bookingName: 'VIP-комната «Кедр»',
    availability: 'Свободна с 20:30',
    capacity: 'до 10 гостей',
    description:
      'Изолированная комната с отдельной вытяжкой, экраном 75", PlayStation 5 Pro и персональным обслуживанием без посторонних глаз.',
    deposit: 'Депозит 8 000 ₽',
    slots: ['20:30', '23:30'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDvo5dnla_Trc6j31rMio_OMQ7-dXmoq9Eje1L5Ni8wXzKxLetBoFk6NfyM8U8RLyFzUL4Kwz4m9_deJI26syDNrHZHgRtvZj7p1iNzcnrcpHptmjTFH74FK2FFS1U70EgljgTPGZM-myXD6uF4Jmg_3za7aoIzGxACRnY3WaUcvwvKH-D4Q7glS2-CvoxVUwQoQYIh6ec-VUHxgRjJ5XGe4RSxv0_fap4Web64N40nAjbhtnEYaifT',
    imageAlt: 'Приватная VIP-комната Кедр в тёмном орехе',
  },
  {
    id: 'veranda',
    tabLabel: 'Веранда',
    tabIcon: 'deck',
    title: 'Крытая веранда',
    bookingName: 'Крытая веранда',
    availability: 'Свободно 2 стола',
    capacity: '2–4 гостя',
    description:
      'Уютная терраса во внутреннем дворе с инфракрасным обогревом, тёплыми пледами и мягким светом фонарей.',
    deposit: 'Без депозита',
    slots: ['19:00', '22:00'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDrK5XkN4TOiI9i-N_dmZtKvkvds3UUw9DKswezBIsaFgyGfWORvcp24d3jTxj4hmWoyV0Coek45u97uYs51bYSBhAqnR31zubo2Gn4PzVeRvy4SPSPSvfH7BO0o4uBGgPYU2ts1CV_v8Ms42cPjHIGXoaAENEKZMgX-9mXhII1JETqGx0gIs5-5G3RxPqBbO-0TJlF0OurjCRnlFLP9dcX7biaC_1YLAxfd6t81n2LkAcbVS7Zig',
    imageAlt: 'Крытая вечерняя веранда кальянной ПЕПЕЛ',
  },
];

export const PROMO_ITEMS: PromoItem[] = [
  {
    id: 'day-smoke',
    schedule: 'Пн–Чт • 16:00 – 19:00',
    badgeValue: '−25%',
    title: 'Дневной дым',
    description:
      'Любой кальян из классической линейки и чайник китайского чая по специальной дневной цене.',
    ctaLabel: 'Забронировать по акции',
  },
  {
    id: 'second-hookah-tea',
    schedule: 'Каждый день',
    badgeValue: 'В подарок',
    title: 'Чайная пара к второму кальяну',
    description:
      'При заказе второго кальяна на стол угощаем фирменным улуном Да Хун Пао или двумя домашними лимонадами.',
    ctaLabel: 'Выбрать стол',
  },
  {
    id: 'birthday',
    schedule: 'Именинникам',
    badgeValue: '−20%',
    title: 'День рождения в «ПЕПЕЛ»',
    description:
      'Скидка на весь чек в день рождения и три дня после. Действует и при бронировании VIP-комнаты «Кедр».',
    ctaLabel: 'Забронировать VIP',
    defaultZone: 'VIP-комната «Кедр»',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'advance-booking',
    question: 'Нужно ли бронировать стол заранее?',
    answer:
      'В будни с 16:00 до 19:00 обычно есть свободные столы без записи. На вечер пятницы, субботы и для VIP-комнаты «Кедр» рекомендуем закрепить бронь за 2–3 часа.',
  },
  {
    id: 'tobacco-free',
    question: 'Есть ли бестабачные или максимально лёгкие миксы?',
    answer:
      'Да, в нашей карте всегда есть лёгкие линейки на чайном листе и фруктовых смесях. Мастер подберёт мягкую забивку без удара по горлу.',
  },
  {
    id: 'byob-cake',
    question: 'Можно ли принести свой алкоголь или торт на день рождения?',
    answer:
      'Вы можете принести крепкие напитки при наличии чека (пробковый сбор 500 ₽ за бутылку) и праздничный торт — мы бесплатно подготовим подачу и приборы.',
  },
  {
    id: 'documents',
    question: 'Какие документы нужны на входе?',
    answer:
      'Посещение лаунжа строго с 18 лет. При себе необходимо иметь оригинал паспорта или водительского удостоверения.',
  },
];

export const METRO_STATIONS: MetroStation[] = [
  {
    id: 'okhotny-ryad',
    name: 'м. Охотный Ряд',
    shortName: 'М Охотный Ряд',
    walkTime: '6 мин пешком',
    cx: 670,
    cy: 110,
    color: '#7C3AED',
  },
  {
    id: 'arbatskaya',
    name: 'м. Арбатская',
    shortName: 'М Арбатская',
    walkTime: '8 мин пешком',
    cx: 110,
    cy: 370,
    color: '#FFB95F',
  },
  {
    id: 'tverskaya',
    name: 'м. Тверская',
    shortName: 'М Тверская',
    walkTime: '9 мин пешком',
    cx: 385,
    cy: 60,
    color: '#74D8BD',
  },
];

export const BOOKING_TIMES = [
  '16:00',
  '17:30',
  '19:00',
  '20:30',
  '22:00',
  '23:30',
  '01:00',
];

export const BOOKING_GUEST_OPTIONS = ['2 гостя', '4 гостя', '6–8 гостей'];
