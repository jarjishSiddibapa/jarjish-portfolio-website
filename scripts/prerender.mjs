// Writes the hero into dist/index.html so the introduction paints before the JavaScript bundle arrives.
// React replaces it on load (createRoot), so there is no hydration to keep in step.
import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
try {
  const { render } = await server.ssrLoadModule('/src/prerender.tsx')
  const file = new URL('../dist/index.html', import.meta.url)
  const html = await readFile(file, 'utf8')
  const marker = '<div id="root"></div>'
  if (!html.includes(marker)) throw new Error('prerender: empty #root not found in dist/index.html')
  await writeFile(file, html.replace(marker, () => `<div id="root">${render()}</div>`))
} finally {
  await server.close()
}
