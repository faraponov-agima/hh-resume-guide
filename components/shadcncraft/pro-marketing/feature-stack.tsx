"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { FeaturedIcon } from "@/components/shadcncraft/pro-marketing/featured-icon";

function FeatureStack({
  size = "md",
  alignment = "center",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  size?: "sm" | "md" | "lg";
  alignment?: "left" | "center";
}) {
  return (
    <div
      data-slot="feature-stack"
      data-size={size}
      data-alignment={alignment}
      className={cn(
        "group/feature-stack flex max-w-xl flex-col justify-start gap-4 [&_svg]:shrink-0",
        "data-[size=lg]:max-w-3xl",
        "data-[alignment=center]:items-center data-[alignment=center]:text-center",
        "data-[alignment=left]:items-start data-[alignment=left]:text-left",
        className
      )}
      {...props}
    />
  );
}

function FeatureStackMedia({
  className,
  children,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & {
  variant?: "default" | "featured-circular" | "featured-square";
}) {
  const isFeatured = variant === "featured-circular" || variant === "featured-square";

  if (isFeatured) {
    const featuredIconVariant = variant === "featured-circular" ? "circular" : "square";
    const sizeOverrideClasses = cn(
      // default overrides

      // sm overrides
      "group-data-[size=sm]/feature-stack:size-11",
      "group-data-[size=sm]/feature-stack:[&_svg:not([class*='size-'])]:size-4",
      // md overrides
      "group-data-[size=md]/feature-stack:size-16",
      "group-data-[size=md]/feature-stack:[&_svg:not([class*='size-'])]:size-5",
      // lg overrides
      "group-data-[size=lg]/feature-stack:size-16",
      "group-data-[size=lg]/feature-stack:[&_svg:not([class*='size-'])]:size-5"
    );

    return (
      <div
        data-variant={variant}
        data-slot="feature-stack-media"
        className={cn(
          "group/feature-stack-media",
          "shrink-0 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='text-'])]:text-primary",
          className
        )}
        {...props}
      >
        <FeaturedIcon variant={featuredIconVariant} className={cn(sizeOverrideClasses)}>
          {children}
        </FeaturedIcon>
      </div>
    );
  }

  return (
    <div
      data-variant={variant}
      data-slot="feature-stack-media"
      className={cn(
        "shrink-0 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='text-'])]:text-primary",
        "group-data-[size=sm]/feature-stack:[&_svg:not([class*='size-'])]:size-6",
        "group-data-[size=md]/feature-stack:[&_svg:not([class*='size-'])]:size-7",
        "group-data-[size=lg]/feature-stack:[&_svg:not([class*='size-'])]:size-9",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function FeatureStackHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="feature-stack-header"
      className={cn(
        "group/feature-stack-header flex flex-col gap-1",
        "group-data-[size=lg]/feature-stack:gap-4",
        className
      )}
      {...props}
    />
  );
}

function FeatureStackTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="feature-stack-title"
      className={cn(
        "text-xl font-semibold tracking-tight text-balance text-foreground",
        "group-data-[size=sm]/feature-stack:text-base group-data-[size=sm]/feature-stack:font-medium",
        "group-data-[size=lg]/feature-stack:text-3xl group-data-[size=lg]/feature-stack:tracking-tight",
        className
      )}
      {...props}
    />
  );
}

function FeatureStackDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="feature-stack-description"
      className={cn(
        "text-lg font-normal text-pretty text-muted-foreground",
        "group-data-[size=sm]/feature-stack:text-sm",
        className
      )}
      {...props}
    />
  );
}

function FeatureStackContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="feature-stack-content"
      className={cn("group/feature-stack-content", className)}
      {...props}
    />
  );
}

function FeatureStackFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="feature-stack-footer"
      className={cn("group/feature-stack-footer", className)}
      {...props}
    />
  );
}

export {
  FeatureStack,
  FeatureStackContent,
  FeatureStackDescription,
  FeatureStackFooter,
  FeatureStackHeader,
  FeatureStackMedia,
  FeatureStackTitle,
};
