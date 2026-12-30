import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { metadata, pagePath, routeFromPath, structuredData } from '../src/site.js'

test('language and legal routes resolve consistently', () => {
  for (const language of ['de', 'en']) {
    for (const page of ['home', 'impressum', 'datenschutz']) {
      const path = pagePath(page, language)
      assert.deepEqual(routeFromPath(path), { language, page })
      assert.equal(metadata(language, page).tags['link[rel="canonical"]'], `https://claudisdeveloper.com${path}`)
    }
  }
})

test('SEO metadata and structured data are localized and page-specific', () => {
  for (const language of ['de', 'en']) {
    for (const page of ['home', 'impressum', 'datenschutz']) {
      const seo = metadata(language, page)
      const data = structuredData(language, page)
      const webPage = data['@graph'].find(item => item['@type'] === 'WebPage')
      assert.equal(webPage.url, `https://claudisdeveloper.com${pagePath(page, language)}`)
      assert.equal(webPage.inLanguage, language)
      assert.equal(webPage.description, seo.tags['meta[name="description"]'])
      assert.ok(seo.tags['meta[name="description"]'].length > 50)
    }
  }
  assert.notEqual(metadata('de', 'home').tags['meta[name="description"]'], metadata('de', 'impressum').tags['meta[name="description"]'])
  assert.doesNotMatch(JSON.stringify(structuredData('en', 'home')), /Amazon Web Services/)
})

test('production pages contain localized content and valid structured data', async () => {
  for (const [file, language, headline] of [
    ['dist/index.html', 'de', 'Durchdachte Apps. Handgemachte Architektur.'],
    ['dist/en/index.html', 'en', 'Thoughtful apps. Handcrafted architecture.'],
    ['dist/impressum/index.html', 'de', 'Impressum'],
    ['dist/en/impressum/index.html', 'en', 'Imprint'],
    ['dist/datenschutz/index.html', 'de', 'Datenschutz'],
    ['dist/en/datenschutz/index.html', 'en', 'Privacy'],
  ]) {
    const html = await readFile(file, 'utf8')
    for (const link of html.match(/<a\b[^>]*>/g) || []) {
      const fragment = link.match(/\bhref="#([^"]+)"/)
      if (fragment) {
        assert.doesNotMatch(link, /\btarget=/)
        assert.match(html, new RegExp(`\\bid="${fragment[1]}"`))
      } else {
        assert.match(link, /\btarget="_blank"/)
        assert.match(link, /\brel="noopener noreferrer"/)
      }
    }
    if (file === 'dist/index.html' || file === 'dist/en/index.html') {
      for (const fragment of ['top', 'apps', 'about']) assert.match(html, new RegExp(`\\bhref="#${fragment}"`))
    }
    assert.match(html, new RegExp(`<html lang="${language}">`))
    assert.match(html, new RegExp(`<h1[^>]*>${headline.replaceAll('.', '\\.')}</h1>`))
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1)
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
    assert.equal(data['@context'], 'https://schema.org')
    assert.equal(data['@graph'].filter(item => item['@type'] === 'SoftwareApplication').length, 2)
    const webPage = data['@graph'].find(item => item['@type'] === 'WebPage')
    assert.equal(webPage.url, `https://claudisdeveloper.com${file.replace(/^dist/, '').replace(/index\.html$/, '')}`)
    assert.equal(webPage.inLanguage, language)
    assert.match(html, /<link rel="icon" type="image\/png" sizes="256x256" href="\/favicon\.png\?v=2"/)
    assert.match(html, /<link rel="icon" type="image\/x-icon" href="\/favicon\.ico\?v=2"/)
    assert.match(html, /<img class="brand-logo" src="\/logo\.png"/)
    assert.match(html, /<img class="brand-logo footer-logo" src="\/logo\.png"/)
    if (file === 'dist/index.html' || file === 'dist/en/index.html') {
      assert.match(html, /<img[^>]*src="\/logo\.png"/)
      assert.match(html, /<h2>Published Apps|<h2>Veröffentlichte Apps/)
    }
    if (file.includes('datenschutz')) assert.match(html, /name="robots" content="noindex,follow"/)
  }
})

test('sitemap and AI crawler guidance only expose indexable localized pages', async () => {
  const sitemap = await readFile('dist/sitemap.xml', 'utf8')
  assert.doesNotMatch(sitemap, /datenschutz/i)
  assert.equal((sitemap.match(/<loc>/g) || []).length, 4)
  assert.match(sitemap, /hreflang="de"/)
  assert.match(sitemap, /hreflang="en"/)
  const robots = await readFile('dist/robots.txt', 'utf8')
  for (const crawler of ['OAI-SearchBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot']) {
    assert.match(robots, new RegExp(`User-agent: ${crawler}[\\s\\S]*?Allow: \\/`))
  }
  const llms = await readFile('dist/llms.txt', 'utf8')
  assert.match(llms, /DILI – Did I Like It\?/)
  assert.match(llms, /Claudi's Recipes/)
  assert.match(llms, /https:\/\/claudisdeveloper\.com\/en\//)
})

test('production logo and favicon assets are available', async () => {
  for (const asset of ['logo.png', 'favicon.png', 'favicon.ico', 'social-card.png']) {
    assert.ok((await readFile(`dist/${asset}`)).length > 0)
  }
  assert.match(await readFile('dist/social-card.svg', 'utf8'), /<image href="logo\.png"/)
})

test('imprint pages use the structured legal layout', async () => {
  for (const [file, heading] of [
    ['dist/impressum/index.html', 'Impressum'],
    ['dist/en/impressum/index.html', 'Imprint'],
  ]) {
    const html = await readFile(file, 'utf8')
    assert.match(html, /<section class="page-width legal-page">/)
    assert.match(html, /<div class="legal-layout">/)
    assert.match(html, /<aside class="legal-aside">/)
    assert.match(html, new RegExp(`<h1[^>]*>${heading}</h1>`))
    assert.match(html, /Graudenzer Ring 25a/)
  }
})

test('privacy pages use the privacy layout and contain the policy sections', async () => {
  for (const [file, heading] of [
    ['dist/datenschutz/index.html', 'Datenschutz'],
    ['dist/en/datenschutz/index.html', 'Privacy'],
  ]) {
    const html = await readFile(file, 'utf8')
    assert.match(html, /<section class="page-width legal-page privacy-page">/)
    assert.match(html, /<div class="privacy-layout">/)
    assert.match(html, /<aside class="privacy-toc">/)
    assert.match(html, /KEINE TRACKING-COOKIES|NO TRACKING COOKIES/)
    assert.match(html, new RegExp(`<h1[^>]*>${heading}</h1>`))
    for (const id of ['p1', 'p2', 'p3', 'p4', 'p5', 'p6']) assert.match(html, new RegExp(`id="${id}"`))
    assert.match(html, /Firebase Hosting/)
    assert.match(html, /Google Fonts/)
    assert.match(html, /https:\/\/firebase\.google\.com\/support\/privacy/)
    assert.match(html, /https:\/\/policies\.google\.com\/privacy/)
    assert.doesNotMatch(html, /DSGVO-KONFORM|GDPR COMPLIANT/)
  }
})

test('home and legal content include reveal markers', async () => {
  for (const file of [
    'dist/index.html',
    'dist/en/index.html',
    'dist/impressum/index.html',
    'dist/en/impressum/index.html',
    'dist/datenschutz/index.html',
    'dist/en/datenschutz/index.html',
  ]) {
    const html = await readFile(file, 'utf8')
    assert.match(html, /class="[^"]*\breveal\b[^"]*"/)
  }
})

test('maker section describes the real studio origin and family in both languages', async () => {
  for (const [file, heading, phrases] of [
    ['dist/index.html', 'Hinter dem Code', ['meine Frau Claudia', 'Taro', 'klassische Schönheit und modernen Komfort', 'Zeit mit meiner Familie']],
    ['dist/en/index.html', 'Behind the Code', ['for my wife, Claudia', 'Taro', 'classical beauty and modern convenience', 'Time with my family']],
  ]) {
    const html = await readFile(file, 'utf8')
    const section = html.match(/<section\b[^>]*id="about"[^>]*>[\s\S]*?<\/section>/)
    assert.ok(section, `Missing maker section in ${file}`)
    assert.match(section[0], new RegExp(`<h2>${heading}</h2>`))
    assert.match(section[0], /<svg class="maker-paper-edge"[^>]*aria-hidden="true"/)
    assert.match(section[0], /<svg class="maker-paper-edge maker-paper-edge-bottom"[^>]*aria-hidden="true"/)
    for (const phrase of phrases) assert.ok(section[0].includes(phrase), `Missing "${phrase}" in ${file}`)
    assert.doesNotMatch(section[0], /black shepherd dog|schwarzen Schäferhündin Claudi|Woodcarving|Holzschnitzerei/)
  }
})

test('architecture section describes verified app features in both languages', async () => {
  for (const [file, phrases] of [
    ['dist/index.html', ['gewichteten Kriterien', 'Barcode-Scan', 'Wochenplanung', 'Einkaufslisten', 'Cloud-Synchronisation']],
    ['dist/en/index.html', ['weighted criteria', 'barcode scanning', 'meal planning', 'shopping lists', 'cloud sync']],
  ]) {
    const html = await readFile(file, 'utf8')
    const section = html.match(/<article class="bento-card architecture reveal">[\s\S]*?<\/article>/)
    assert.ok(section, `Missing architecture section in ${file}`)
    for (const phrase of phrases) assert.ok(section[0].includes(phrase), `Missing "${phrase}" in ${file}`)
    assert.doesNotMatch(section[0], /offline.first/i)
  }
})

test('app cards show the official logos and screenshots without technology badges', async () => {
  for (const [file, descriptions] of [
    ['dist/index.html', ['DILI-App mit der Übersicht der Sammlungen', "Claudi&#x27;s Recipes App mit der Rezeptübersicht"]],
    ['dist/en/index.html', ['DILI app showing the collections overview', "Claudi&#x27;s Recipes app showing the recipe list"]],
  ]) {
    const html = await readFile(file, 'utf8')
    const section = html.match(/<section\b[^>]*id="apps"[^>]*>[\s\S]*?<\/section>/)
    assert.ok(section, `Missing app section in ${file}`)
    for (const [index, app] of ['dili', 'recipes'].entries()) {
      assert.match(section[0], new RegExp(`<img[^>]*src="/apps/${app}-logo\\.svg"`))
      assert.match(section[0], new RegExp(`<img[^>]*src="/apps/${app}-screenshot\\.png"[^>]*alt="${descriptions[index]}"`))
      assert.ok((await readFile(`dist/apps/${app}-logo.svg`)).length > 0)
      assert.ok((await readFile(`dist/apps/${app}-screenshot.png`)).length > 0)
    }
    assert.doesNotMatch(section[0], /FLUTTER|FIREBASE|CAPACITOR|REACT/i)
  }
})

test('app card links point to their website or respective store', async () => {
  for (const file of ['dist/index.html', 'dist/en/index.html']) {
    const html = await readFile(file, 'utf8')
    const cards = [...html.matchAll(/<article class="app-card reveal">[\s\S]*?<\/article>/g)]
    assert.equal(cards.length, 2)
    for (const [index, [website, store, play]] of [
      ['https://dili.info/', 'https://apps.apple.com/us/app/dili-did-i-like-it/id6836018867', 'https://play.google.com/store/apps/details?id=com.dili.app'],
      ['https://claudisrecipes.com/', 'https://apps.apple.com/app/id6752824595', 'https://play.google.com/store/apps/details?id=com.claudisrecipes.app'],
    ].entries()) {
      const links = [...cards[index][0].matchAll(/<a\b([^>]*)>/g)].map(match => match[1])
      assert.equal(links.length, index === 0 ? 3 : 4)
      assert.match(links[0], new RegExp(`class="app-domain" href="${website}"`))
      const targets = links.slice(1).map(link => link.match(/href="([^"]+)"/)[1])
      assert.deepEqual(targets, index === 0 ? [store, play] : [website, store, play])
    }
  }
})
