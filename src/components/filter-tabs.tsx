import { useCallback, type KeyboardEvent } from "react"

export type FilterOption<T extends string> = {
  value: T
  label: string
}

/**
 * A row of filter tabs. The active tab controls the panel identified by
 * `panelId`, and the arrow keys move between options.
 */
export function FilterTabs<T extends string>({
  label,
  value,
  options,
  onChange,
  panelId,
  idPrefix,
}: {
  label: string
  value: T
  options: FilterOption<T>[]
  onChange: (value: T) => void
  panelId: string
  idPrefix: string
}) {
  const move = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      let next = index

      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        next = (index + 1) % options.length
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        next = (index - 1 + options.length) % options.length
      } else if (event.key === "Home") {
        next = 0
      } else if (event.key === "End") {
        next = options.length - 1
      } else {
        return
      }

      event.preventDefault()
      onChange(options[next].value)
      document.getElementById(`${idPrefix}-${options[next].value}`)?.focus()
    },
    [idPrefix, onChange, options]
  )

  return (
    <div className="tabs-list" role="tablist" aria-label={label}>
      {options.map((option, index) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            id={`${idPrefix}-${option.value}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={panelId}
            tabIndex={active ? 0 : -1}
            data-state={active ? "active" : "inactive"}
            className="tabs-trigger"
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => move(event, index)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
