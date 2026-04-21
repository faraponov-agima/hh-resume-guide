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
          <SectionHeadingTagline>Что внутри гайда</SectionHeadingTagline>
          <SectionHeadingTitle>Три части, из которых собирается сильное резюме</SectionHeadingTitle>
          <SectionHeadingBody>
            Вместо длинного текста, короткая карта содержания. Внутри всё, что
            помогает быстро пересобрать резюме под нужную роль и не потерять
            главное.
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
    title: "Сильный первый экран",
    description: "Название роли, специализация, формат работы и короткое позиционирование без воды.",
    image: "/hh/lifestyle/lifestyle-5.jpg",
    href: "#mistakes",
  },
  {
    title: "Опыт через результат",
    description: "Как перевести обязанности в достижения, показать влияние, масштаб и заметный эффект.",
    image: "/hh/lifestyle/lifestyle-3.jpg",
    href: "#examples",
  },
  {
    title: "Адаптация и проверка",
    description: "Навыки, акценты под вакансию и финальный чек-лист перед откликом на позицию.",
    image: "/hh/object/object-2.jpg",
    href: "#download",
  },
];
