import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const { render } = await import('../.ssr/entry-server.js')
const html = readFileSync('dist/index.html', 'utf8')
const empty = '<div id="root"></div>'
if (!html.includes(empty)) throw new Error('prerender: root element not found in dist/index.html')
writeFileSync('dist/index.html', html.replace(empty, () => `<div id="root">${render()}</div>`))
rmSync('.ssr', { recursive: true })
