import {
  AlertCircleIcon,
  HourglassIcon,
  LinkSquare02Icon,
  UserMultiple02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";
import {
  SubFeature,
  SubFeatureDescription,
  SubFeatureTitle,
} from "@/components/shadcncraft/pro-marketing/sub-feature";

export function Benefits7() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTagline>Почему это важно</SectionHeadingTagline>
          <SectionHeadingTitle>
            ИИ уже влияет на трафик, репутацию и выбор пользователя
          </SectionHeadingTitle>
          <SectionHeadingBody>
            Попасть в короткий список источников важно сейчас: ИИ не показывает всю
            выдачу, а выбирает несколько ответов и формулирует итог сам.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="grid w-full gap-5 md:grid-cols-[1fr_auto_1fr] md:border-b lg:gap-9">
          <BenefitCard
            title="Трафик уходит в чат"
            body="Пользователь получает готовый ответ прямо в интерфейсе чат-бота и часто не доходит до классической поисковой выдачи."
            image="/images/generated/ai-traffic-shift-v2.webp"
            className="py-5 lg:py-9"
          />

          <Separator orientation="vertical" className="hidden h-full md:block" />
          <Separator className="w-full md:hidden" />

          <BenefitCard
            title="Ошибки ИИ влияют на выбор"
            body="Если модель цитирует конкурентов, устаревшие данные или искажённые факты о бренде, это напрямую меняет доверие и решение пользователя."
            image="/images/generated/ai-reputation-risk-v1.webp"
            className="py-5 lg:py-9"
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-9">
          {subFeatures.map((feature) => (
            <SubFeature key={feature.title}>
              <SubFeatureTitle className="text-lg">
                <HugeiconsIcon icon={feature.icon} />
                {feature.title}
              </SubFeatureTitle>
              <SubFeatureDescription>{feature.description}</SubFeatureDescription>
            </SubFeature>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitCard({
  title,
  body,
  image,
  className,
}: React.ComponentProps<"div"> & { title: string; body: string; image: string }) {
  return (
    <div className="@container/benefit-card">
      <div
        data-slot="benefit-card"
        className={cn("flex flex-col gap-5 @xl/benefit-card:gap-6", className)}
      >
        <div className="flex flex-1 flex-col gap-1.5">
          <h3 className="text-3xl font-semibold tracking-tight">{title}</h3>
          <p className="text-lg font-normal text-muted-foreground">{body}</p>
        </div>

        <div className="relative aspect-square size-full overflow-hidden rounded-lg">
          <img
            src={image}
            className="size-full object-cover"
            alt={title}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
  );
}

const subFeatures: Array<{
  icon: IconSvgElement;
  title: string;
  description: string;
}> = [
  {
    icon: UserMultiple02Icon,
    title: "73% выбирают готовый ответ",
    description:
      "Пользователи всё чаще предпочитают чат-ботов классическому поиску и получают итог прямо в диалоге.",
  },
  {
    icon: HourglassIcon,
    title: "ИИ цитирует 3-5 источников",
    description:
      "Если вашего сайта нет в коротком списке, видимость по запросу теряется почти полностью.",
  },
  {
    icon: AlertCircleIcon,
    title: "Ошибки бьют по доверию",
    description:
      "Неверные цены, контакты и факты в ответах ИИ пользователь считывает как актуальную справку о бренде.",
  },
  {
    icon: LinkSquare02Icon,
    title: "Конкуренты уже оптимизируются",
    description:
      "Если соперники понятнее и заметнее для ИИ, именно их чат-бот будет рекомендовать в ответе.",
  },
];
