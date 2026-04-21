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
            <SectionHeadingTagline>Что мы предлагаем</SectionHeadingTagline>
            <SectionHeadingTitle>Три направления работы под ИИ-выдачу</SectionHeadingTitle>
            <SectionHeadingBody>
              Мы берём на себя полный цикл оптимизации: от анализа текущей видимости
              бренда в ответах ИИ до технических правок сайта и усиления внешних
              сигналов.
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
                  alt=""
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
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
    title: "Анализ цитирования бренда в ответах ИИ",
    description:
      "Проверяем, как и насколько часто ваш бренд и конкуренты упоминаются в ответах ChatGPT, Perplexity, Яндекс GPT, Grok и других ИИ-ассистентов.",
    items: [
      "Мониторим упоминания вашей компании и конкурентов в ответах ИИ",
      "Выявляем слабые места: некорректные данные, упущенные преимущества, ошибки в фактах",
      "Даём рекомендации по корректировке контента для точного отражения в ИИ-ответах",
      "Сравниваем с конкурентами: кто чаще цитируется и какие преимущества подчеркиваются",
      "Находим белые пятна: ключевые запросы, где ваш бренд отсутствует в ответах",
    ],
    image: "/images/generated/ai-brand-audit-v1.webp",
  },
  {
    title: "Техническая оптимизация сайта",
    description:
      "Готовим сайт к тому, чтобы ИИ лучше понимал и цитировал ваш контент.",
    items: [
      "Внедряем структурированные данные для улучшения семантического анализа ИИ",
      "Адаптируем контент под запросы чат-ботов: FAQ, чёткие определения, контекстные ответы",
      "Ускоряем загрузку страниц и проводим мобильную оптимизацию: скорость влияет на приоритет в динамических ответах",
    ],
    image: "/images/generated/ai-technical-optimization-v1.webp",
  },
  {
    title: "Усиление внешних сигналов",
    description:
      "Повышаем авторитетность бренда в глазах ИИ-систем за пределами самого сайта.",
    items: [
      "Работаем с авторитетными источниками: экспертные материалы, статьи и исследования, на которые ссылаются ИИ",
      "Управляем онлайн-репутацией: увеличиваем упоминания бренда в СМИ, отзовиках и тематических сообществах",
    ],
    image: "/images/generated/ai-authority-signals-v1.webp",
  },
];
