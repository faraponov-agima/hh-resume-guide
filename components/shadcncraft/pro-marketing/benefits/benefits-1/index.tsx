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
          <SectionHeadingTagline>Типовые ошибки</SectionHeadingTagline>
          <SectionHeadingTitle>
            Где хорошее резюме чаще всего теряет силу
          </SectionHeadingTitle>
          <SectionHeadingBody>
            Обычно проблема не в самом опыте, а в подаче. Вот три зоны, где
            ценность кандидата исчезает быстрее всего.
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
    title: "Первый экран не объясняет, кто вы",
    description:
      "Резюме начинается слишком общо, и за первые секунды рекрутер так и не понимает вашу специализацию, уровень и направление.",
    items: [
      "слишком общий заголовок вроде «менеджер» или «специалист»",
      "нет сигнала о роли, уровне и формате работы",
      "блок «О себе» заполнен общими словами вместо позиционирования",
    ],
    image: "/hh/object/object-1.jpg",
  },
  {
    icon: Activity01Icon,
    title: "Опыт выглядит как список обязанностей",
    description:
      "Даже сильные кейсы звучат слабо, если в пунктах нет результата, масштаба и контекста. В итоге опыт не работает как аргумент в вашу пользу.",
    items: [
      "вместо результата перечислены только действия и рутина",
      "не хватает цифр, объёма задач и бизнес-эффекта",
      "самые сильные достижения теряются среди второстепенных деталей",
    ],
    image: "/hh/lifestyle/lifestyle-5.jpg",
  },
  {
    icon: UserGroupIcon,
    title: "Резюме не адаптировано под вакансию",
    description:
      "Один и тот же шаблон отправляется на разные роли, и документ начинает работать сразу против кандидата, потому что не показывает релевантность.",
    items: [
      "ключевые навыки свалены в один длинный список без приоритетов",
      "верхние блоки не подстроены под конкретную задачу работодателя",
      "структура перегружена повторами и лишним шумом",
    ],
    image: "/hh/object/object-3.jpg",
  },
];
