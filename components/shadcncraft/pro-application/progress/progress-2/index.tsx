import {
  ProgressItem,
  ProgressItemContent,
  ProgressItemDescription,
  ProgressItemHeader,
  ProgressItemIndicator,
  ProgressItemSeparator,
  ProgressItemTitle,
} from "@/components/shadcncraft/pro-application/progress-item-1";

export function Progress2() {
  return (
    <div className="flex flex-col">
      <ProgressItem direction="vertical">
        <ProgressItemHeader>
          <ProgressItemIndicator>1</ProgressItemIndicator>
          <ProgressItemSeparator />
        </ProgressItemHeader>

        <ProgressItemContent>
          <ProgressItemTitle>Аудит</ProgressItemTitle>
          <ProgressItemDescription>
            Анализируем, как ИИ-боты воспринимают ваш сайт и сайты конкурентов,
            выявляем точки роста.
          </ProgressItemDescription>
        </ProgressItemContent>
      </ProgressItem>

      <ProgressItem direction="vertical">
        <ProgressItemHeader>
          <ProgressItemIndicator>2</ProgressItemIndicator>
          <ProgressItemSeparator />
        </ProgressItemHeader>

        <ProgressItemContent>
          <ProgressItemTitle>Roadmap</ProgressItemTitle>
          <ProgressItemDescription>
            Составляем детальный план: технические правки, контент-стратегия и работа
            с внешними ссылками.
          </ProgressItemDescription>
        </ProgressItemContent>
      </ProgressItem>

      <ProgressItem direction="vertical">
        <ProgressItemHeader>
          <ProgressItemIndicator>3</ProgressItemIndicator>
          <ProgressItemSeparator />
        </ProgressItemHeader>

        <ProgressItemContent>
          <ProgressItemTitle>Внедрение</ProgressItemTitle>
          <ProgressItemDescription>
            Оптимизируем сайт, корректируем контент и усиливаем цифровой след бренда.
          </ProgressItemDescription>
        </ProgressItemContent>
      </ProgressItem>

      <ProgressItem direction="vertical">
        <ProgressItemHeader>
          <ProgressItemIndicator>4</ProgressItemIndicator>
          <ProgressItemSeparator />
        </ProgressItemHeader>

        <ProgressItemContent>
          <ProgressItemTitle>Мониторинг</ProgressItemTitle>
          <ProgressItemDescription>
            Ежемесячно отслеживаем динамику упоминаний в ответах ИИ и вносим
            корректировки для устойчивого роста.
          </ProgressItemDescription>
        </ProgressItemContent>
      </ProgressItem>
    </div>
  );
}
