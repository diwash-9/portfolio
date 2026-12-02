import { useCallback, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { Picture } from "@/components/picture"

export type LightboxItem = {
  image: string
  title: string
  note?: string
}

/**
 * Full-screen viewer for a list of images. Rendered on top of the page with a
 * fixed overlay; supports Escape to close, arrow keys to move, and traps focus
 * on the dialog while open.
 */
export function Lightbox({
  items,
  index,
  onClose,
  onIndexChange,
}: {
  items: LightboxItem[]
  index: number
  onClose: () => void
  onIndexChange: (index: number) => void
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const item = items[index]
  const multiple = items.length > 1

  const goPrev = useCallback(() => {
    onIndexChange((index - 1 + items.length) % items.length)
  }, [index, items.length, onIndexChange])

  const goNext = useCallback(() => {
    onIndexChange((index + 1) % items.length)
  }, [index, items.length, onIndexChange])

  // Close on Escape, navigate with the arrow keys, and keep Tab inside the
  // dialog while it is open.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose()
        return
      }
      if (e.key === "ArrowLeft" && multiple) {
        goPrev()
        return
      }
      if (e.key === "ArrowRight" && multiple) {
        goNext()
        return
      }
      if (e.key !== "Tab" || !dialogRef.current) return

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (e.shiftKey && (active === first || active === dialogRef.current)) {
        e.preventDefault()
        last.focus()
      } else if (
        !e.shiftKey &&
        (active === last || active === dialogRef.current)
      ) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [goPrev, goNext, multiple, onClose])

  // Lock background scroll, move focus into the dialog, and restore the
  // trigger's focus when the viewer closes.
  useEffect(() => {
    const previous = document.body.style.overflow
    returnFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    document.body.style.overflow = "hidden"
    dialogRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
      returnFocusRef.current?.focus()
    }
  }, [])

  if (!item) return null

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, image ${index + 1} of ${items.length}`}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex flex-col bg-black/90 backdrop-blur-sm outline-none"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-white sm:px-6">
        <p className="font-mono text-xs text-white/70">
          {index + 1} / {items.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-8">
        {multiple ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              goPrev()
            }}
            aria-label="Previous certificate"
            className="absolute left-2 z-10 border border-white/20 bg-white/10 p-2 text-white transition-colors hover:bg-white/20 sm:left-6"
          >
            <ChevronLeft className="size-6" />
          </button>
        ) : null}

        <Picture
          src={item.image}
          alt={item.title}
          loading="eager"
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full object-contain"
        />

        {multiple ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              goNext()
            }}
            aria-label="Next certificate"
            className="absolute right-2 z-10 border border-white/20 bg-white/10 p-2 text-white transition-colors hover:bg-white/20 sm:right-6"
          >
            <ChevronRight className="size-6" />
          </button>
        ) : null}
      </div>

      <div className="px-4 pb-6 text-center text-white sm:px-6">
        <p className="text-lg font-medium">{item.title}</p>
        {item.note ? (
          <p className="mx-auto mt-1 max-w-xl text-sm text-white/70">
            {item.note}
          </p>
        ) : null}
      </div>
    </div>
  )
}
