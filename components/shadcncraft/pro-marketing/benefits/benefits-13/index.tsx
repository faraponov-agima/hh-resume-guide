import {
  Analytics01Icon,
  Alert02Icon,
  AlertCircleIcon,
  HourglassIcon,
  LinkSquare02Icon,
  SearchFocusIcon,
  UserMultiple02Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import { FeaturedIcon } from "@/components/shadcncraft/pro-marketing/featured-icon";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function Benefits13() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTagline>Типовые ошибки</SectionHeadingTagline>
          <SectionHeadingTitle>
            Что чаще всего портит даже хороший опыт
          </SectionHeadingTitle>
          <SectionHeadingBody>
            Проблема обычно не в том, что кандидату нечего показать. Чаще всего
            сила теряется в формулировках, структуре и лишнем шуме.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="grid gap-12 md:grid-cols-2 lg:gap-9">
          {benefitsData.map((benefit) => (
            <div
              key={benefit.title}
              className="group flex flex-col gap-4 rounded-xl border bg-card p-6"
            >
              <FeaturedIcon size="lg">
                <HugeiconsIcon icon={benefit.icon} />
              </FeaturedIcon>

              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-lg font-normal text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const benefitsData: Array<{
  icon: IconSvgElement;
  title: string;
  description: string;
}> = [
  {
    icon: Analytics01Icon,
    title: "Слишком общий заголовок",
    description:
      "Резюме с названием вроде \"менеджер\" или \"специалист\" не объясняет роль, уровень и направление, на которое вы реально претендуете.",
  },
  {
    icon: UserMultiple02Icon,
    title: "Обязанности вместо достижений",
    description:
      "Фразы типа \"вёл проекты\" или \"занимался продажами\" не показывают результат. Нужны влияние, масштаб и конкретика.",
  },
  {
    icon: LinkSquare02Icon,
    title: "Один шаблон под все вакансии",
    description:
      "Если не менять акценты под роль, рекрутеру сложно увидеть релевантность именно к этой позиции.",
  },
  {
    icon: SearchFocusIcon,
    title: "Навыки в формате свалки",
    description:
      "Длинный список инструментов без приоритетов и контекста создаёт шум и не помогает понять ваш реальный профиль.",
  },
  {
    icon: HourglassIcon,
    title: "Вода в блоке \"О себе\"",
    description:
      "Клише про стрессоустойчивость и коммуникабельность занимают место, но не усиливают образ кандидата.",
  },
  {
    icon: AlertCircleIcon,
    title: "Нет цифр и масштаба",
    description:
      "Без метрик сложно понять, насколько заметным был ваш вклад, какой был объём задач и какой эффект вы дали бизнесу.",
  },
  {
    icon: Alert02Icon,
    title: "Слабый первый экран",
    description:
      "Если ключевая информация не считывается за 15-20 секунд, часть внимания теряется ещё до описания опыта.",
  },
  {
    icon: UserGroupIcon,
    title: "Нечитаемый формат",
    description:
      "Слишком длинные абзацы, повторы и перегруженные блоки мешают быстро пробежать резюме и зацепиться за главное.",
  },
];
