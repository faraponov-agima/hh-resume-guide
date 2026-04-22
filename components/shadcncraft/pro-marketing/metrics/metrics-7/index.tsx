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
          <SectionHeadingTitle>Какой результат должен дать этот гайд</SectionHeadingTitle>
          <SectionHeadingBody>
            Цель не в том, чтобы резюме стало просто аккуратнее. Цель в том,
            чтобы его быстрее понимали, легче соотносили с вакансией и чаще
            двигали дальше.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="grid justify-center gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-9">
          <Metric size="lg" alignment="center">
            <MetricLabel>Первый просмотр</MetricLabel>
            <MetricSubLabel>
              Рекрутер быстрее понимает вашу роль, уровень и специализацию уже
              по верхней части резюме.
            </MetricSubLabel>
            <MetricActionButton render={<a href="#guide" />}>
              Смотреть структуру
            </MetricActionButton>
          </Metric>

          <Metric size="lg" alignment="center">
            <MetricLabel>Аргументы</MetricLabel>
            <MetricSubLabel>
              Опыт звучит через результат, влияние и масштаб, поэтому сильные
              кейсы работают как доказательство ценности.
            </MetricSubLabel>
            <MetricActionButton render={<a href="#examples" />}>
              Посмотреть разборы
            </MetricActionButton>
          </Metric>

          <Metric size="lg" alignment="center">
            <MetricLabel>Релевантность</MetricLabel>
            <MetricSubLabel>
              Резюме проще адаптировать под вакансию, потому что ключевые
              навыки и акценты уже собраны логично.
            </MetricSubLabel>
            <MetricActionButton render={<a href="#mistakes" />}>
              Избежать ошибок
            </MetricActionButton>
          </Metric>

          <Metric size="lg" alignment="center">
            <MetricLabel>Готовность к отклику</MetricLabel>
            <MetricSubLabel>
              Чек-лист помогает быстро убрать шум, слабые места и повторы перед
              отправкой.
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
