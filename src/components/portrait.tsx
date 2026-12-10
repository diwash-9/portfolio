import { cn } from "@/lib/utils"

/**
 * The portrait used on the homepage and about page. The source is the same
 * image as the GitHub profile, stored locally with AVIF and WebP alternatives
 * so the page does not depend on a third-party avatar host.
 */
export function Portrait({
  className,
  loading = "lazy",
}: {
  className?: string
  loading?: "lazy" | "eager"
}) {
  return (
    <figure className={cn("portrait", className)}>
      <picture className="contents">
        <source srcSet="/devraj.avif" type="image/avif" />
        <source srcSet="/devraj.webp" type="image/webp" />
        <img
          src="/devraj.jpg"
          alt="Devraj Khatiwada"
          width={460}
          height={460}
          loading={loading}
          fetchPriority={loading === "eager" ? "high" : "auto"}
          decoding="async"
          className="portrait-image"
        />
      </picture>
    </figure>
  )
}
