import Link from "next/link";
import { FiLinkedin } from "react-icons/fi";
import { RiTwitterXLine } from "react-icons/ri";

import { Separator } from "@/components/ui/separator";
import { PlaceholderLogo } from "@/components/shadcncraft/pro-marketing/placeholder-logo";

export function Footer4() {
  return (
    <footer className="w-full bg-background py-12 lg:py-20" role="contentinfo">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-5 lg:gap-9 lg:px-8">
        <Separator role="presentation" aria-hidden="true" />

        <div className="grid grid-cols-4 gap-x-5 gap-y-12 lg:flex-row lg:items-start lg:justify-between lg:gap-x-9">
          {/* Logo and Description */}
          <div className="col-span-full flex flex-col justify-between gap-9 lg:col-span-1">
            <Link href="/" aria-label="Go to home page">
              {/* Replace with your real logo  */}
              <PlaceholderLogo />
            </Link>

            <div className="flex flex-col gap-4">
              <p className="text-sm text-pretty text-muted-foreground">
                Оптимизация сайта под результаты выдачи ИИ-чат-ботов.
              </p>
              <div className="flex items-center gap-2">
                <FiLinkedin className="size-4" />
                <RiTwitterXLine className="size-4" />
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav
            className="col-span-full grid gap-12 md:grid-cols-2 lg:col-span-3 lg:grid-cols-3 lg:gap-9"
            aria-label="Footer navigation"
          >
            {navigationData.map((section) => (
              <div key={section.title} className="flex flex-col gap-2.5">
                <h3 className="font-heading text-sm font-medium text-muted-foreground">
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {section.links.map((link) => (
                    <li key={link.label} className="text-base">
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <Separator role="presentation" aria-hidden="true" />

        {/* Social Links and Copyright */}
        <div className="w-full">
          <p className="text-sm text-muted-foreground">
            &copy; 2026 Оптимизация сайта под результаты выдачи ИИ-чат-ботов
          </p>
        </div>
      </div>
    </footer>
  );
}

const navigationData = [
  {
    title: "Разделы",
    links: [
      { label: "Услуга", href: "#offer" },
      { label: "Как это работает", href: "#faq" },
      { label: "Контакт", href: "#contact" },
    ],
  },
  {
    title: "Что входит",
    links: [
      { label: "Анализ цитирования", href: "#offer" },
      { label: "Техническая оптимизация", href: "#offer" },
      { label: "Внешние сигналы", href: "#offer" },
    ],
  },
  {
    title: "Результат",
    links: [
      { label: "Рост упоминаний", href: "#faq" },
      { label: "Трафик из чат-ботов", href: "#faq" },
      { label: "Экспресс-аудит", href: "#contact" },
    ],
  },
];
