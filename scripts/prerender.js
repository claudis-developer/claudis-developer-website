import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'
import { metadata, origin, pagePath, structuredData } from '../src/site.js'

const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function head(language, page) {
  const seo = metadata(language, page)
  const tags = Object.entries(seo.tags).map(([selector, value]) => {
    const [, tag, attribute, name] = selector.match(/^(\w+)\[([^=]+)="([^"]+)"\]$/)
    const valueAttribute = tag === 'link' ? 'href' : 'content'
    const extra = attribute === 'hreflang' ? ' rel="alternate"' : ''
    return `<${tag} ${attribute}="${name}"${extra} ${valueAttribute}="${escapeHtml(value)}" />`
  })
  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    ...tags,
    '<meta property="og:type" content="website" />',
    `<meta property="og:image" content="${origin}/social-card.png" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:image" content="${origin}/social-card.png" />`,
    ...(page === 'datenschutz' ? ['<meta name="robots" content="noindex,follow" />'] : []),
    `<script type="application/ld+json">${JSON.stringify(structuredData(language, page)).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n    ')
}

const template = await readFile('dist/index.html', 'utf8')
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  for (const language of ['de', 'en']) {
    for (const page of ['home', 'impressum', 'datenschutz']) {
      const path = pagePath(page, language)
      const directory = join('dist', path)
      const markup = renderToString(createElement(App, { initialLanguage: language, page }))
      const html = template
        .replace('<html lang="de">', `<html lang="${language}">`)
        .replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, `<!-- seo:start -->\n    ${head(language, page)}\n    <!-- seo:end -->`)
        .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
      await mkdir(directory, { recursive: true })
      await writeFile(join(directory, 'index.html'), html)
    }
  }
} finally {
  await server.close()
}
