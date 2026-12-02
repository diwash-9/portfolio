export function PageFallback() {
  return (
    <div
      className="container-editorial flex min-h-[50vh] items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <span className="meta">Loading</span>
    </div>
  )
}
