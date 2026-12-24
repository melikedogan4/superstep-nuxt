import fs from 'node:fs'
import path from 'node:path'

// 1) AppHeader.vue -> Yalnizca menu yazi kalinligi + ust satir/banner arasi mesafe
const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
let hSrc = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')

// Ust gri marka cubugu alt boslugunu hafif daralt
hSrc = hSrc.replace(
  'px-4 pb-1 pt-2.5 text-[11px]',
  'px-4 pb-0.5 pt-2 text-[11px]'
)

// Logo + ana menu satirini gercek sitedeki gibi banner'a yaklastir
if (!/min-h-\[\d+px\] max-w-\[1440px\] items-center gap-2/.test(hSrc)) {
  throw new Error('Header ana satiri bulunamadi — hicbir degisiklik yapilmadi.')
}
hSrc = hSrc.replace(
  /min-h-\[\d+px\](\s+pb-[^\s]+)?(\s+pt-[^\s]+)? max-w-\[1440px\] items-center gap-2/,
  'min-h-[44px] pb-0.5 pt-0.5 max-w-[1440px] items-center gap-2'
)

// Ana menu <nav> icindeki yazi kalinligi (font-medium), boyutu, araligi ve kirmizi tonu
const navRe = /<nav[^>]*aria-label="Ana menü"[^>]*>[\s\S]*?<\/nav>/
if (!navRe.test(hSrc)) {
  throw new Error('Ana menü blogu bulunamadi — hicbir degisiklik yapilmadi.')
}
hSrc = hSrc.replace(navRe, (navBlock) => {
  let out = navBlock
  out = out.replace('gap-5', 'gap-6')
  out = out.replace(
    /py-\d+(?:\.\d+)? text-\[12(?:\.\d+)?px\] font-normal tracking-\[0\.0\d+em\] transition-colors hover:text-rose-600/,
    'py-1.5 text-[12.5px] font-medium tracking-[0.05em] transition-colors hover:text-[#d71920]'
  )
  out = out.replace(
    "link.sale ? 'text-rose-600' : 'text-neutral-900'",
    "link.sale ? 'text-[#d71920]' : 'text-[#111111]'"
  )
  return out
})

fs.writeFileSync(headerPath, hSrc, 'utf8')
console.log('OK: AppHeader.vue yazi kalinligi (font-medium) ve logo/menu satir mesafesi guncellendi.')

// 2) Kayan banner (hero) ustundeki fazla boslugu yalnizca ilgili ana sayfalarda daralt
const heroFiles = [
  'app/pages/index.vue',
  'app/pages/house-of-superstep.vue',
  'app/pages/heartbeat.vue',
  'app/components/organisms/HeroSlider.vue',
]

function tightenFirstTopSpacing(filePath) {
  const full = path.resolve(filePath)
  if (!fs.existsSync(full)) return
  const raw = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n')
  const tplIdx = raw.indexOf('<template>')
  if (tplIdx === -1) return

  const head = raw.slice(0, tplIdx)
  const tpl = raw.slice(tplIdx)
  const lines = tpl.split('\n')

  let changed = false
  for (let i = 0; i < Math.min(lines.length, 14); i++) {
    const line = lines[i]
    if (!/class="[^"]*"/.test(line)) continue
    const updated = line.replace(/class="([^"]*)"/, (m, cls) => {
      let next = cls
      // pt-3..pt-10 -> pt-1
      next = next.replace(/\b(sm:|md:|lg:)?pt-(?:[3-9]|1[0-2]|\[[^\]]+\])\b/g, '$1pt-1')
      // mt-3..mt-10 -> mt-1
      next = next.replace(/\b(sm:|md:|lg:)?mt-(?:[3-9]|1[0-2]|\[[^\]]+\])\b/g, '$1mt-1')
      // py-3..py-10 -> pb-X pt-1 (alt bosluga dokunmadan yalnizca ust boslugu daralt)
      next = next.replace(/\b(sm:|md:|lg:)?py-([3-9]|1[0-2])\b/g, '$1pb-$2 $1pt-1')
      return `class="${next}"`
    })
    if (updated !== line) {
      lines[i] = updated
      changed = true
      console.log(`OK (${filePath} satir ${i + 1}): ust banner boslugu daraltildi -> ${updated.trim()}`)
      break
    }
  }

  if (changed) {
    fs.writeFileSync(full, head + lines.join('\n'), 'utf8')
  }
}

for (const f of heroFiles) tightenFirstTopSpacing(f)
