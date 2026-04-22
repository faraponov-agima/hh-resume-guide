import {
  AlertCircleIcon,
  CreditCardIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type FaqItem = {
  answer: string;
  question: string;
};

type FaqGroup = {
  defaultValue?: string;
  icon: IconSvgElement;
  items: FaqItem[];
  title: string;
};

export function Faqs4() {
  return (
    <section className="py-6 lg:py-20">
      <div className="mx-auto flex w-full max-w-[672px] flex-col gap-12 px-5 lg:gap-16 lg:px-0">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-base font-medium text-primary">FAQ</p>
          <h2 className="text-4xl font-medium tracking-[-0.025em] text-foreground lg:text-5xl lg:leading-none">
            Частые вопросы о резюме, которое лучше проходит первый просмотр
          </h2>
        </div>

        <div className="flex flex-col gap-5">
          {faqGroups.map((group) => (
            <FaqGroupCard key={group.title} {...group} />
          ))}

          <p className="text-center text-base font-medium text-foreground">
            Хотите быстро проверить резюме на слабые места?{" "}
            <a
              href="/files/hh-strong-resume-checklist.txt"
              download
              className="text-muted-foreground"
            >
              Скачайте чек-лист.
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

function FaqGroupCard({ defaultValue, icon, items, title }: FaqGroup) {
  return (
    <div className="rounded-[14px] bg-muted px-5 py-5 lg:px-6 lg:py-6">
      <div className="mb-2.5 flex items-center gap-2.5">
        <HugeiconsIcon
          icon={icon}
          size={20}
          strokeWidth={1.8}
          className="shrink-0 text-foreground"
        />
        <p className="text-lg font-medium text-foreground">{title}</p>
      </div>

      <Accordion
        defaultValue={defaultValue ? [defaultValue] : undefined}
        className="rounded-none border-0 bg-transparent"
      >
        {items.map((item) => (
          <AccordionItem
            key={item.question}
            value={item.question}
            className="border-border/80 data-open:bg-transparent"
          >
            <AccordionTrigger className="px-0 py-2.5 text-sm font-medium hover:no-underline">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="-mx-4 pb-0 text-sm text-foreground/90">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

const faqGroups: FaqGroup[] = [
  {
    title: "Структура",
    icon: AlertCircleIcon,
    defaultValue: "Сколько страниц должно быть у резюме?",
    items: [
      {
        question: "Сколько страниц должно быть у резюме?",
        answer:
          "Для большинства специалистов достаточно 1-2 страниц. Важно не уместить всё подряд, а оставить только то, что усиливает нужную роль и помогает быстро считать ваш профиль.",
      },
      {
        question: "Нужно ли писать раздел \"О себе\"?",
        answer:
          "Да, если он работает на позиционирование. Коротко объясните ваш профиль, специализацию и сильную сторону. Общие слова без фактов лучше убрать.",
      },
      {
        question: "Что делать, если кажется, что достижений мало?",
        answer:
          "Чаще всего достижения уже есть, просто они спрятаны в рутине. Смотрите на скорость, качество, выручку, экономию, масштаб, рост, процессы и влияние на команду или продукт.",
      },
      {
        question: "Нужно ли перечислять все обязанности?",
        answer:
          "Нет. Лучше выбрать то, что помогает понять ваш уровень и релевантность вакансии. Остальное можно убрать или сократить до одного общего пункта.",
      },
    ],
  },
  {
    title: "Подача",
    icon: CreditCardIcon,
    items: [
      {
        question: "Нужно ли фото в резюме?",
        answer:
          "Если формат площадки и контекст предполагают фото, оно должно быть нейтральным и деловым. Но само по себе фото не делает резюме сильнее, если страдает содержание.",
      },
      {
        question: "Как быстро адаптировать резюме под вакансию?",
        answer:
          "Не переписывайте всё с нуля. Достаточно обновить заголовок, первые пункты опыта, порядок навыков и акценты в разделе \"О себе\" под конкретную роль.",
      },
      {
        question: "Можно ли использовать один шаблон для разных ролей?",
        answer:
          "Базовую структуру можно сохранить, но акценты лучше менять. Один и тот же опыт по-разному подаётся для менеджерской, продуктовой или аналитической позиции.",
      },
      {
        question: "Что первым делом проверяет рекрутер?",
        answer:
          "Обычно за первые секунды смотрят название роли, текущий уровень, релевантный опыт и общую читаемость. Поэтому первый экран и верхние блоки особенно важны.",
      },
    ],
  },
];
