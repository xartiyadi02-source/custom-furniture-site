export const brand = 'T&K Furniture'
export const brandLogo = '/images/tk-furniture-logo.png'
export const defaultLanguage = 'cs'
export const languages = { cs: 'Čeština', en: 'English', ru: 'Русский' }
export type Language = keyof typeof languages

export const contacts = {
  phone: '+420 705 912 899',
  phoneHref: 'tel:+420705912899',
  email: '',
  address: '',
  socials: [] as { label: string; href: string }[],
}

export const wardrobePrice = 9900
export const heroImage = '/images/hero/kitchen-visualization.png'

export function formatPrice(amount: number, language: Language) {
  return `${new Intl.NumberFormat(language).format(amount)}\u00a0Kč`
}

type ProjectCopy = { title: string; alt: string }
type Project = {
  src: string
  price: number | null
  placeholder?: boolean
  text: Record<Language, ProjectCopy>
}

// Галерея: price — подтверждённая цена в Kč. null показывает «Цена по запросу».
export const projects: Project[] = [
  {
    src: '/images/projects/wardrobe-placeholder.png', price: null, placeholder: true,
    text: {
      cs: { title: 'Vestavěná skříň', alt: 'Nákres vestavěné skříně se třemi dveřmi' },
      en: { title: 'Built-in wardrobe', alt: 'Drawing of a three-door built-in wardrobe' },
      ru: { title: 'Встроенный шкаф', alt: 'Схема встроенного шкафа с тремя дверцами' },
    },
  },
  {
    src: '/images/projects/kitchen-placeholder.png', price: null, placeholder: true,
    text: {
      cs: { title: 'Kuchyně na míru', alt: 'Nákres kuchyňské linky s pracovní deskou a skříňkami' },
      en: { title: 'Custom kitchen', alt: 'Drawing of kitchen cabinets and a worktop' },
      ru: { title: 'Кухня на заказ', alt: 'Схема кухни со столешницей и тумбами' },
    },
  },
  {
    src: '/images/projects/table-placeholder.png', price: null, placeholder: true,
    text: {
      cs: { title: 'Jídelní stůl', alt: 'Nákres obdélníkového jídelního stolu' },
      en: { title: 'Dining table', alt: 'Drawing of a rectangular dining table' },
      ru: { title: 'Обеденный стол', alt: 'Схема прямоугольного обеденного стола' },
    },
  },
]

// Сначала чешская версия, затем английская и русская. Все тексты сайта редактируются здесь.
export const content = {
  cs: {
    metadata: { title: `${brand} — Nábytek na míru`, description: 'Skříně, kuchyně a stoly na míru. Zaměření a konzultace zdarma.' },
    header: { skip: 'Přeskočit na obsah', nav: 'Hlavní navigace', language: 'Jazyk webu' },
    hero: {
      title: 'Nábytek na míru', call: 'Probrat zakázku', slogan: 'T&K – Každý detail na svém místě',
      alt: 'Vizualizace kuchyně ze dřeva se světlou pracovní deskou', caption: 'Ilustrační vizualizace',
    },
    prices: {
      label: 'Nábytek a ceny', title: 'Nábytek stvořený pro váš život', from: 'od', unit: 'za jednu sekci', custom: 'Cena na vyžádání',
      services: { wardrobe: 'Skříně a šatny', kitchen: 'Kuchyně na míru', table: 'Stoly a pracovní místa', other: 'Ostatní nábytek' },
    },
    gallery: {
      title: 'Naše práce', placeholder: 'Ilustrační nákres', empty: 'Fotografie zakázek zde přidáme později.',
      open: 'Zvětšit obrázek', viewer: 'Prohlížeč galerie', close: 'Zavřít', previous: 'Předchozí obrázek', next: 'Další obrázek',
    },
    faq: {
      title: 'Časté dotazy', items: [
        { question: 'Jak zjistím přesnou cenu?', answer: 'Po telefonické konzultaci, vytvoření vizualizace a výběru materiálů vám naši specialisté sdělí přesnou cenu.' },
        { question: 'Co znamená jedna sekce skříně?', answer: 'Sekce je samostatná část skříně, například s policemi nebo šatní tyčí. Konečná cena závisí na rozměrech, materiálu a vybavení.' },
        { question: 'Jak dlouho trvá výroba?', answer: 'Výroba trvá v průměru dva týdny. Konkrétní termín závisí na rozsahu zakázky a aktuálním vytížení výroby.' },
      ],
    },
    contact: { title: 'Zaměření a konzultace zdarma.', description: 'Zavolejte nám a probereme rozměry, materiály a termíny.', call: 'Zavolat' },
    consent: {
      title: 'Nastavení soukromí', label: 'Nastavení analytiky', decline: 'Odmítnout', accept: 'Povolit',
      description: 'S vaším souhlasem používáme analytiku Google a měření reklamních konverzí, včetně kliknutí na telefonní číslo.',
    },
  },
  en: {
    metadata: { title: `${brand} — Custom furniture`, description: 'Custom wardrobes, kitchens and tables. Free measuring and consultation.' },
    header: { skip: 'Skip to content', nav: 'Main navigation', language: 'Site language' },
    hero: {
      title: 'Custom furniture', call: 'Discuss your project', slogan: 'T&K – Every detail in its place',
      alt: 'Rendering of a wood kitchen with a light worktop', caption: 'Concept rendering',
    },
    prices: {
      label: 'Furniture and pricing', title: 'Furniture made for your life', from: 'From', unit: 'per section', custom: 'Price on request',
      services: { wardrobe: 'Wardrobes and walk-in closets', kitchen: 'Custom kitchens', table: 'Tables and workspaces', other: 'Other furniture' },
    },
    gallery: {
      title: 'Our work', placeholder: 'Illustrative drawing', empty: 'Project photos will be added here.',
      open: 'Enlarge image', viewer: 'Gallery viewer', close: 'Close', previous: 'Previous image', next: 'Next image',
    },
    faq: {
      title: 'Frequently asked questions', items: [
        { question: 'How do I get an exact quote?', answer: 'Our specialists can give you an exact quote after a phone consultation, a design rendering and your choice of materials.' },
        { question: 'What is a wardrobe section?', answer: 'A section is one compartment of a wardrobe, for example one with shelves or a clothes rail. The final price depends on dimensions, materials and fittings.' },
        { question: 'How long does production take?', answer: 'Production takes two weeks on average. The timing depends on the size of the order and our current workload.' },
      ],
    },
    contact: { title: 'Free measuring and consultation.', description: 'Call us to discuss dimensions, materials and timing.', call: 'Call us' },
    consent: {
      title: 'Privacy settings', label: 'Analytics settings', decline: 'Decline', accept: 'Allow',
      description: 'With your consent, we use Google analytics and ad conversion measurement, including clicks on the phone number.',
    },
  },
  ru: {
    metadata: { title: `${brand} — Мебель на заказ`, description: 'Шкафы, кухни и столы на заказ. Бесплатный замер и консультация.' },
    header: { skip: 'К содержимому', nav: 'Главная навигация', language: 'Язык сайта' },
    hero: {
      title: 'Мебель на заказ', call: 'Обсудить проект', slogan: 'T&K — Каждая деталь на своём месте',
      alt: 'Визуализация кухни из дерева со светлой столешницей', caption: 'Визуализация для вдохновения',
    },
    prices: {
      label: 'Мебель и цены', title: 'Мебель, сделанная под вашу жизнь', from: 'от', unit: 'за одну секцию', custom: 'Цена по запросу',
      services: { wardrobe: 'Шкафы и гардеробные', kitchen: 'Кухни на заказ', table: 'Столы и рабочие места', other: 'Другая мебель' },
    },
    gallery: {
      title: 'Наши работы', placeholder: 'Схема для примера', empty: 'Фотографии работ появятся здесь позже.',
      open: 'Увеличить изображение', viewer: 'Просмотр галереи', close: 'Закрыть', previous: 'Предыдущее изображение', next: 'Следующее изображение',
    },
    faq: {
      title: 'Частые вопросы', items: [
        { question: 'Как узнать точную стоимость?', answer: 'После консультации по телефону, подготовки визуализации и выбора материалов наши специалисты смогут назвать точную стоимость.' },
        { question: 'Что такое секция шкафа?', answer: 'Секция — отдельное отделение шкафа, например с полками или штангой. Итоговая цена зависит от размеров, материалов и комплектации.' },
        { question: 'Какой срок изготовления?', answer: 'Изготовление занимает в среднем две недели. Точный срок зависит от масштаба заказа и текущей загрузки производства.' },
      ],
    },
    contact: { title: 'Бесплатный замер и консультация.', description: 'Позвоните, и мы обсудим размеры, материалы и сроки.', call: 'Позвонить' },
    consent: {
      title: 'Настройки конфиденциальности', label: 'Настройки аналитики', decline: 'Отказаться', accept: 'Разрешить',
      description: 'С вашего согласия мы используем аналитику Google и измерение рекламных конверсий, в том числе нажатий на номер телефона.',
    },
  },
}
