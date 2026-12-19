import { useUiStore, type ToastType } from '../stores/uiStore'

export function useToast() {
  const uiStore = useUiStore()

  return {
    success: (message: string) => uiStore.showToast(message, 'success'),
    error: (message: string) => uiStore.showToast(message, 'error'),
    info: (message: string) => uiStore.showToast(message, 'info'),
    warning: (message: string) => uiStore.showToast(message, 'warning'),
    dismiss: (id: string) => uiStore.dismissToast(id),
    show: (message: string, type?: ToastType) => uiStore.showToast(message, type),
  }
}