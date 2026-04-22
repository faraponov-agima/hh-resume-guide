import {
  Activity01Icon,
  SearchFocusIcon,
  Tick02Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import {
  FeatureStack,
  FeatureStackContent,
  FeatureStackDescription,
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

export function Benefits1() {
  return (
    <section className="overflow-x-hidden py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading className="mx-auto w-full max-w-3xl md:items-center md:text-center">
          <SectionHeadingTagline>Почему резюме не работает на цель</SectionHeadingTagline>
          <SectionHeadingTitle>
            Три причины, из-за которых сильный опыт не доходит до интервью
          </SectionHeadingTitle>
          <SectionHeadingBody>
            Чаще всего проблема не в опыте, а в том, как он упакован. Эти зоны
            сильнее всего снижают шанс пройти первый просмотр.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="flex w-full flex-col gap-12 lg:gap-9">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="grid items-center gap-5 md:grid-cols-2 lg:gap-20 md:[&:nth-child(even)_[data-slot='feature-image']]:order-first md:[&:nth-child(even)_[data-slot='feature-image']]:justify-self-end"
            >
              <FeatureStack alignment="left" size="lg">
                <FeatureStackMedia variant="featured-circular">
                  <HugeiconsIcon icon={feature.icon} />
                </FeatureStackMedia>
                <FeatureStackHeader>
                  <FeatureStackTitle>{feature.title}</FeatureStackTitle>
                  <FeatureStackDescription>{feature.description}</FeatureStackDescription>
                </FeatureStackHeader>
                <FeatureStackContent>
                  <ul className="flex flex-col gap-3">
                    {feature.items.map((item) => (
                      <ListItem key={item}>{item}</ListItem>
                    ))}
                  </ul>
                </FeatureStackContent>
              </FeatureStack>

              <div data-slot="feature-image" className="lg:py-5">
                <UIShowcase className="max-md:mx-auto md:w-[600px] lg:w-[800px]">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="h-auto w-full object-cover"
                    loading="lazy"
                    decoding="async"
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

function ListItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2">
      <HugeiconsIcon icon={Tick02Icon} className="mt-1 size-5 shrink-0 text-primary" />
      <span className="text-lg text-foreground">{children}</span>
    </li>
  );
}

const features: Array<{
  icon: IconSvgElement;
  title: string;
  description: string;
  items: string[];
  image: string;
}> = [
  {
    icon: SearchFocusIcon,
    title: "На первом экране не видна ваша ценность",
    description:
      "Резюме начинается слишком общо, и за первые секунды рекрутер не понимает вашу специализацию, уровень и направление.",
    items: [
      "слишком общий заголовок не помогает соотнести вас с ролью",
      "нет сигнала о специализации, уровне и формате работы",
      "блок «О себе» заполнен общими словами вместо сильного позиционирования",
    ],
    image: "/hh/object/object-1.jpg",
  },
  {
    icon: Activity01Icon,
    title: "Опыт не превращается в аргумент",
    description:
      "Даже сильные кейсы работают слабо, если в пунктах нет результата, масштаба и бизнес-эффекта. Тогда опыт выглядит как рутина, а не как причина звать вас дальше.",
    items: [
      "вместо результата перечислены только действия и процессы",
      "не хватает цифр, контекста и влияния на продукт, команду или бизнес",
      "самые сильные достижения теряются среди второстепенных деталей",
    ],
    image: "/hh/lifestyle/lifestyle-5.jpg",
  },
  {
    icon: UserGroupIcon,
    title: "Резюме не помогает понять релевантность",
    description:
      "Один и тот же шаблон отправляется на разные роли, и документ перестаёт отвечать на главный вопрос работодателя: почему именно вы подходите под эту задачу.",
    items: [
      "ключевые навыки собраны без приоритетов и связи с вакансией",
      "верхние блоки не подстроены под конкретную задачу работодателя",
      "структура перегружена повторами, из-за которых теряется главное",
    ],
    image: "/hh/object/object-3.jpg",
  },
];
