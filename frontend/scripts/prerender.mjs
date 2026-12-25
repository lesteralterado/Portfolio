// Puts the finished page text into dist/index.html, so search engines, AI agents
// and slow phones can read it before any JavaScript runs.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const { render } = await import(new URL('../.ssr/entry-server.js', import.meta.url))
const file = new URL('../dist/index.html', import.meta.url)
const html = readFileSync(file, 'utf8')
if (!html.includes('<!--app-->')) throw new Error('index.html is missing <!--app-->')
writeFileSync(file, html.replace('<!--app-->', () => render()))
rmSync(new URL('../.ssr', import.meta.url), { recursive: true })
console.log('Prerendered dist/index.html')
