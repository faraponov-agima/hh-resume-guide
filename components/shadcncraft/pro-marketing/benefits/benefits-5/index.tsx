import {
  Analytics01Icon,
  ArrowUpBigIcon,
  SearchFocusIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import {
  FeatureStack,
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

export function Benefits5() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTagline>Главный пользователь</SectionHeadingTagline>
          <SectionHeadingTitle>
            Этот гайд нужен специалисту, у которого есть опыт, но резюме пока не
            показывает силу
          </SectionHeadingTitle>
          <SectionHeadingBody>
            Он особенно полезен тем, кто хочет быстро упаковать свой путь,
            достижения и навыки так, чтобы рекрутер или нанимающий менеджер сразу
            понял уровень кандидата.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="grid justify-center gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-9">
          {features.map((feature) => (
            <FeatureStack key={feature.title}>
              <FeatureStackMedia variant="featured-circular">
                <HugeiconsIcon icon={feature.icon} />
              </FeatureStackMedia>
              <FeatureStackHeader>
                <FeatureStackTitle>{feature.title}</FeatureStackTitle>
                <FeatureStackDescription>{feature.description}</FeatureStackDescription>
              </FeatureStackHeader>
            </FeatureStack>
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: SearchFocusIcon,
    title: "Есть опыт, но мало откликов",
    description:
      "Вы уже работали в роли, но резюме выглядит слишком общо и не показывает, почему вас стоит звать на интервью.",
  },
  {
    icon: ArrowUpBigIcon,
    title: "Меняете роль или растёте дальше",
    description:
      "Нужно объяснить следующий карьерный шаг так, чтобы переход выглядел логично, а релевантность читалась с первого экрана.",
  },
  {
    icon: UserGroupIcon,
    title: "Давно не искали работу",
    description:
      "Надо быстро освежить структуру резюме, понять текущие ожидания рынка и не тратить вечера на бесконечные правки.",
  },
  {
    icon: Analytics01Icon,
    title: "Не любите писать о себе",
    description:
      "Гайд помогает перевести опыт с языка обязанностей на язык результата, без клише, воды и неловкого самопиара.",
  },
] satisfies Array<{
  icon: IconSvgElement;
  title: string;
  description: string;
}>;
