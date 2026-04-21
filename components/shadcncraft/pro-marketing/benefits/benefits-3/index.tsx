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
            <SectionHeadingTagline>Для кого этот гайд</SectionHeadingTagline>
            <SectionHeadingTitle>
              Три ситуации, когда он особенно полезен
            </SectionHeadingTitle>
            <SectionHeadingBody>
              Если опыт уже есть, но резюме пока не доносит уровень, ценность и
              релевантность роли, вы, скорее всего, узнаете себя в одном из этих
              сценариев.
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
    title: "Опыт есть, но откликов мало",
    description:
      "Уровень кандидата выше, чем это видно по резюме. Опыт хороший, но на первом просмотре документ звучит слишком общо и не цепляет рекрутера.",
    items: [
      "заголовок и первый экран не показывают специализацию и уровень",
      "сильные проекты и достижения теряются среди нейтральных пунктов",
      "резюме не помогает быстро понять, почему вас стоит звать на интервью",
    ],
    image: "/hh/lifestyle/lifestyle-2.jpg",
  },
  {
    title: "Меняете роль или хотите шаг вверх",
    description:
      "Нужно упаковать переход так, чтобы он выглядел логично. Не просто перечислить прошлые задачи, а показать потенциал для следующего уровня.",
    items: [
      "выделить релевантный опыт для новой роли",
      "показать масштаб, ответственность и зоны влияния",
      "сместить акценты под конкретную вакансию, а не под весь рынок сразу",
    ],
    image: "/hh/lifestyle/lifestyle-3.jpg",
  },
  {
    title: "Давно не обновляли резюме",
    description:
      "Хочется быстро привести документ в порядок без бесконечной переписки с собой. Понять, что оставить, что сократить и как сделать резюме современнее.",
    items: [
      "убрать устаревшие формулировки и шум",
      "пересобрать навыки и блоки под текущий рынок",
      "подготовить резюме к отклику за адекватное время, а не за неделю правок",
    ],
    image: "/hh/lifestyle/lifestyle-4.jpg",
  },
];
