import { Button } from "@/components/ui/button";
import { BlogListingCard2 } from "@/components/shadcncraft/pro-marketing/blog-listing-card-2";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function BlogListing4() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTagline>Работодатели</SectionHeadingTagline>
          <SectionHeadingTitle>Практика и инсайты для HR-специалистов: тренды, кейсы и рабочие подходы</SectionHeadingTitle>
          <SectionHeadingBody>
            Материалы о работе с ИИ, культуре компании, ускорении найма и
            изменениях в трудовом законодательстве.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="flex flex-col gap-5 lg:gap-9">
          <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:gap-9">
            {blogListings.map((blogListing) => (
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
            ))}
          </div>

          <Button variant="outline" className="self-center max-sm:w-full" render={<a href="#search" />} nativeButton={false}>
            Открыть поиск
          </Button>
        </div>
      </div>
    </section>
  );
}

const blogListings = [
  {
    id: 1,
    title: "Как подготовить правила для работы с ИИ",
    body: "Практический материал для компаний, где сотрудники уже используют ИИ и пора договориться о правилах.",
    category: "Работодатели",
    imageSrc: "/hh/lifestyle/lifestyle-2.jpg",
    readTime: "5 мин",
    date: "Апрель 2026",
    authorName: "Редакция hh.ru",
    authorImageSrc: "/hh/portraits/portrait-5.jpg",
  },
  {
    id: 2,
    title: "Как Т-Банк ускорил найм продактов",
    body: "Кейс о том, как ускорить подбор продуктовых специалистов и не потерять качество оценки.",
    category: "Работодатели",
    imageSrc: "/hh/spotlight/spotlight-red-1.jpg",
    readTime: "6 мин",
    date: "Апрель 2026",
    authorName: "Команда hh.ru",
    authorImageSrc: "/hh/portraits/portrait-6.jpg",
  },
  {
    id: 3,
    title: "Как поддержать культуру компании в трудное время",
    body: "О том, какие практики помогают сохранить командную культуру, когда рынок и процессы меняются слишком быстро.",
    category: "Работодатели",
    imageSrc: "/hh/object/object-2.jpg",
    readTime: "7 мин",
    date: "Апрель 2026",
    authorName: "Эксперты hh.ru",
    authorImageSrc: "/hh/portraits/portrait-1.jpg",
  },
  {
    id: 4,
    title: "Сможет ли ИИ научить руководителей мягким навыкам",
    body: "Разбираем, зачем менеджерам эмоциональный интеллект и в чём может помочь нейросеть.",
    category: "Работодатели",
    imageSrc: "/hh/lifestyle/lifestyle-3.jpg",
    readTime: "6 мин",
    date: "Апрель 2026",
    authorName: "Команда развития",
    authorImageSrc: "/hh/portraits/portrait-2.jpg",
  },
  {
    id: 5,
    title: "Изменения в Трудовом кодексе в 2026 году",
    body: "Что нового в оплате труда, пособиях, взносах и работе с особыми категориями сотрудников.",
    category: "Работодатели",
    imageSrc: "/hh/object/object-3.jpg",
    readTime: "8 мин",
    date: "Апрель 2026",
    authorName: "Юридическая редакция",
    authorImageSrc: "/hh/portraits/portrait-3.jpg",
  },
  {
    id: 6,
    title: "Как МИФ закрывает вакансии, не выходя на рынок",
    body: "Кейс о внутреннем найме и поиске сильных кандидатов внутри уже существующей аудитории компании.",
    category: "Работодатели",
    imageSrc: "/hh/lifestyle/lifestyle-4.jpg",
    readTime: "5 мин",
    date: "Апрель 2026",
    authorName: "Редакция hh.ru",
    authorImageSrc: "/hh/portraits/portrait-4.jpg",
  },
];
