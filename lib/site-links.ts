export type SiteLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const NAV_ITEMS: SiteLink[] = [
  { label: "Для кого", href: "#audience" },
  { label: "Что внутри", href: "#guide" },
  { label: "Ошибки", href: "#mistakes" },
  { label: "Разборы", href: "#examples" },
  { label: "FAQ", href: "#faq" },
];

export const FOOTER_SECTIONS: Array<{ title: string; links: SiteLink[] }> = [
  {
    title: "Разделы",
    links: [
      { label: "Для кого этот гайд", href: "#audience" },
      { label: "Что внутри", href: "#guide" },
      { label: "Типовые ошибки", href: "#mistakes" },
      { label: "Разборы", href: "#examples" },
      { label: "Частые вопросы", href: "#faq" },
    ],
  },
  {
    title: "Материалы",
    links: [
      {
        label: "Скачать чек-лист",
        href: "/files/hh-strong-resume-checklist.txt",
      },
      { label: "hh.ru", href: "https://hh.ru", external: true },
      { label: "Блог hh.ru", href: "https://hh.ru/blog", external: true },
      {
        label: "Помощь соискателям",
        href: "https://hh.ru/article/services",
        external: true,
      },
    ],
  },
  {
    title: "hh.ru",
    links: [
      { label: "Главная", href: "https://hh.ru", external: true },
      { label: "Блог", href: "https://hh.ru/blog", external: true },
      {
        label: "Работа в hh.ru",
        href: "https://hh.ru/employer/1455",
        external: true,
      },
      { label: "Telegram", href: "https://t.me/hh_ru", external: true },
    ],
  },
];

export const CONTACT_LINKS = {
  phoneLabel: "Скачать чек-лист",
  phoneHref: "/files/hh-strong-resume-checklist.txt",
  emailLabel: "Блог hh.ru",
  emailHref: "https://hh.ru/blog",
};

export const SOCIAL_LINKS: SiteLink[] = [
  { label: "Telegram", href: "https://t.me/hh_ru", external: true },
  { label: "Habr", href: "https://habr.com/ru/companies/hh/", external: true },
  { label: "VKontakte", href: "https://vk.com/headhunter", external: true },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@headhunterrussia",
    external: true,
  },
];
