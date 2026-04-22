import { Button } from "@/components/ui/button";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTitle,
} from "@/components/shadcncraft/pro-marketing/section-heading";

export function CTA1() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 lg:px-8">
        <SectionHeading alignment="center">
          <SectionHeadingTitle>
            Скачайте чек-лист и проверьте, мешает ли резюме дойти до интервью
          </SectionHeadingTitle>
          <SectionHeadingBody>
            За 15 минут увидите, где документ теряет силу, и поймёте, что
            исправить перед следующим откликом.
          </SectionHeadingBody>
        </SectionHeading>

        <div className="flex flex-col gap-3 md:flex-row md:justify-center">
          <Button variant="secondary" render={<a href="#examples" />}>
            Посмотреть примеры
          </Button>
          <Button
            render={<a href="/files/hh-strong-resume-checklist.txt" download />}
          >
            Скачать чек-лист
          </Button>
        </div>
      </div>
    </section>
  );
}
