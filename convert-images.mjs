import sharp from 'sharp'
import { readdirSync } from 'node:fs'
import { join, parse } from 'node:path'

// folder yang dikonversi (logo sengaja tidak dimasukkan)
const folders = [
  'src/assets/foto',
  'src/assets/fotomenu',
  'src/assets/galery',
]

for (const folder of folders) {
  for (const file of readdirSync(folder)) {
    const { name, ext } = parse(file)
    if (!['.png', '.jpg', '.jpeg'].includes(ext.toLowerCase())) continue

    await sharp(join(folder, file))
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(join(folder, `${name}.webp`))

    console.log('OK:', join(folder, file), '→', `${name}.webp`)
  }
}