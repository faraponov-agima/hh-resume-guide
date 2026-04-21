import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function Contact11() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:gap-16 lg:px-8">
        <div className="mx-auto w-full max-w-md">
          <SectionHeading alignment="center">
            <SectionHeadingTagline>Экспресс-аудит</SectionHeadingTagline>
            <SectionHeadingTitle>
              Готовы вывести бренд на первые позиции в ответах ИИ?
            </SectionHeadingTitle>
            <SectionHeadingBody>
              Оставьте заявку, и мы проведём бесплатный экспресс-аудит
              видимости вашего сайта в чат-ботах.
            </SectionHeadingBody>
          </SectionHeading>
        </div>

        <div className="mx-auto w-full max-w-md">
          <form className="flex flex-col gap-4" aria-label="Форма заявки">
            <div className="flex w-full flex-col gap-2">
              <Label htmlFor="contact-name">Имя</Label>
              <Input id="contact-name" placeholder="Иван Иванов" />
            </div>

            <div className="flex w-full flex-col gap-2">
              <Label htmlFor="contact-email">Рабочая почта</Label>
              <Input id="contact-email" placeholder="name@company.ru" />
            </div>

            <div className="flex w-full flex-col gap-2">
              <Label htmlFor="contact-task">Коротко о сайте и задаче</Label>
              <Textarea
                id="contact-task"
                placeholder="Сайт компании, приоритетные запросы, конкуренты, что важно усилить"
                className="h-32"
              />
            </div>

            <label className="flex items-center gap-2 py-2 text-sm font-normal">
              <Checkbox />
              <span>
                Вы соглашаетесь с{" "}
                <a
                  href="https://www.agima.ru/upload/politic.pdf"
                  className="text-primary underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  политикой обработки данных
                </a>
              </span>
            </label>

            <Button type="submit" className="w-full">
              Отправить заявку
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
