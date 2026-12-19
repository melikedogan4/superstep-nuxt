import { ref, watch, type Ref } from 'vue'

export function useDebounce<T>(source: Ref<T>, delay = 300): Ref<T> {
  const debounced = ref(source.value) as Ref<T>

  watch(source, (value, _previousValue, onCleanup) => {
    const timer = setTimeout(() => {
      debounced.value = value
    }, Math.max(0, delay))

    onCleanup(() => clearTimeout(timer))
  })

  return debounced
}