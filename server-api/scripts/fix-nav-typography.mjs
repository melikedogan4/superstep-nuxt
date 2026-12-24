import fs from 'node:fs'
import path from 'node:path'

const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
const src = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')

const tplStart = src.indexOf('<template>')
if (tplStart === -1) throw new Error('<template> bulunamadi')

const scriptPart = src.slice(0, tplStart)
let tpl = src.slice(tplStart)

let matchedCount = 0

function fixNavText(block) {
  return block
    .replace(/\bfont-(?:medium|semibold|bold|extrabold)\b/g, 'font-normal')
    .replace(/\buppercase\s*/g, '')
    .replace(/\{\{\s*(\w+)\.label\s*\}\}/g, "{{ $1.label.toLocaleUpperCase('tr-TR') }}")
}

// 1) Ana kategori <nav> blogunu bul ve yalnizca yazi stili + Turkce buyuk harfi guncelle
tpl = tpl.replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/g, (navBlock) => {
  const isMainNav =
    /\{\{\s*\w+\.label\s*\}\}/.test(navBlock) &&
    !/activeMega|superstepBrandColumns|kidsBrandColumns|Mağazalar|HeartBeat/.test(navBlock)

  if (!isMainNav) return navBlock
  matchedCount++
  return fixNavText(navBlock)
})

// 2) Eger ana menu <nav> yerine baska etiketteyse sadece mega-menu acan RouterLink bloklarini guncelle
if (matchedCount === 0) {
  tpl = tpl.replace(/<RouterLink\b[^>]*>[\s\S]*?<\/RouterLink>/g, (linkBlock) => {
    if (/openMega|mouseenter/i.test(linkBlock) && /\{\{\s*\w+\.label\s*\}\}/.test(linkBlock)) {
      matchedCount++
      return fixNavText(linkBlock)
    }
    return linkBlock
  })
}

if (matchedCount === 0) {
  throw new Error('Ust menu baglantilari bulunamadi — hicbir degisiklik yapilmadi.')
}

fs.writeFileSync(headerPath, scriptPart + tpl, 'utf8')
console.log(`TAMAM: ${matchedCount} ust menu blogu guncellendi (ince yazi + Turkce İNDİRİM / GİYİM).`)
