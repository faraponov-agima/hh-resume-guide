import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import {
  FeatureStack,
  FeatureStackContent,
  FeatureStackDescription,
  FeatureStackHeader,
  FeatureStackTitle,
} from "@/components/shadcncraft/pro-marketing/feature-stack";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function Benefits3() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:gap-16">
        <div className="px-5 lg:px-8">
          <SectionHeading className="mx-auto w-full max-w-3xl md:items-center md:text-center">
            <SectionHeadingTagline>Где теряются приглашения</SectionHeadingTagline>
            <SectionHeadingTitle>
              Три ситуации, когда сильный опыт не доходит до интервью
            </SectionHeadingTitle>
            <SectionHeadingBody>
              Этот гайд нужен не всем подряд. Он особенно полезен, когда опыт
              уже есть, а резюме пока не помогает быстро понять ваш уровень,
              вклад и релевантность роли.
            </SectionHeadingBody>
          </SectionHeading>
        </div>

        <div className="flex w-full flex-col gap-5 md:px-5 lg:gap-9 lg:px-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="grid items-center bg-muted md:grid-cols-2 md:[&:nth-child(even)_[data-slot='feature-image']]:order-first"
            >
              <div data-slot="feature-data" className="px-5 py-12 lg:px-8">
                <FeatureStack alignment="left" size="lg">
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
              </div>

              <div
                data-slot="feature-image"
                className="relative aspect-square size-full overflow-hidden"
              >
                <img
                  src={feature.image}
                  className="size-full object-cover"
                  alt={feature.title}
                  loading="lazy"
                  decoding="async"
                />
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

const features = [
  {
    title: "Откликаетесь, но приглашений мало",
    description:
      "Опыт хороший, но резюме звучит слишком нейтрально. На первом просмотре рекрутер не видит, за что именно вас стоит звать дальше.",
    items: [
      "первый экран не объясняет специализацию и уровень",
      "сильные проекты и достижения теряются среди общих формулировок",
      "после чтения не остаётся чёткого ответа, почему вы подходите роли",
    ],
    image: "/hh/lifestyle/lifestyle-2.jpg",
  },
  {
    title: "Идёте на роль выше или меняете трек",
    description:
      "Нужно показать не только прошлые задачи, но и масштаб, потенциал и логику перехода, чтобы резюме работало на следующий шаг в карьере.",
    items: [
      "выделить релевантный опыт для новой роли",
      "показать ответственность, влияние и рост зоны принятия решений",
      "сместить акценты под конкретную вакансию, а не под весь рынок сразу",
    ],
    image: "/hh/lifestyle/lifestyle-3.jpg",
  },
  {
    title: "Резюме давно не пересобирали под рынок",
    description:
      "Документ накапливал опыт годами, но перестал работать как инструмент. Гайд помогает быстро вернуть резюме в актуальную и читаемую форму.",
    items: [
      "убрать устаревшие формулировки и шум",
      "пересобрать навыки и блоки под текущий рынок",
      "подготовить резюме к отклику без недели бесконечных правок",
    ],
    image: "/hh/lifestyle/lifestyle-4.jpg",
  },
];
