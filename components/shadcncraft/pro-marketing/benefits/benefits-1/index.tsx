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
          <SectionHeadingTagline>Как это работает на практике</SectionHeadingTagline>
          <SectionHeadingTitle>Как ИИ находит, собирает и цитирует источники</SectionHeadingTitle>
          <SectionHeadingBody>
            ИИ не выбирает сайт случайно. Он собирает ответ из структуры, фактов,
            подтверждений и согласованности данных на разных площадках.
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
                    alt=""
                    className="h-auto w-full object-cover"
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
    title: "ИИ ищет факты",
    description:
      "Когда пользователь задаёт вопрос, модель сканирует интернет в поисках релевантных и проверяемых данных.",
    items: [
      "структурированные данные и разметку Schema.org",
      "чёткие определения, списки и FAQ-блоки",
      "авторитетные источники: СМИ, исследования, экспертные публикации",
      "согласованность информации на сайте и внешних площадках",
    ],
    image:
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1600&q=80",
  },
  {
    icon: Activity01Icon,
    title: "Формируется ответ",
    description:
      "ИИ компилирует данные из нескольких источников и выбирает наиболее точные и полные.",
    items: [
      "если сайт содержит чёткие ответы на популярные вопросы, шанс цитирования выше",
      "если страницы размечены семантически, модель проще извлекает факты",
      "если бренд упоминается во внешних авторитетных источниках, ответу доверяют сильнее",
    ],
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80",
  },
  {
    icon: UserGroupIcon,
    title: "Вы получаете выгоду",
    description:
      "В ответах чат-бота пользователь видит не случайный шум, а корректную картину о компании.",
    items: [
      "корректную информацию о вашей компании",
      "ссылку на ваш сайт как на релевантный источник",
      "ключевые преимущества вашего продукта или услуги",
    ],
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1600&q=80",
  },
];
