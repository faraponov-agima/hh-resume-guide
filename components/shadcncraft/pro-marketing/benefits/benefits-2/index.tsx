import {
  Activity01Icon,
  LinkSquare02Icon,
  SearchFocusIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import { Button } from "@/components/ui/button";
import {
  FeatureStack,
  FeatureStackDescription,
  FeatureStackFooter,
  FeatureStackHeader,
  FeatureStackMedia,
  FeatureStackTitle,
} from "@/components/shadcncraft/pro-marketing/feature-stack";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";
import { UIShowcase } from "@/components/shadcncraft/pro-marketing/ui-showcase";

export function Benefits2() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading className="mx-auto w-full max-w-3xl md:items-center md:text-center">
          <SectionHeadingTagline>Как это работает</SectionHeadingTagline>
          <SectionHeadingTitle>Как ИИ находит, собирает и цитирует источники</SectionHeadingTitle>
          <SectionHeadingBody>
            ИИ не выбирает сайт случайно. Он собирает ответ из структуры, фактов,
            подтверждений и согласованности данных на разных площадках.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="flex w-full flex-col gap-12 lg:gap-16">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="grid gap-5 md:grid-cols-2 lg:gap-12 md:[&:nth-child(even)_[data-slot='feature-image']]:order-first"
            >
              <FeatureStack alignment="left" size="lg">
                <FeatureStackMedia variant="featured-circular">
                  <HugeiconsIcon icon={feature.icon} />
                </FeatureStackMedia>
                <FeatureStackHeader>
                  <FeatureStackTitle>{feature.title}</FeatureStackTitle>
                  <FeatureStackDescription>{feature.description}</FeatureStackDescription>
                </FeatureStackHeader>
                <FeatureStackFooter>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button render={<a href={feature.primaryHref} />}>
                      {feature.primaryLabel}
                    </Button>
                    <Button variant="outline" render={<a href={feature.secondaryHref} />}>
                      <HugeiconsIcon icon={LinkSquare02Icon} />
                      {feature.secondaryLabel}
                    </Button>
                  </div>
                </FeatureStackFooter>
              </FeatureStack>

              <div
                data-slot="feature-image"
                className="size-full md:content-center md:rounded-xl md:bg-muted md:p-6 lg:min-h-[380px]"
              >
                <UIShowcase className="mx-auto md:max-w-[470px]">
                  <img
                    src={feature.image}
                    className="size-full object-cover"
                    alt={feature.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </UIShowcase>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const features: Array<{
  icon: IconSvgElement;
  title: string;
  description: string;
  image: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}> = [
  {
    icon: SearchFocusIcon,
    title: "ИИ ищет факты",
    description:
      "Когда пользователь задаёт вопрос, модель ищет релевантные данные, проверяет структуру страницы и сверяет факты между площадками.",
    image: "/images/generated/ai-discovery-flow-v1.webp",
    primaryLabel: "Что проверяем",
    primaryHref: "#offer",
    secondaryLabel: "Оставить заявку",
    secondaryHref: "#contact",
  },
  {
    icon: Activity01Icon,
    title: "Формируется ответ",
    description:
      "Чат-бот собирает финальный ответ из нескольких источников и поднимает выше те, где есть чёткие определения, FAQ, разметка и внешние подтверждения.",
    image: "/images/generated/ai-answer-synthesis-v2.webp",
    primaryLabel: "Как внедряем",
    primaryHref: "#stages",
    secondaryLabel: "Заказать аудит",
    secondaryHref: "#contact",
  },
  {
    icon: UserGroupIcon,
    title: "Появляется цитирование",
    description:
      "Если сайт даёт точные ответы и бренд стабильно подтверждён на внешних площадках, ИИ с большей вероятностью процитирует именно вас.",
    image: "/images/generated/ai-citation-signal-v2.webp",
    primaryLabel: "Какой результат",
    primaryHref: "#results",
    secondaryLabel: "Обсудить задачу",
    secondaryHref: "#contact",
  },
];
