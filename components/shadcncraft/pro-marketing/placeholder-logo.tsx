import { cn } from "@/lib/utils";

export function PlaceholderLogo({
  className,
  onlyIcon = false,
  ...props
}: React.ComponentProps<"div"> & { onlyIcon?: boolean }) {
  if (onlyIcon) {
    return (
      <span
        className={cn(
          "inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[color:var(--hh-brand-red)] text-sm font-semibold text-white",
          className
        )}
        {...props}
      >
        hh
      </span>
    );
  }

  return (
    <div className={cn("flex shrink-0 items-center gap-2.5", className)} {...props}>
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[color:var(--hh-brand-red)] text-sm font-semibold text-white">
        hh
      </span>
      <span className="text-sm leading-none font-semibold text-nowrap text-foreground">
        hh.ru
      </span>
    </div>
  );
}
