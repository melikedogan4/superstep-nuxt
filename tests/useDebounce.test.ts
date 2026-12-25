import { describe, expect, it, vi } from 'vitest'
import { nextTick, ref } from 'vue'
import { useDebounce } from '../app/composables/useDebounce'

describe('useDebounce', () => {
  it('baslangic degerini hemen dondurur', () => {
    const source = ref('nike')
    const debounced = useDebounce(source, 300)
    expect(debounced.value).toBe('nike')
  })

  it('belirtilen gecikme sonunda yeni degeri yansitir', async () => {
    vi.useFakeTimers()
    try {
      const source = ref('nike')
      const debounced = useDebounce(source, 300)

      source.value = 'adidas'
      await nextTick()
      expect(debounced.value).toBe('nike')

      vi.advanceTimersByTime(299)
      expect(debounced.value).toBe('nike')

      vi.advanceTimersByTime(1)
      expect(debounced.value).toBe('adidas')
    } finally {
      vi.useRealTimers()
    }
  })

  it('ardisik degisikliklerde yalnizca son degeri uygular', async () => {
    vi.useFakeTimers()
    try {
      const source = ref('')
      const debounced = useDebounce(source, 250)

      source.value = 'p'
      await nextTick()
      vi.advanceTimersByTime(100)

      source.value = 'pu'
      await nextTick()
      vi.advanceTimersByTime(100)

      source.value = 'puma'
      await nextTick()
      vi.advanceTimersByTime(249)
      expect(debounced.value).toBe('')

      vi.advanceTimersByTime(1)
      expect(debounced.value).toBe('puma')
    } finally {
      vi.useRealTimers()
    }
  })
})
