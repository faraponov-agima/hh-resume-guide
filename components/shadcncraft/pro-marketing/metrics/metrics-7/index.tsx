import {
  Metric,
  MetricActionButton,
  MetricLabel,
  MetricSubLabel,
} from "@/components/shadcncraft/pro-marketing/metric";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function Metrics7() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTitle>Что будет на выходе</SectionHeadingTitle>
          <SectionHeadingBody>
            После гайда у вас будет не просто аккуратное резюме, а понятный
            документ, который быстрее проходит первый просмотр и проще
            адаптируется под конкретную вакансию.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="grid justify-center gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-9">
          <Metric size="lg" alignment="center">
            <MetricLabel>Позиционирование</MetricLabel>
            <MetricSubLabel>
              Первый экран ясно показывает вашу роль, уровень и направление, без
              расплывчатых формулировок.
            </MetricSubLabel>
            <MetricActionButton render={<a href="#guide" />}>
              Смотреть структуру
            </MetricActionButton>
          </Metric>

          <Metric size="lg" alignment="center">
            <MetricLabel>Достижения</MetricLabel>
            <MetricSubLabel>
              Опыт описан через результат, влияние и масштаб, а не через список
              обязанностей.
            </MetricSubLabel>
            <MetricActionButton render={<a href="#examples" />}>
              Посмотреть разбор
            </MetricActionButton>
          </Metric>

          <Metric size="lg" alignment="center">
            <MetricLabel>Релевантность</MetricLabel>
            <MetricSubLabel>
              Резюме легче адаптировать под вакансию, потому что ключевые акценты
              и навыки уже собраны правильно.
            </MetricSubLabel>
            <MetricActionButton render={<a href="#mistakes" />}>
              Избежать ошибок
            </MetricActionButton>
          </Metric>

          <Metric size="lg" alignment="center">
            <MetricLabel>Финальная проверка</MetricLabel>
            <MetricSubLabel>
              У вас есть готовый чек-лист, чтобы быстро убрать воду, повторы и
              слабые места перед отправкой.
            </MetricSubLabel>
            <MetricActionButton
              render={<a href="/files/hh-strong-resume-checklist.txt" download />}
            >
              Скачать чек-лист
            </MetricActionButton>
          </Metric>
        </div>
      </div>
    </section>
  );
}
