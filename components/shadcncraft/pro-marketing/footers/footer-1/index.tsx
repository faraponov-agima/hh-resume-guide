import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PlaceholderLogo } from "@/components/shadcncraft/pro-marketing/placeholder-logo";
import { SocialLinks } from "@/components/shadcncraft/pro-marketing/footers/social-links";
import { CONTACT_LINKS, FOOTER_SECTIONS } from "@/lib/site-links";

export function Footer1() {
  return (
    <footer
      className="w-full bg-background py-12 lg:py-20"
      role="contentinfo"
      aria-label="Website footer"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 lg:gap-10 lg:px-8">
        <Separator role="presentation" aria-hidden="true" />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.95fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <Link href="/" aria-label="На главную" className="inline-flex w-fit items-center">
              <PlaceholderLogo onlyIcon className="h-11 w-auto" />
            </Link>

            <div className="space-y-3 text-sm text-muted-foreground">
              <p className="max-w-sm text-pretty text-base text-foreground/85">
                Демо-лендинг hh.ru о сильном резюме, для кого он нужен, что
                проверить в первую очередь и как показать опыт так, чтобы вас
                быстрее звали на интервью.
              </p>
              <p>
                <a
                  className="transition-colors hover:text-foreground"
                  href={CONTACT_LINKS.phoneHref}
                  download
                >
                  {CONTACT_LINKS.phoneLabel}
                </a>
              </p>
              <p>
                <a className="transition-colors hover:text-foreground" href={CONTACT_LINKS.emailHref}>
                  {CONTACT_LINKS.emailLabel}
                </a>
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button render={<a href="#guide" />} nativeButton={false}>
                Что внутри гайда
              </Button>
              <Button
                variant="outline"
                render={<a href="/files/hh-strong-resume-checklist.txt" download />}
                nativeButton={false}
              >
                Скачать чек-лист
              </Button>
            </div>
          </div>

          <nav
            className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-9"
            aria-label="Навигация в футере"
          >
            {FOOTER_SECTIONS.map((section) => (
              <div key={section.title} className="flex flex-col gap-3">
                <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {section.links.map((link) => (
                    <li key={link.label} className="text-base">
                      <a
                        href={link.href}
                        className="transition-colors hover:text-primary"
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noreferrer" : undefined}
                        download={link.href.endsWith(".txt") ? true : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <Separator role="presentation" aria-hidden="true" />

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <SocialLinks />

          <p className="text-sm font-normal text-muted-foreground">
            &copy; 2026 hh.ru. Демо-страница о сильном резюме и работе с резюме.
          </p>
        </div>
      </div>
    </footer>
  );
}
