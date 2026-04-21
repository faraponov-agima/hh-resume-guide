import {
  SectionHeading,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function Benefits9() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading>
          <SectionHeadingTitle>Что такое оптимизация под ИИ-чат-боты</SectionHeadingTitle>
        </SectionHeading>

        <div className="grid gap-5 lg:grid-cols-2 lg:gap-9">
          <div className="space-y-4 text-base text-pretty text-muted-foreground lg:text-xl">
            <p>
              Это комплекс мер, который помогает поместить ваш сайт в число
              приоритетных источников для ИИ-систем. Мы не взламываем алгоритмы, а
              работаем с их логикой: учим ИИ видеть и правильно интерпретировать
              информацию о вашем бренде.
            </p>
            <p>
              Для чат-ботов важны не только слова на странице, но и то, насколько
              согласованно, точно и полно бренд описан на сайте и за его пределами.
            </p>
          </div>
          <div className="space-y-4 text-base text-pretty text-muted-foreground lg:text-xl">
            <p>
              В отличие от классической SEO-оптимизации, здесь акцент смещается с
              ранжирования страниц на три вещи:
            </p>
            <ul className="list-disc space-y-3 pl-6 text-base text-pretty text-foreground marker:text-muted-foreground lg:text-lg">
              <li>достоверность и структурированность данных;</li>
              <li>авторитетность источника и внешние подтверждения;</li>
              <li>полноту картины, чтобы ИИ мог дать исчерпывающий ответ.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
