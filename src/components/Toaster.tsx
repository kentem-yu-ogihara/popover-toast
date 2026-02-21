import { useRef, useEffect, useSyncExternalStore, type CSSProperties } from 'react'
import { subscribe, getSnapshot } from '../store'
import { Toast } from './Toast'
import type { ToasterProps } from '../types'

const DEFAULT_DURATION = 4000
const DEFAULT_GAP = 8
const DEFAULT_OFFSET = '1rem'
const DEFAULT_POSITION = 'bottom-right'

export function Toaster({
  position = DEFAULT_POSITION,
  duration = DEFAULT_DURATION,
  gap = DEFAULT_GAP,
  offset = DEFAULT_OFFSET,
  maxToasts = 5,
}: ToasterProps) {
  const popoverRef = useRef<HTMLDivElement>(null)
  const toasts = useSyncExternalStore(subscribe, getSnapshot)
  const visibleToasts = toasts.slice(-maxToasts)

  // Show/hide the popover based on whether there are toasts
  useEffect(() => {
    const el = popoverRef.current
    if (!el) return

    if (visibleToasts.length > 0) {
      // showPopover() throws if already showing — guard with try/catch
      try {
        el.showPopover()
      } catch {
        // already open
      }
    } else {
      try {
        el.hidePopover()
      } catch {
        // already hidden
      }
    }
  }, [visibleToasts.length])

  const offsetValue = typeof offset === 'number' ? `${offset}px` : offset

  return (
    <div
      popover="manual"
      ref={popoverRef}
      data-toast-popover=""
      data-position={position}
      style={{
        '--toast-gap': `${gap}px`,
        '--toast-offset': offsetValue,
      } as CSSProperties}
    >
      {visibleToasts.map((t) => (
        <Toast
          key={t.id}
          {...t}
          defaultDuration={duration}
        />
      ))}
    </div>
  )
}
