import type { ReactNode } from 'react'

export type ToastType = 'default' | 'success' | 'error' | 'warning' | 'info'

export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'

export interface ToastAction {
  label: string
  onClick: () => void
}

export interface ToastItem {
  id: string
  type: ToastType
  message: string
  description?: ReactNode
  action?: ToastAction
  icon?: ReactNode
  duration?: number
  /** Set internally when dismiss animation starts */
  dismissing?: boolean
}

export interface ToastOptions {
  id?: string
  description?: ReactNode
  action?: ToastAction
  icon?: ReactNode
  duration?: number
}

export interface PromiseToastData<T> {
  loading: string
  success: string | ((data: T) => string)
  error: string | ((error: unknown) => string)
}

export interface ToasterProps {
  position?: ToastPosition
  duration?: number
  gap?: number
  offset?: number | string
  maxToasts?: number
}
