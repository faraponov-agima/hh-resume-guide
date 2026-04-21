"use client";

import { Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { PlaceholderLogo } from "@/components/shadcncraft/pro-marketing/placeholder-logo";
import { useClickOutside } from "@/hooks/use-click-outside";
import { NAV_ITEMS } from "@/lib/site-links";
import { cn } from "@/lib/utils";

export function TopNavigation5() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  const navigationContainerRef = useRef<HTMLDivElement>(null);

  useClickOutside(navigationContainerRef, () => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  });

  return (
    <div
      className="w-full border-b border-border/70 bg-background/90 py-3.5 shadow-[0_1px_0_rgba(0,0,0,0.04)] backdrop-blur"
      role="navigation"
      aria-label="Верхняя навигация"
      ref={navigationContainerRef}
    >
      <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-x-5 px-5 md:flex-row lg:gap-x-9 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="На главную" className="inline-flex items-center">
            <PlaceholderLogo onlyIcon className="h-8 w-auto md:hidden" />
            <PlaceholderLogo className="hidden w-[116px] md:block lg:w-[128px]" />
          </Link>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
          >
            {isMenuOpen ? (
              <HugeiconsIcon
                icon={Cancel01Icon}
                className="animate-in zoom-in-50"
                size={20}
              />
            ) : (
              <HugeiconsIcon
                icon={Menu01Icon}
                className="animate-in zoom-in-50"
                size={20}
              />
            )}
          </Button>
        </div>

        <div className="hidden flex-1 justify-between gap-4 md:flex md:items-center">
          <nav className="mx-auto flex items-center gap-1" aria-label="Разделы сайта">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-md px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent/50 hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <ActionButtons />
        </div>

        <div
          className={cn(
            "grid transition-all duration-300 ease-in-out md:hidden",
            isMenuOpen
              ? "grid-rows-[1fr] pt-5 opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0"
          )}
        >
          <div
            className={cn(isMenuOpen ? "overflow-visible" : "overflow-hidden")}
            inert={!isMenuOpen || undefined}
            aria-hidden={!isMenuOpen}
          >
            <div className="flex flex-col gap-9">
              <nav className="flex flex-col gap-2" aria-label="Разделы сайта">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="rounded-md px-2 py-3.5 text-base font-medium transition-colors hover:bg-accent/50 hover:text-foreground"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <ActionButtons />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionButtons() {
  return (
    <div className="flex flex-col gap-2 md:flex-row">
      <Button
        className="w-full md:w-fit"
        render={<a href="/files/hh-strong-resume-checklist.txt" download />}
        nativeButton={false}
      >
        Скачать чек-лист
      </Button>
    </div>
  );
}
