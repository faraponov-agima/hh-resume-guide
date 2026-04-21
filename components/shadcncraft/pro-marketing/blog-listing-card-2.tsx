import { cn } from "@/lib/utils"
import {
  ProfileCard,
  ProfileCardAvatar,
  ProfileCardBody,
  ProfileCardDetails,
  ProfileCardName,
  ProfileCardVerifiedBadge,
} from "@/components/shadcncraft/pro-marketing/profile-card"

interface BlogListingCard2Props {
  orientation?: "horizontal" | "vertical"
  title: string
  body: string
  category?: string
  imageSrc: string
  readTime: string
  date: string
  authorName: string
  authorImageSrc: string
}

export function BlogListingCard2({
  orientation = "vertical",
  title,
  body,
  category,
  imageSrc,
  readTime,
  date,
  authorName,
  authorImageSrc,
  className,
  ...props
}: BlogListingCard2Props & React.ComponentProps<"div">) {
  return (
    <div
      data-slot="blog-listing-card"
      data-orientation={orientation}
      className={cn(
        "group/blog-listing-card relative flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm",
        orientation === "horizontal" && "sm:flex-row",
        className
      )}
      {...props}
    >
      {/* Blog Listing Card Image */}
      <div
        data-slot="blog-listing-card-image"
        className={cn(
          "relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-muted max-sm:rounded-b-xl",
          orientation === "vertical" && "rounded-b-xl",
          orientation === "horizontal" && "sm:w-[280px] sm:rounded-r-xl"
        )}
      >
        <img
          src={imageSrc}
          alt={title}
          className="absolute inset-0 size-full object-cover transition group-hover/blog-listing-card:opacity-90"
        />
      </div>

      {/* Blog Listing Card Content */}
      <div
        data-slot="blog-listing-card-content"
        className="group/blog-listing-card-content flex flex-1 flex-col gap-3 p-6"
      >
        {/* Listing meta */}
        <div
          data-slot="blog-listing-card-meta"
          className="flex items-center justify-between gap-3"
        >
          <span
            data-slot="blog-listing-card-category"
            className="text-sm font-medium text-primary"
          >
            {category}
          </span>
          <span
            data-slot="blog-listing-card-read-time"
            className="text-sm text-muted-foreground"
          >
            {readTime}
          </span>
        </div>

        {/* Title and body text */}
        <div className="grid max-w-3xl gap-1">
          <h3
            data-slot="blog-listing-card-title"
            className="text-lg font-medium tracking-tight text-balance text-foreground"
          >
            {title}
          </h3>
          <p
            data-slot="blog-listing-card-description"
            className="line-clamp-3 text-sm text-pretty text-muted-foreground"
          >
            {body}
          </p>
        </div>

        {/* Profile card */}
        <div
          data-slot="blog-listing-card-profile-container"
          className="mt-auto w-full"
        >
          {orientation === "vertical" && (
            <ProfileCard className="mt-auto">
              <ProfileCardAvatar src={authorImageSrc} name={authorName} />
              <ProfileCardDetails>
                <ProfileCardName>
                  {authorName} <ProfileCardVerifiedBadge />
                </ProfileCardName>
                <ProfileCardBody>{date}</ProfileCardBody>
              </ProfileCardDetails>
            </ProfileCard>
          )}

          {orientation === "horizontal" && (
            <ProfileCard className="mt-auto" variant="horizontal">
              <ProfileCardAvatar src={authorImageSrc} name={authorName} />
              <ProfileCardDetails>
                <ProfileCardName>
                  {authorName} <ProfileCardVerifiedBadge />
                </ProfileCardName>
                <ProfileCardBody>{date}</ProfileCardBody>
              </ProfileCardDetails>
            </ProfileCard>
          )}
        </div>
      </div>
    </div>
  )
}
