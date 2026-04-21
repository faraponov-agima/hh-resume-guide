import Image from "next/image";

import { Button } from "@/components/ui/button";
import { TopNavigation5 } from "@/components/shadcncraft/pro-marketing/top-navigation/top-navigation-5";
import {
  PageHeading,
  PageHeadingActions,
  PageHeadingBody,
  PageHeadingTagline,
  PageHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/page-heading";

export function Hero1() {
  return (
    <>
      <div className="sticky top-0 z-50">
        <TopNavigation5 />
      </div>

      <section className="py-12 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
          <PageHeading alignment="center" className="mx-auto w-full">
            <PageHeadingTagline>Бесплатный гайд hh.ru</PageHeadingTagline>
            <PageHeadingTitle>
              Сильное резюме, которое зовут на интервью
            </PageHeadingTitle>
            <PageHeadingBody>
              Этот лендинг сделан для специалиста с опытом, у которого есть что
              показать, но резюме пока не доносит уровень, масштаб и ценность.
              Внутри есть понятная структура, типовые ошибки, разборы и чек-лист
              для быстрой самопроверки.
            </PageHeadingBody>
            <PageHeadingActions>
              <Button
                render={<a href="/files/hh-strong-resume-checklist.txt" download />}
              >
                Скачать чек-лист
              </Button>
              <Button variant="outline" render={<a href="#guide" />}>
                Что внутри гайда
              </Button>
            </PageHeadingActions>
          </PageHeading>

          <div className="relative aspect-[5/3] w-full overflow-hidden rounded-xl bg-muted">
            <Image
              src="/hh/lifestyle/lifestyle-3.jpg"
              alt="Специалист обновляет резюме перед откликом"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
