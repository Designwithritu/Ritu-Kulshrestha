// Converts everything in assets-src/<group>/ into responsive WebP files in
// public/img/<group>/ and writes src/data/images.json (sizes + srcset).
// Run with: npm run images
import sharp from 'sharp'
import fs from 'node:fs/promises'
import path from 'node:path'

const SRC = 'assets-src'
const OUT = 'public/img'
const MANIFEST = 'src/data/images.json'
const WIDTHS = [480, 960, 1600, 2400]
const MAX_HEIGHT = 7000 // very tall slides are capped so they stay light

const manifest = {}
for (const group of await fs.readdir(SRC)) {
  const dir = path.join(SRC, group)
  if (!(await fs.stat(dir)).isDirectory()) continue
  await fs.mkdir(path.join(OUT, group), { recursive: true })

  for (const file of await fs.readdir(dir)) {
    if (!/\.(png|jpe?g|webp)$/i.test(file)) continue
    const name = file.replace(/\.[^.]+$/, '')
    const input = path.join(dir, file)
    const meta = await sharp(input).metadata()
    const maxW = Math.min(meta.width, Math.round((MAX_HEIGHT / meta.height) * meta.width))
    const widths = [...new Set(WIDTHS.filter((w) => w < maxW).concat(Math.min(maxW, 2400)))]

    const srcset = []
    for (const w of widths) {
      const rel = `${group}/${name}-${w}.webp`
      await sharp(input).resize({ width: w }).webp({ quality: 78, effort: 5 }).toFile(path.join(OUT, rel))
      srcset.push([`/img/${rel}`, w])
    }
    manifest[`${group}/${name}`] = {
      width: meta.width,
      height: meta.height,
      src: srcset[Math.min(1, srcset.length - 1)][0],
      srcset: srcset.map(([u, w]) => `${u} ${w}w`).join(', '),
    }
    console.log(`${group}/${name}  →  ${widths.join(', ')}`)
  }
}
await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2))
console.log(`\n${Object.keys(manifest).length} images → ${MANIFEST}`)
