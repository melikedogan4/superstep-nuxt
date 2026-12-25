import { describe, expect, it } from 'vitest'
import { useFormatters } from '../app/composables/useFormatters'

describe('useFormatters', () => {
  const { formatCurrency, formatDate, slugify } = useFormatters()

  it('TL para birimini Turkce bicimde formatlar', () => {
    const formatted = formatCurrency(3499.9)
    expect(formatted).toContain('3.499,90')
    expect(formatted).toMatch(/\u20BA|TRY/)
  })

  it('sifir tutari dogru formatlar', () => {
    expect(formatCurrency(0)).toContain('0,00')
  })

  it('gecerli tarihi dd.MM.yyyy biciminde doner', () => {
    expect(formatDate(new Date(2026, 11, 25))).toBe('25.12.2026')
  })

  it('gecersiz tarihte bos string doner', () => {
    expect(formatDate('gecersiz-tarih')).toBe('')
  })

  it('Turkce karakterleri temiz URL slugina cevirir', () => {
    expect(slugify('Ko\u015Fu Ayakkab\u0131s\u0131 & \u015E\u0131k \u00DCr\u00FCnler')).toBe('kosu-ayakkabisi-sik-urunler')
    expect(slugify('\u0130stanbul \u00D6zel \u00C7a\u011Fr\u0131 2026!')).toBe('istanbul-ozel-cagri-2026')
  })

  it('bas ve sondaki bosluk ile tireleri temizler', () => {
    expect(slugify('  ---Nike Air Force 1---  ')).toBe('nike-air-force-1')
  })
})
