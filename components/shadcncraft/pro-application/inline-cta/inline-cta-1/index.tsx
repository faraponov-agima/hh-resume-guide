import { Button } from "@/components/ui/button";

export function InlineCTA1() {
  return (
    <div className="flex w-full max-w-3xl flex-col gap-5 overflow-hidden rounded-lg bg-card p-5 shadow-lg">
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-semibold text-foreground">
          Хотите узнать, как сейчас ваш сайт воспринимается ИИ-системами?
        </h3>
        <p className="text-sm text-foreground">
          Закажите бесплатный экспресс-аудит и мы покажем, где бренд теряется,
          искажается или вообще не появляется в ответах чат-ботов.
        </p>
      </div>

      <div className="flex w-full flex-col gap-2.5 md:flex-row">
        <Button variant="outline" render={<a href="#offer" />}>
          Посмотреть услугу
        </Button>
        <Button render={<a href="#contact" />}>Оставить заявку</Button>
      </div>
    </div>
  );
}
