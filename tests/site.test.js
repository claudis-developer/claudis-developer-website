import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { metadata, pagePath, routeFromPath } from '../src/site.js'

test('language and legal routes resolve consistently', () => {
  for (const language of ['de', 'en']) {
    for (const page of ['home', 'impressum', 'datenschutz']) {
      const path = pagePath(page, language)
      assert.deepEqual(routeFromPath(path), { language, page })
      assert.equal(metadata(language, page).tags['link[rel="canonical"]'], `https://claudisdeveloper.com${path}`)
    }
  }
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
      assert.match(link, /\btarget="_blank"/)
      assert.match(link, /\brel="noopener noreferrer"/)
    }
    assert.match(html, new RegExp(`<html lang="${language}">`))
    assert.match(html, new RegExp(`<h1[^>]*>${headline.replaceAll('.', '\\.')}</h1>`))
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1)
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
    assert.equal(data['@context'], 'https://schema.org')
    assert.equal(data['@graph'].filter(item => item['@type'] === 'SoftwareApplication').length, 2)
    if (file === 'dist/index.html' || file === 'dist/en/index.html') {
      assert.match(html, /<img[^>]*src="\/logo\.png"/)
    }
    if (file.includes('datenschutz')) assert.match(html, /name="robots" content="noindex,follow"/)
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
