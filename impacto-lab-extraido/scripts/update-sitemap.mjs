import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const currentDate = new Date().toISOString().split('T')[0]
const publicPath = path.join(process.cwd(), 'public/sitemap.xml')
const distPath = path.join(process.cwd(), 'dist/sitemap.xml')

function updateSitemap(filePath) {
  if (!fs.existsSync(filePath)) return
  let content = fs.readFileSync(filePath, 'utf-8')
  content = content.replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${currentDate}</lastmod>`)
  fs.writeFileSync(filePath, content)
  console.log(`Updated ${filePath} — lastmod: ${currentDate}`)
}

// Actualiza la fuente en public/ (para que Vite lo copie a dist/)
updateSitemap(publicPath)

// Si ya existe dist/, actualízalo directamente también
if (fs.existsSync(path.dirname(distPath))) {
  updateSitemap(distPath)
}
