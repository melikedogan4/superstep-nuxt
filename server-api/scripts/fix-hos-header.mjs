import fs from 'node:fs'
import path from 'node:path'

function findFiles(dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name === 'node_modules' || e.name === '.nuxt') return []
    const full = path.join(dir, e.name)
    if (e.isDirectory()) return findFiles(full)
    return /\.(vue|ts|js)$/.test(e.name) ? [full] : []
  })
}

function extractArrayBlock(text, anchorIndex) {
  let depth = 0
  let start = -1
  for (let i = anchorIndex; i >= 0; i--) {
    const ch = text[i]
    if (ch === ']') depth++
    else if (ch === '[') {
      if (depth === 0) {
        start = i
        break
      }
      depth--
    }
  }
  if (start === -1) return null
  depth = 0
  let end = -1
  for (let i = start; i < text.length; i++) {
    const ch = text[i]
    if (ch === '[') depth++
    else if (ch === ']') {
      depth--
      if (depth === 0) {
        end = i + 1
        break
      }
    }
  }
  if (end === -1) return null
  return { start, end, content: text.slice(start, end) }
}

const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
let targetPath = headerPath
let src = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')

// 1) SOKAK menusu hangi dosyadaysa Turkce I/i sorunu olmadan bul
let sokakMatch = /label:\s*['"][^'"]*SOKAK[^'"]*['"]/i.exec(src)
if (!sokakMatch) {
  for (const f of findFiles(path.resolve('app'))) {
    const txt = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n')
    const m = /label:\s*['"][^'"]*SOKAK[^'"]*['"]/i.exec(txt)
    if (m) {
      targetPath = f
      src = txt
      sokakMatch = m
      console.log('SOKAK menusu bulundu:', path.relative(process.cwd(), f))
      break
    }
  }
}

if (!sokakMatch) {
  throw new Error('SOKAK menusu app/ icinde bulunamadi!')
}

// 2) SuperStep ana menu dizisini kopyala ve sadece Giyim ogesini cikar
const headerSrcFull = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')
const giyimSourceText = /label:\s*['"]G[iİIı]y[iİIı]m['"]/i.test(src) ? src : headerSrcFull
const giyimMatch = /label:\s*['"]G[iİIı]y[iİIı]m['"]/i.exec(giyimSourceText)
if (!giyimMatch) throw new Error('SuperStep Giyim ogesi bulunamadi')

const superstepBlock = extractArrayBlock(giyimSourceText, giyimMatch.index)
if (!superstepBlock) throw new Error('SuperStep menu dizisi ayristirilamadi')

const houseNavArray = superstepBlock.content.replace(
  /[ \t]*\{[^{}]*label:\s*['"]G[iİIı]y[iİIı]m['"][^{}]*\},?\n?/i,
  ''
)
if (houseNavArray === superstepBlock.content) {
  throw new Error('Giyim ogesi cikarilamadi')
}

// 3) House of SuperStep menu dizisini 6 butonla degistir
const houseBlock = extractArrayBlock(src, sokakMatch.index)
if (!houseBlock) throw new Error('House of SuperStep menu dizisi ayristirilamadi')

src = src.slice(0, houseBlock.start) + houseNavArray + src.slice(houseBlock.end)
fs.writeFileSync(targetPath, src, 'utf8')
console.log('OK: House of SuperStep butonlari degistirildi ->', path.relative(process.cwd(), targetPath))

// 4) Sol ust logo: HOUSE OF / SUPERSTEP -> House of / SuperStep (diger kanallara dokunma)
let hSrc = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')
const tplIdx = hSrc.indexOf('<template>')
if (tplIdx !== -1) {
  let tpl = hSrc.slice(tplIdx)
  tpl = tpl.replace(
    /(<[^>]*?>)\s*HOUSE OF\s*(<\/[^>]+>\s*<[^>]*?>)\s*SUPERSTEP\s*(<\/[^>]+>)/g,
    (m, g1, g2, g3) =>
      g1.replace(/\buppercase\b/g, '') + 'House of' + g2.replace(/\buppercase\b/g, '') + 'SuperStep' + g3
  )
  tpl = tpl.replace(
    /(<RouterLink[^>]*?to="\/house-of-superstep"[^>]*?>[\s\S]{0,400}?<\/RouterLink>)/g,
    (block) =>
      /HOUSE OF/i.test(block)
        ? block.replace(/\buppercase\b/g, '').replace(/HOUSE OF/g, 'House of').replace(/SUPERSTEP/g, 'SuperStep')
        : block
  )
  hSrc = hSrc.slice(0, tplIdx) + tpl
}
fs.writeFileSync(headerPath, hSrc, 'utf8')

console.log('\n--- DOGRULAMA ---')
hSrc.split('\n').forEach((l, i) => {
  if (/house|activeMega|openMega|SOKAK/i.test(l)) {
    console.log(`${i + 1}: ${l.trim()}`)
  }
})
