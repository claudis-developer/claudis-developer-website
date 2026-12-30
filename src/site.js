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
  const homeDescription = german
    ? "Indie-App-Studio von Christian Smierzchalski aus Duisburg. Entdecke durchdachte Mobile-Apps wie DILI (Did I Like It?) und Claudi's Recipes – gebaut mit sauberer Architektur."
    : "Independent mobile app studio by Christian Smierzchalski in Duisburg, Germany. Explore DILI, a private rating journal, and Claudi's Recipes, a recipe manager for web and mobile."
  const imprintDescription = german
    ? "Anbieterkennzeichnung und Kontaktinformationen von Claudi's Developer, dem unabhängigen Mobile-App-Studio von Christian Smierzchalski in Duisburg."
    : "Provider information and contact details for Claudi's Developer, the independent mobile app studio by Christian Smierzchalski in Duisburg, Germany."
  const privacyDescription = german
    ? "Datenschutzhinweise zur Website von Claudi's Developer: Hosting, Server-Logs, Kontaktaufnahme und Verweise auf die Datenschutzhinweise der Apps."
    : "Privacy information for the Claudi's Developer website, including hosting, server logs, email contact, and links to the apps' privacy policies."
  const pageTitle = page === 'impressum' ? (german ? 'Impressum' : 'Imprint') : (german ? 'Datenschutz' : 'Privacy')
  const title = page === 'home' ? homeTitle : `${pageTitle} | Claudi's Developer`
  const description = page === 'home' ? homeDescription : page === 'impressum' ? imprintDescription : privacyDescription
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

export function structuredData(language, page) {
  const german = language === 'de'
  const url = origin + pagePath(page, language)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${origin}/#person`,
        name: 'Christian Smierzchalski',
        jobTitle: 'Solutions Architect & Indie App Developer',
        url: `${origin}/`,
        worksFor: { '@id': `${origin}/#organization` },
        knowsAbout: ['Software Architecture', 'Mobile App Development', 'Flutter', 'React', 'TypeScript', 'Firebase', 'Cloud Functions'],
      },
      {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: "Claudi's Developer",
        url: `${origin}/`,
        logo: `${origin}/logo.png`,
        sameAs: ['https://www.instagram.com/claudisdeveloper/'],
        founder: { '@id': `${origin}/#person` },
        foundingLocation: { '@type': 'Place', name: german ? 'Duisburg, Deutschland' : 'Duisburg, Germany' },
        description: german
          ? "Unabhängiges Mobile-App-Studio von Christian Smierzchalski aus Duisburg mit den Apps DILI und Claudi's Recipes."
          : "Independent mobile app studio by Christian Smierzchalski in Duisburg, Germany, creating DILI and Claudi's Recipes.",
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: `${origin}/`,
        name: "Claudi's Developer",
        publisher: { '@id': `${origin}/#organization` },
        inLanguage: ['de', 'en'],
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: metadata(language, page).title,
        description: metadata(language, page).tags['meta[name="description"]'],
        inLanguage: language,
        isPartOf: { '@id': `${origin}/#website` },
        about: { '@id': `${origin}/#organization` },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${origin}/#dili`,
        name: 'DILI – Did I Like It?',
        operatingSystem: 'iOS, Android',
        applicationCategory: 'LifestyleApplication',
        url: 'https://dili.info/',
        image: `${origin}/apps/dili-screenshot.png`,
        author: { '@id': `${origin}/#organization` },
        description: german
          ? 'Privates Bewertungs- und Notizbuch für Restaurants, Weine, Bücher und persönliche Entdeckungen.'
          : 'A private rating and review journal for restaurants, wines, books, and personal discoveries.',
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${origin}/#claudis-recipes`,
        name: "Claudi's Recipes",
        operatingSystem: 'Web, iOS, Android',
        applicationCategory: 'FoodAndDrinkApplication',
        url: 'https://claudisrecipes.com/',
        image: `${origin}/apps/recipes-screenshot.png`,
        author: { '@id': `${origin}/#organization` },
        description: german
          ? 'Ablenkungsfreier Rezept-Manager mit Suche, Wochenplanung, Einkaufslisten und Cloud-Synchronisation.'
          : 'A distraction-free recipe manager with search, meal planning, shopping lists, and cloud sync.',
      },
    ],
  }
}
