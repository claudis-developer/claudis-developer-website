export const origin = 'https://claudisdeveloper.com'

export function pagePath(page, language) {
  const prefix = language === 'en' ? '/en/' : '/'
  return page === 'home' ? prefix : `${prefix}${page}/`
}

export function routeFromPath(pathname) {
  const parts = pathname.split('/').filter(Boolean)
  const language = parts[0] === 'en' ? 'en' : 'de'
  const page = parts[language === 'en' ? 1 : 0]
  return { language, page: page === 'impressum' || page === 'datenschutz' ? page : 'home' }
}

export function metadata(language, page) {
  const german = language === 'de'
  const homeTitle = german
    ? "Claudi's Developer – Indie App Studio & Software-Architektur | Christian Smierzchalski"
    : "Claudi's Developer – Indie App Studio & Software Architecture | Christian Smierzchalski"
  const description = german
    ? "Indie-App-Studio von Christian Smierzchalski aus Duisburg. Entdecke durchdachte Mobile-Apps wie DILI (Did I Like It?) und Claudi's Recipes – gebaut mit sauberer Architektur."
    : "Independent app studio by Christian Smierzchalski based in Duisburg, Germany. Discover thoughtful mobile apps like DILI (Did I Like It?) and Claudi's Recipes."
  const pageTitle = page === 'impressum' ? (german ? 'Impressum' : 'Imprint') : (german ? 'Datenschutz' : 'Privacy')
  const title = page === 'home' ? homeTitle : `${pageTitle} | Claudi's Developer`
  const url = origin + pagePath(page, language)
  return {
    title,
    tags: {
      'meta[name="description"]': description,
      'meta[property="og:title"]': title,
      'meta[property="og:description"]': description,
      'meta[property="og:url"]': url,
      'meta[property="og:locale"]': german ? 'de_DE' : 'en_US',
      'meta[name="twitter:title"]': title,
      'meta[name="twitter:description"]': description,
      'link[rel="canonical"]': url,
      'link[hreflang="de"]': origin + pagePath(page, 'de'),
      'link[hreflang="en"]': origin + pagePath(page, 'en'),
      'link[hreflang="x-default"]': origin + pagePath(page, 'de'),
    },
  }
}

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Person', '@id': `${origin}/#person`, name: 'Christian Smierzchalski', jobTitle: 'Solutions Architect & Indie App Developer', url: `${origin}/`, worksFor: { '@id': `${origin}/#organization` }, knowsAbout: ['Software Architecture', 'Mobile App Development', 'Flutter', 'React', 'TypeScript', 'Firebase', 'Amazon Web Services'] },
    { '@type': 'Organization', '@id': `${origin}/#organization`, name: "Claudi's Developer", url: `${origin}/`, founder: { '@id': `${origin}/#person` }, foundingLocation: { '@type': 'Place', name: 'Duisburg, Germany' }, description: "Independent mobile app studio founded by Christian Smierzchalski, creating thoughtful consumer apps including DILI (Did I Like It?) and Claudi's Recipes." },
    { '@type': 'WebSite', '@id': `${origin}/#website`, url: `${origin}/`, name: "Claudi's Developer", publisher: { '@id': `${origin}/#organization` }, inLanguage: ['de', 'en'] },
    { '@type': 'SoftwareApplication', name: 'DILI – Did I Like It?', operatingSystem: 'iOS, Android', applicationCategory: 'LifestyleApplication', url: 'https://dili.info/', author: { '@id': `${origin}/#organization` }, description: 'Personal rating and review journal app for restaurants, wines, movies, books, and custom categories.' },
    { '@type': 'SoftwareApplication', name: "Claudi's Recipes", operatingSystem: 'Web, iOS, Android', applicationCategory: 'FoodAndDrinkApplication', url: 'https://claudisrecipes.com/', author: { '@id': `${origin}/#organization` }, description: 'Distraction-free recipe manager and cooking companion app for web and mobile.' },
  ],
}
