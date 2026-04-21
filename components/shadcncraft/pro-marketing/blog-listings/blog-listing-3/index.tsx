import { Button } from "@/components/ui/button";
import { BlogListingCard2 } from "@/components/shadcncraft/pro-marketing/blog-listing-card-2";
import { BlogListingFeaturedCard2 } from "@/components/shadcncraft/pro-marketing/blog-listing-featured-card-2";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function BlogListing3() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTagline>Практические разборы</SectionHeadingTagline>
          <SectionHeadingTitle>
            Как превратить обычные пункты резюме в сильные аргументы
          </SectionHeadingTitle>
          <SectionHeadingBody>
            Показываем, как переписывать реальные блоки резюме так, чтобы опыт,
            навыки и первый экран читались быстрее и убедительнее.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="flex flex-col gap-5 lg:gap-9">
          <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-9">
            {blogListings.map((blogListing) => {
              if (blogListing.featured) {
                return (
                  <div className="col-span-full" key={blogListing.id}>
                    <BlogListingFeaturedCard2
                      category={blogListing.category}
                      title={blogListing.title}
                      body={blogListing.body}
                      imageSrc={blogListing.imageSrc}
                      readTime={blogListing.readTime}
                      date={blogListing.date}
                      authorName={blogListing.authorName}
                      authorImageSrc={blogListing.authorImageSrc}
                    />
                  </div>
                );
              }

              return (
                <BlogListingCard2
                  key={blogListing.id}
                  title={blogListing.title}
                  body={blogListing.body}
                  category={blogListing.category}
                  imageSrc={blogListing.imageSrc}
                  readTime={blogListing.readTime}
                  date={blogListing.date}
                  authorName={blogListing.authorName}
                  authorImageSrc={blogListing.authorImageSrc}
                />
              );
            })}
          </div>

          <Button
            variant="outline"
            className="self-center max-sm:w-full"
            render={<a href="/files/hh-strong-resume-checklist.txt" download />}
            nativeButton={false}
          >
            Скачать чек-лист
          </Button>
        </div>
      </div>
    </section>
  );
}

const blogListings = [
  {
    id: 1,
    title: "Было: список задач. Стало: понятная история про вклад и результат",
    body:
      "Разбираем, как переписать опыт так, чтобы вместо общих обязанностей появились контекст, масштаб, действия и эффект для команды, продукта или бизнеса.",
    category: "Разбор опыта",
    imageSrc: "/hh/spotlight/spotlight-red-dark-1.jpg",
    readTime: "3 мин",
    date: "Апрель 2026",
    authorName: "Редакция hh.ru",
    authorImageSrc: "/hh/portraits/portrait-1.jpg",
    featured: true,
  },
  {
    id: 2,
    title: "Как усилить первый экран резюме",
    body:
      "Заголовок, специализация, формат работы и 2-3 сигнала уровня, которые помогают считать ваш профиль за первые 15 секунд.",
    category: "Первый экран",
    imageSrc: "/hh/lifestyle/lifestyle-1.jpg",
    readTime: "4 мин",
    date: "Апрель 2026",
    authorName: "Команда hh.ru",
    authorImageSrc: "/hh/portraits/portrait-2.jpg",
    featured: false,
  },
  {
    id: 3,
    title: "Как превратить обязанности в достижения",
    body:
      "Ищем цифры, влияние, скорость, масштаб и результат, чтобы опыт звучал сильнее и работал на нужную роль, а не оставался перечислением рутины.",
    category: "Опыт",
    imageSrc: "/hh/object/object-1.jpg",
    readTime: "5 мин",
    date: "Апрель 2026",
    authorName: "Редакция hh.ru",
    authorImageSrc: "/hh/portraits/portrait-3.jpg",
    featured: false,
  },
  {
    id: 4,
    title: "Как адаптировать резюме под вакансию",
    body:
      "Показываем, какие акценты менять в заголовке, навыках и верхних пунктах опыта, чтобы не переписывать документ с нуля перед каждым откликом.",
    category: "Адаптация",
    imageSrc: "/hh/lifestyle/lifestyle-5.jpg",
    readTime: "4 мин",
    date: "Апрель 2026",
    authorName: "Эксперты hh.ru",
    authorImageSrc: "/hh/portraits/portrait-4.jpg",
    featured: false,
  },
];
