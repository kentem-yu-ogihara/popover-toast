import type { ToastItem } from './types'

let toasts: ToastItem[] = []
const listeners = new Set<() => void>()

function notify() {
  listeners.forEach((l) => l())
}

export function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getSnapshot(): ToastItem[] {
  return toasts
}

export function addToast(toast: ToastItem): void {
  // If same id already exists, replace it
  const idx = toasts.findIndex((t) => t.id === toast.id)
  if (idx !== -1) {
    toasts = toasts.map((t) => (t.id === toast.id ? toast : t))
  } else {
    toasts = [...toasts, toast]
  }
  notify()
}

export function updateToast(id: string, updates: Partial<ToastItem>): void {
  toasts = toasts.map((t) => (t.id === id ? { ...t, ...updates } : t))
  notify()
}

export function removeToast(id: string): void {
  toasts = toasts.filter((t) => t.id !== id)
  notify()
}

export function removeAllToasts(): void {
  toasts = []
  notify()
}
