import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Metric({
  className,
  size = "default",
  alignment = "left",
  ...props
}: React.ComponentProps<"div"> & {
  size?: "default" | "lg";
  alignment?: "left" | "center";
}) {
  return (
    <div
      data-slot="metric"
      data-size={size}
      data-alignment={alignment}
      className={cn(
        "group/metric flex w-full min-w-0 max-w-xl flex-col items-start gap-y-0.5 font-sans",
        "data-[alignment=left]:border-l data-[alignment=left]:pl-6",
        "data-[alignment=center]:items-center data-[alignment=center]:gap-y-1.5 data-[alignment=center]:text-center",
        className
      )}
      {...props}
    />
  );
}

function MetricLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="metric-label"
      className={cn(
        "text-2xl leading-none font-semibold tracking-tight text-foreground break-words hyphens-auto group-data-[size=lg]/metric:text-4xl",
        className
      )}
      {...props}
    />
  );
}

function MetricSubLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="metric-description"
      className={cn("text-base text-pretty text-muted-foreground", className)}
      {...props}
    />
  );
}

function MetricActionButton({
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="metric-action-button"
      variant="link"
      className={cn("px-0!", className)}
      {...props}
    />
  );
}

export { Metric, MetricActionButton, MetricLabel, MetricSubLabel };
