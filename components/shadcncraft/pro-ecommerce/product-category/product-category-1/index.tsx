import {
  ProductCategoryCard,
  ProductCategoryCardContent,
  ProductCategoryCardDescription,
  ProductCategoryCardImage,
  ProductCategoryCardOverlay,
  ProductCategoryCardTitle,
} from "@/components/shadcncraft/pro-ecommerce/product-category-card-1";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function ProductCategory1() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTagline>Что именно усиливает гайд</SectionHeadingTagline>
          <SectionHeadingTitle>Три рычага, которые влияют на шанс пройти дальше</SectionHeadingTitle>
          <SectionHeadingBody>
            Фокус не на красивой упаковке ради упаковки. Внутри три ключевые
            зоны, из-за которых резюме либо цепляет на первом просмотре, либо
            теряет внимание.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="grid gap-5 md:grid-cols-3 md:gap-9">
          {categories.map((category) => (
            <a key={category.title} href={category.href} className="flex">
              <ProductCategoryCard className="min-h-[420px] w-full">
                <ProductCategoryCardImage src={category.image} alt={category.title} />
                <ProductCategoryCardOverlay />
                <ProductCategoryCardContent>
                  <ProductCategoryCardTitle>{category.title}</ProductCategoryCardTitle>
                  <ProductCategoryCardDescription>
                    {category.description}
                  </ProductCategoryCardDescription>
                </ProductCategoryCardContent>
              </ProductCategoryCard>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const categories = [
  {
    title: "Первый экран с ясным позиционированием",
    description: "Роль, специализация и ценность кандидата считываются сразу, без общих слов и лишнего шума.",
    image: "/hh/lifestyle/lifestyle-5.jpg",
    href: "#mistakes",
  },
  {
    title: "Опыт, который доказывает результат",
    description: "Пункты опыта показывают вклад, масштаб и эффект, а не просто список задач.",
    image: "/hh/lifestyle/lifestyle-3.jpg",
    href: "#examples",
  },
  {
    title: "Релевантность под нужную вакансию",
    description: "Акценты, навыки и финальная проверка помогают быстрее адаптировать резюме под конкретную роль.",
    image: "/hh/object/object-2.jpg",
    href: "#download",
  },
];
