import fs from 'node:fs'
import path from 'node:path'

const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
let src = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')

const navRe = /<nav[^>]*aria-label="Ana menü"[^>]*>[\s\S]*?<\/nav>/
if (!navRe.test(src)) {
  throw new Error('Ana menü blogu bulunamadi!')
}

let changed = false
src = src.replace(navRe, (navBlock) => {
  const updated = navBlock
    .replace(
      'text-[11px] font-bold uppercase tracking-wider',
      'text-[12px] font-normal tracking-[0.04em]'
    )
    .replace(
      '{{ link.label }}',
      "{{ link.label.toLocaleUpperCase('tr-TR') }}"
    )
  if (updated !== navBlock) changed = true
  return updated
})

if (!changed) {
  throw new Error('Degisiklik yapilamadi — sinif adi farkli olabilir.')
}

fs.writeFileSync(headerPath, src, 'utf8')
console.log('TAMAM: Ana menu yazilari inceltildi ve Turkce buyuk harf (İNDİRİM / GİYİM) duzeltildi.')
