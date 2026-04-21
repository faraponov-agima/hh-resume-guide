import {
  Analytics01Icon,
  FileSearchIcon,
  SearchFocusIcon,
  WorkflowCircle01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import {
  SectionHeading,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";
import {
  SubFeature,
  SubFeatureDescription,
  SubFeatureTitle,
} from "@/components/shadcncraft/pro-marketing/sub-feature";

export function Benefits12() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-12 px-5 lg:flex-row lg:gap-16 lg:px-8">
        <div className="w-full lg:max-w-xs">
          <SectionHeading>
            <SectionHeadingTitle>Что внутри гайда</SectionHeadingTitle>
          </SectionHeading>
        </div>

        <div className="grid w-full gap-5 md:grid-cols-2 lg:max-w-3xl lg:gap-9">
          {benefits.map((feature) => (
            <SubFeature key={feature.title}>
              <SubFeatureTitle>
                <HugeiconsIcon icon={feature.icon} />
                {feature.title}
              </SubFeatureTitle>
              <SubFeatureDescription className="text-pretty">
                {feature.description}
              </SubFeatureDescription>
            </SubFeature>
          ))}
        </div>
      </div>
    </section>
  );
}

const benefits = [
  {
    icon: SearchFocusIcon,
    title: "1. Первый экран",
    description:
      "Разберём название резюме, специализацию, формат работы, зарплатные ожидания и всё, что должно быстро объяснять, кто вы и на какую роль идёте.",
  },
  {
    icon: FileSearchIcon,
    title: "2. Опыт без воды",
    description:
      "Покажем, как превращать обязанности в сильные пункты про влияние, результат, масштаб и конкретику, чтобы опыт читался как аргумент в вашу пользу.",
  },
  {
    icon: WorkflowCircle01Icon,
    title: "3. Навыки и релевантность",
    description:
      "Соберём навыки, ключевые слова и акценты под вакансию, чтобы резюме выглядело точным, а не универсальным списком всего подряд.",
  },
  {
    icon: Analytics01Icon,
    title: "4. Финальная проверка",
    description:
      "Дадим короткий чек-лист на последний проход, чтобы убрать шум, повторы, слабые формулировки и всё, что мешает получить приглашение на интервью.",
  },
] satisfies Array<{
  icon: IconSvgElement;
  title: string;
  description: string;
}>;
