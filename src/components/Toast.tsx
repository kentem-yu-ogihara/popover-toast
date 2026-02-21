import { useEffect, useRef } from 'react'
import { removeToast, updateToast } from '../store'
import type { ToastItem } from '../types'

const DEFAULT_DURATION = 4000

const TYPE_ICONS: Record<string, string> = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ',
  default: '',
}

interface ToastProps extends ToastItem {
  defaultDuration: number
}

export function Toast({
  id,
  type,
  message,
  description,
  action,
  icon,
  duration,
  dismissing,
  defaultDuration,
}: ToastProps) {
  const ref = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const resolvedDuration = duration ?? defaultDuration ?? DEFAULT_DURATION

  // Auto-dismiss timer
  useEffect(() => {
    if (resolvedDuration === Infinity) return

    timerRef.current = setTimeout(() => {
      startDismiss()
    }, resolvedDuration)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedDuration, id])

  function startDismiss() {
    if (timerRef.current) clearTimeout(timerRef.current)
    updateToast(id, { dismissing: true })
  }

  // When dismissing state is set, remove after transition ends
  useEffect(() => {
    if (!dismissing) return
    const el = ref.current
    if (!el) return

    function onTransitionEnd(e: TransitionEvent) {
      // Wait for the opacity transition specifically to avoid premature removal
      if (e.propertyName === 'opacity') {
        removeToast(id)
      }
    }

    el.addEventListener('transitionend', onTransitionEnd)
    return () => el.removeEventListener('transitionend', onTransitionEnd)
  }, [dismissing, id])

  const isAlert = type === 'error'
  const iconContent = icon ?? (TYPE_ICONS[type] ? TYPE_ICONS[type] : null)

  return (
    <div
      ref={ref}
      className="toast-item"
      data-type={type}
      data-dismissing={dismissing ? '' : undefined}
      role={isAlert ? 'alert' : 'status'}
      aria-live={isAlert ? 'assertive' : 'polite'}
      aria-atomic="true"
    >
      <div className="toast-content">
        {iconContent && (
          <span className="toast-icon" aria-hidden="true">
            {iconContent}
          </span>
        )}
        <div className="toast-body">
          <p className="toast-message">{message}</p>
          {description && <p className="toast-description">{description}</p>}
        </div>
        <button
          className="toast-close"
          onClick={startDismiss}
          aria-label="Close notification"
        >
          ✕
        </button>
      </div>
      {action && (
        <div className="toast-action-wrapper">
          <button
            className="toast-action"
            onClick={() => {
              action.onClick()
              startDismiss()
            }}
          >
            {action.label}
          </button>
        </div>
      )}
    </div>
  )
}
