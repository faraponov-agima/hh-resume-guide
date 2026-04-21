"use client";

import { Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function NewsletterSignup5() {
  return (
    <section className="py-12 lg:py-20">
      <div id="search" className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-12 rounded-xl border bg-muted px-5 py-12 lg:flex-row lg:items-end lg:gap-16 lg:px-16 lg:py-20">
          <div className="flex-1">
            <SectionHeading>
              <SectionHeadingTitle>Поиск</SectionHeadingTitle>
              <SectionHeadingBody className="text-balance">
                Материалы для бизнеса, работодателей, продуктовых команд и
                соискателей. Найдите нужную тему по ключевым словам.
              </SectionHeadingBody>
            </SectionHeading>
          </div>

          <div className="flex max-w-md flex-col gap-2 lg:gap-3">
            <form className="flex flex-col gap-2 sm:flex-row">
              <Input placeholder="Поиск по блогу" className="w-full" />
              <Button type="submit" aria-label="Искать по блогу">
                <HugeiconsIcon icon={Search01Icon} size={18} /> Искать
              </Button>
            </form>

            <span
              className="text-center text-xs text-muted-foreground lg:text-right"
              role="note"
            >
              Главная, Бизнес, Работодатели, Продукт, Соискатели.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
