import { addToast, updateToast, removeToast, removeAllToasts } from './store'
import type { ToastItem, ToastOptions, ToastType, PromiseToastData } from './types'

let counter = 0
function genId(): string {
  return `toast-${++counter}-${Date.now()}`
}

function createToast(
  message: string,
  type: ToastType,
  options: ToastOptions = {},
): string {
  const id = options.id ?? genId()
  const item: ToastItem = {
    id,
    type,
    message,
    description: options.description,
    action: options.action,
    icon: options.icon,
    duration: options.duration,
    dismissing: false,
  }
  addToast(item)
  return id
}

function toast(message: string, options?: ToastOptions): string {
  return createToast(message, 'default', options)
}

toast.success = (message: string, options?: ToastOptions): string =>
  createToast(message, 'success', options)

toast.error = (message: string, options?: ToastOptions): string =>
  createToast(message, 'error', options)

toast.warning = (message: string, options?: ToastOptions): string =>
  createToast(message, 'warning', options)

toast.info = (message: string, options?: ToastOptions): string =>
  createToast(message, 'info', options)

toast.promise = <T>(
  promise: Promise<T>,
  data: PromiseToastData<T>,
  options?: Omit<ToastOptions, 'duration'>,
): Promise<T> => {
  const id = createToast(data.loading, 'default', { ...options, duration: Infinity })

  promise.then((result) => {
    const message =
      typeof data.success === 'function' ? data.success(result) : data.success
    updateToast(id, { message, type: 'success', duration: undefined })
    return result
  }).catch((error) => {
    const message =
      typeof data.error === 'function' ? data.error(error) : data.error
    updateToast(id, { message, type: 'error', duration: undefined })
  })

  return promise
}

toast.dismiss = (id?: string): void => {
  if (id) {
    removeToast(id)
  } else {
    removeAllToasts()
  }
}

export { toast }
