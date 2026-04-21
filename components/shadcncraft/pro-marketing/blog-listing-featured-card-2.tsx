import { cn } from "@/lib/utils"
import {
  ProfileCard,
  ProfileCardAvatar,
  ProfileCardBody,
  ProfileCardDetails,
  ProfileCardName,
  ProfileCardVerifiedBadge,
} from "@/components/shadcncraft/pro-marketing/profile-card"

interface BlogListingFeaturedCard2Props {
  title: string
  body: string
  category?: string
  imageSrc: string
  readTime: string
  date: string
  authorName: string
  authorImageSrc: string
  tone?: "light" | "dark"
  disableOverlay?: boolean
}

export function BlogListingFeaturedCard2({
  title,
  body,
  category,
  imageSrc,
  readTime,
  date,
  authorName,
  authorImageSrc,
  tone = "dark",
  disableOverlay = false,
  className,
  ...props
}: BlogListingFeaturedCard2Props & React.ComponentProps<"div">) {
  const isDarkTone = tone === "dark"

  return (
    <div
      data-slot="blog-listing-card"
      className={cn(
        "group/blog-listing-card relative isolate h-[620px] w-full content-end overflow-hidden rounded-xl bg-card",
        className
      )}
      {...props}
    >
      {/* Blog Listing Card Image */}
      <div
        data-slot="blog-listing-card-image"
        className="absolute inset-0 size-full overflow-hidden bg-muted"
      >
        <img
          src={imageSrc}
          alt={title}
          className="size-full object-cover transition group-hover/blog-listing-card:brightness-90"
        />
      </div>

      {/* Blog Listing Card Content */}
      <div
        data-slot="blog-listing-card-content"
        className="group/blog-listing-card-content relative isolate flex w-full flex-col gap-3 p-6 lg:p-12 lg:pt-6"
      >
        {!disableOverlay && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[-1] size-full"
          >
            <div className="relative size-full bg-linear-to-t from-black/40 via-black/20 to-transparent">
              <div className="absolute inset-0 rounded-b-xl mask-[linear-gradient(to_top,black_0%,transparent_100%)] backdrop-blur-3xl [-webkit-mask-image:linear-gradient(to_top,black_0%,transparent_100%)]" />
              <div className="absolute inset-0 rounded-b-xl mask-[linear-gradient(to_top,black_20%,transparent_100%)] backdrop-blur-xl [-webkit-mask-image:linear-gradient(to_top,black_20%,transparent_100%)]" />
              <div className="absolute inset-0 rounded-b-xl mask-t-from-80% backdrop-blur-sm" />
            </div>
          </div>
        )}

        {/* Category */}
        <span
          data-slot="blog-listing-card-category"
          className={cn(
            "text-sm font-medium",
            isDarkTone ? "text-white" : "text-foreground"
          )}
        >
          {category}
        </span>

        {/* Title and body text */}
        <div className="grid max-w-3xl flex-1 gap-1.5">
          <h3
            data-slot="blog-listing-card-title"
            className={cn(
              "text-2xl font-semibold tracking-tight text-balance",
              isDarkTone ? "text-white" : "text-foreground"
            )}
          >
            {title}
          </h3>
          <p
            data-slot="blog-listing-card-description"
            className={cn(
              "line-clamp-3 text-base text-pretty",
              isDarkTone ? "text-white/70" : "text-muted-foreground"
            )}
          >
            {body}
          </p>
        </div>

        {/* Author and read time */}
        <div className="mt-auto flex flex-col justify-between gap-3 lg:flex-row">
          {/* Profile card */}
          <ProfileCard>
            <ProfileCardAvatar src={authorImageSrc} name={authorName} />
            <ProfileCardDetails>
              <ProfileCardName
                className={cn(isDarkTone ? "text-white" : "text-foreground")}
              >
                {authorName} <ProfileCardVerifiedBadge />
              </ProfileCardName>
              <ProfileCardBody
                className={cn(
                  isDarkTone ? "text-white/70" : "text-muted-foreground"
                )}
              >
                {date}
              </ProfileCardBody>
            </ProfileCardDetails>
          </ProfileCard>

          {/* Read time */}
          <span
            data-slot="blog-listing-card-read-time"
            className={cn(
              "text-sm lg:self-end-safe",
              isDarkTone ? "text-white/70" : "text-muted-foreground"
            )}
          >
            {readTime}
          </span>
        </div>
      </div>
    </div>
  )
}
