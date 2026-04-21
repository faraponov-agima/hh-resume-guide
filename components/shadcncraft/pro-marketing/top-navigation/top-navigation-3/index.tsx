"use client";

import {
  Cancel01Icon,
  Menu01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { useClickOutside } from "@/hooks/use-click-outside";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  MobileNavigationMenu,
  MobileNavigationMenuContent,
  MobileNavigationMenuItem,
  MobileNavigationMenuLink,
  MobileNavigationMenuList,
  MobileNavigationMenuTrigger,
  mobileNavigationMenuTriggerStyle,
} from "@/components/shadcncraft/pro-marketing/mobile-navigation-menu";
import { PlaceholderLogo } from "@/components/shadcncraft/pro-marketing/placeholder-logo";

// Defaults to Tailwind's md: breakpoint.
// Change to 1024 + use lg: classes for 1024px breakpoint or whatever breakpoint you want to use
const MOBILE_BREAKPOINT = 768;

export function TopNavigation3() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  const navigationContainerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile(MOBILE_BREAKPOINT);

  useClickOutside(navigationContainerRef, () => {
    if (isMobile && isMenuOpen) {
      setIsMenuOpen(false);
    }
  });

  return (
    // To make this a sticky navigation, you can add `sticky top-0 z-50` classes to the parent div
    <div
      className="w-full py-3.5"
      role="navigation"
      aria-label="Website top navigation"
      ref={navigationContainerRef}
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative flex flex-col gap-4 rounded-xl border bg-background/90 px-4 py-3.5 shadow-sm backdrop-blur md:flex-row md:items-center md:px-5 lg:gap-x-6 lg:px-6">
          {/* Logo and Toggle Mobile Nav Button */}
          <div className="flex shrink-0 items-center">
            <Link href="/" aria-label="Go to home page" className="inline-flex items-center">
              <PlaceholderLogo onlyIcon className="size-8 md:hidden" />
              <PlaceholderLogo className="hidden w-[116px] md:flex lg:w-[128px]" />
            </Link>

            {/* Visible on screen sizes < 768px */}
            <div className="ml-auto flex items-center gap-1 md:hidden">
              <ActionButton variant="ghost" />

              {/* Toggle Mobile Nav Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMenu}
                aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              >
                {isMenuOpen ? (
                  <HugeiconsIcon
                    icon={Cancel01Icon}
                    className="animate-in zoom-in-50"
                    strokeWidth={2}
                  />
                ) : (
                  <HugeiconsIcon
                    icon={Menu01Icon}
                    className="animate-in zoom-in-50"
                    strokeWidth={2}
                  />
                )}
              </Button>
            </div>
          </div>

          {/* Desktop Navigation - Visible on screen sizes ≥ 768px */}
          <div className="hidden min-w-0 flex-1 md:flex md:justify-center">
            <DesktopNavigation />
          </div>

          {/* Mobile Navigation - Visible on screen sizes < 768px */}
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
                <MobileNavigation />
              </div>
            </div>
          </div>

          {/* Action Button - Visible on screen sizes ≥ 768px */}
          <div className="hidden shrink-0 md:flex">
            <ActionButton />
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionButton({ className, ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button
      variant="outline"
      className={cn("", className)}
      render={<a href="#contact" />}
      {...props}
    >
      Оставить заявку
    </Button>
  );
}

function DesktopNavigation() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        {NAV_ITEMS.map((item) => {
          // Replace with actual active link detection
          const isActive = item.href === "/pathname";
          return (
            <NavigationMenuItem key={item.label}>
              {item.children && item.children.length > 0 ? (
                <>
                  <NavigationMenuTrigger className="bg-transparent">
                    {item.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[300px] max-w-3xl gap-1 lg:w-[400px]">
                      {item.children.map((child) => {
                        // Replace with actual active link detection
                        const childIsActive = child.href === "/pathname";
                        return (
                          <NavigationMenuLink
                            key={child.label}
                            active={childIsActive}
                            render={
                              <CustomNavLink
                                label={child.label}
                                description={child.description}
                                href={child.href}
                                icon={child.icon}
                                className="flex flex-row items-start gap-2"
                              />
                            }
                          />
                        );
                      })}
                    </div>
                  </NavigationMenuContent>
                </>
              ) : (
                <NavigationMenuLink
                  className={cn(navigationMenuTriggerStyle(), "bg-transparent")}
                  active={isActive}
                  render={<a href={item.href} className="flex items-center gap-2" />}
                >
                  {item.icon}
                  {item.label}
                </NavigationMenuLink>
              )}
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function MobileNavigation() {
  return (
    <MobileNavigationMenu mode="single">
      <MobileNavigationMenuList>
        {NAV_ITEMS.map((item) => {
          // Replace with actual active link detection
          const isActive = item.href === "/pathname";
          return (
            <MobileNavigationMenuItem key={item.label} value={item.label}>
              {item.children && item.children.length > 0 ? (
                <>
                  <MobileNavigationMenuTrigger>{item.label}</MobileNavigationMenuTrigger>
                  <MobileNavigationMenuContent>
                    {item.children.map((child) => {
                      // Replace with actual active link detection
                      const childIsActive = child.href === "/pathname";
                      return (
                        <MobileNavigationMenuLink
                          key={child.label}
                          active={childIsActive}
                          asChild
                        >
                          <CustomNavLink
                            label={child.label}
                            description={child.description}
                            href={child.href}
                            icon={child.icon}
                            className="flex flex-row items-start gap-2"
                          />
                        </MobileNavigationMenuLink>
                      );
                    })}
                  </MobileNavigationMenuContent>
                </>
              ) : (
                <MobileNavigationMenuLink
                  className={cn(mobileNavigationMenuTriggerStyle())}
                  active={isActive}
                  asChild
                >
                  <a href={item.href} className="flex items-center gap-2">
                    {item.icon}
                    {item.label}
                  </a>
                </MobileNavigationMenuLink>
              )}
            </MobileNavigationMenuItem>
          );
        })}
      </MobileNavigationMenuList>
    </MobileNavigationMenu>
  );
}

function CustomNavLink({
  className,
  label,
  description,
  icon,
  href,
  ...props
}: React.ComponentProps<"a"> & {
  label: string;
  description?: string;
  icon?: React.ReactNode;
}) {
  return (
    // You can replace <a> with Next.js Link component or whatever alternative your framework provides
    <a href={href} className={cn("relative", className)} {...props}>
      <div
        className="mt-0.5 [&>svg:not([class*='text-'])]:text-foreground"
        aria-hidden="true"
      >
        {icon}
      </div>
      <div className="flex flex-col gap-1">
        <span className="truncate text-sm font-medium">{label}</span>
        {description && (
          <span className="text-sm text-muted-foreground">{description}</span>
        )}
      </div>
    </a>
  );
}

type NavigationItem =
  | {
      label: string;
      description?: string;
      href: string;
      icon?: React.ReactNode;
      children: NavigationItem[];
    }
  | {
      label: string;
      description?: string;
      href: string;
      icon?: React.ReactNode;
      children?: never;
    };

const NAV_ITEMS: NavigationItem[] = [
  {
    label: "Что входит",
    href: "",
    children: [
      {
        label: "Анализ текущей выдачи",
        description: "Смотрим, как бренд уже появляется в ответах ИИ и где теряется.",
        href: "#offer",
      },
      {
        label: "Контент для цитирования",
        description: "Собираем формулировки и страницы, которые модели легче цитируют.",
        href: "#offer",
      },
      {
        label: "Технические сигналы",
        description: "Правим структуру, разметку и доступность страниц для роботов.",
        href: "#offer",
      },
      {
        label: "Внешние источники",
        description: "Усиливаем упоминания и согласованность данных за пределами сайта.",
        href: "#offer",
      },
    ],
  },
  {
    label: "Как работаем",
    href: "",
    children: [
      {
        label: "Экспресс-аудит",
        description: "Быстро показываем, где бренд уже виден и где есть провалы.",
        href: "#contact",
      },
      {
        label: "Roadmap",
        description: "Собираем приоритетный список контентных, технических и внешних задач.",
        href: "#faq",
      },
      {
        label: "Внедрение",
        description: "Помогаем внедрить правки в сайт и ключевые внешние площадки.",
        href: "#offer",
      },
      {
        label: "Мониторинг",
        description: "Отслеживаем, как меняются цитирования и переходы из ИИ-ассистентов.",
        href: "#faq",
      },
    ],
  },
  {
    label: "Вопросы",
    href: "#faq",
  },
  {
    label: "Контакт",
    href: "#contact",
  },
];
