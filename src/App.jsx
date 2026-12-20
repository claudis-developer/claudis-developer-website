import { useEffect } from 'react'
import { metadata, pagePath } from './site.js'

const portrait = null

const copy = {
  en: {
    navLabel: 'Primary navigation', about: 'About', language: 'Language',
    location: 'DUISBURG, DE · INDIE SOFTWARE STUDIO', tagline: 'Independent apps by Christian.',
    headline: 'Thoughtful apps. Handcrafted architecture.',
    intro: "Hi, I'm Christian. By day I design complex software architectures; by night I build independent mobile apps under Claudi's Developer that simplify everyday life.",
    explore: 'Explore Apps', quickLabel: 'GET THE APPS // DIRECT LINKS', quickExplore: 'Explore app previews & studio',
    diliShort: 'Personal rating journal', recipesShort: 'Minimalist recipe manager',
    unavailable: 'Links coming soon', webApp: 'Web App',
    appsIndex: '01 // PUBLISHED SOFTWARE', appsTitle: 'Published Apps',
    appsSubtitle: 'Independent apps made for everyday life.',
    diliDesc: 'Your personal rating and review journal for everything you encounter—from restaurants and wines to movies, books, or custom categories. Fast notes, clear ratings, and full ownership of your data.',
    recipesDesc: 'Collect, organize, and cook your favorite recipes without endless life stories, pop-ups, or cluttered ads. Built for real-world use in the kitchen.',
    bentoIndex: '02 // THE MAKER', bentoTitle: 'Behind the Code',
    bentoSubtitle: 'The person, ideas, and craft behind the apps.',
    archTitle: 'Enterprise Architecture meets Indie Spirit',
    archBody: "By day, I work as a Solutions Architect and technical project lead on complex cloud and software systems. That exact mindset goes into every Claudi's Developer app: no fragile prototypes, just clean architecture, privacy, and reliable performance from day one.",
    originTitle: 'Why "Claudi’s" & the 栗 Seal?',
    originBody: 'Named after my wife Claudi, who sparked the idea for our very first recipe app. The red Hanko seal features the kanji 栗 (Kuri – chestnut): a nod to my name (Chris) and a symbol for a tough, protective shell around a valuable core.',
    stackTitle: 'Tech Toolbox', offlineTitle: 'When the Laptop Closes',
    dog: 'Outdoors & Dog', dogDetail: 'Long trail walks and training sessions with our shepherd mix in southern Duisburg.', endurance: 'Endurance', enduranceDetail: 'Road cycling, gravel riding, and running—preferably over long distances.', wood: 'Craft', woodDetail: 'Woodcarving, cooking, and canoe trips—building tangible things by hand.',
    footer: "Claudi's Developer · Christian Smierzchalski",
    imprint: 'Imprint', privacy: 'Privacy', privacyPlaceholder: 'Privacy information for this website still needs to be added before publication.', back: 'Back to home', portraitAlt: 'Studio portrait of Christian', logoAlt: "Claudi's Developer logo with the 栗 seal",
    diliScreenshot: 'DILI app showing the collections overview',
    recipesScreenshot: "Claudi's Recipes app showing the recipe list",
  },
  de: {
    navLabel: 'Hauptnavigation', about: 'Über mich', language: 'Sprache',
    location: 'DUISBURG, DE · INDIE SOFTWARE STUDIO', tagline: 'Unabhängige Apps von Christian.',
    headline: 'Durchdachte Apps. Handgemachte Architektur.',
    intro: "Hi, ich bin Christian. Tagsüber entwerfe ich komplexe Software-Architekturen, abends baue ich unter Claudi's Developer eigene Mobile-Apps, die den Alltag einfacher machen.",
    explore: 'Apps entdecken', quickLabel: 'APPS LADEN // DIREKTLINKS', quickExplore: 'App-Vorschau & Studio entdecken',
    diliShort: 'Persönliches Bewertungsjournal', recipesShort: 'Minimalistischer Rezeptmanager',
    unavailable: 'Links folgen', webApp: 'Web-App',
    appsIndex: '01 // PUBLISHED SOFTWARE', appsTitle: 'Veröffentlichte Apps',
    appsSubtitle: 'Unabhängige Apps für den Alltag.',
    diliDesc: 'Dein persönliches Bewertungs-Journal für alles, was dir im Alltag begegnet – von Restaurants und Weinen bis hin zu Filmen, Büchern oder eigenen Kategorien. Schnelle Notizen, klare Bewertungen und volle Kontrolle über deine eigenen Daten.',
    recipesDesc: 'Rezepte sammeln, organisieren und entspannt kochen – ganz ohne endlose Lebensgeschichten, Pop-ups oder überladene Werbebanner. Entwickelt für den echten Einsatz in der Küche.',
    bentoIndex: '02 // THE MAKER', bentoTitle: 'Hinter dem Code',
    bentoSubtitle: 'Der Mensch, die Ideen und das Handwerk hinter den Apps.',
    archTitle: 'Enterprise-Architektur trifft Indie-Spirit',
    archBody: "Hauptberuflich arbeite ich als Solutions Architect und technischer Projektleiter an komplexen Cloud- und Software-Systemen. Genau dieser Anspruch fließt in jede App von Claudi's Developer: keine wackeligen Prototypen, sondern saubere Architektur, Datenschutz und verlässliche Performance von Tag 1 an.",
    originTitle: 'Warum „Claudi’s“ & das 栗-Siegel?',
    originBody: 'Benannt nach meiner Frau Claudi, die den Anstoß für unsere erste eigene Rezept-App gab. Das rote Hanko-Siegel zeigt das Kanji 栗 (Kuri – Kastanie): eine Anspielung auf meinen Namen (Chris) und ein Symbol für eine harte, schützende Schale um einen wertvollen Kern.',
    stackTitle: 'Werkzeugkasten', offlineTitle: 'Wenn der Laptop zuklappt',
    dog: 'Outdoor & Hund', dogDetail: 'Lange Trail-Runden und Training mit unserem Schäferhund-Mix im Duisburger Süden.', endurance: 'Ausdauer', enduranceDetail: 'Rennrad, Gravelbike und Laufen – am liebsten auf langen Distanzen.', wood: 'Handwerk', woodDetail: 'Holzschnitzen, Kochen und Kanutouren – echte Dinge mit den eigenen Händen schaffen.',
    footer: "Claudi's Developer · Christian Smierzchalski",
    imprint: 'Impressum', privacy: 'Datenschutz', privacyPlaceholder: 'Die Datenschutzhinweise für diese Website müssen vor der Veröffentlichung ergänzt werden.', back: 'Zurück zur Startseite', portraitAlt: 'Studioporträt von Christian', logoAlt: "Logo von Claudi's Developer mit dem 栗-Siegel",
    diliScreenshot: 'DILI-App mit der Übersicht der Sammlungen',
    recipesScreenshot: "Claudi's Recipes App mit der Rezeptübersicht",
  },
}

const apps = [
  { id: 'dili', title: 'DILI – Did I Like It?', short: 'diliShort', description: 'diliDesc', logo: '/apps/dili-logo.svg', screenshot: '/apps/dili-screenshot.png', screenshotAlt: 'diliScreenshot', platform: 'iOS & ANDROID', store: 'https://apps.apple.com/us/app/dili-did-i-like-it/id6836018867', play: 'https://play.google.com/store/apps/details?id=com.dili.app', website: 'https://dili.info/' },
  { id: 'recipes', title: "Claudi's Recipes", short: 'recipesShort', description: 'recipesDesc', logo: '/apps/recipes-logo.svg', screenshot: '/apps/recipes-screenshot.png', screenshotAlt: 'recipesScreenshot', platform: 'WEB, iOS & ANDROID', store: 'https://apps.apple.com/app/id6752824595', play: 'https://play.google.com/store/apps/details?id=com.claudisrecipes.app', website: 'https://claudisrecipes.com/', webApp: 'https://app.claudisrecipes.com/' },
]

function Icon({ children, className = '' }) {
  return <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{children}</span>
}

function AppLogo({ app }) {
  return <img className={`app-icon ${app.id}`} src={app.logo} alt="" width="40" height="40" />
}

function Seal({ className = '' }) {
  return <span className={`seal ${className}`} aria-hidden="true">栗</span>
}

function StudioImage({ text, decorative = false }) {
  return portrait
    ? <img src={portrait} alt={decorative ? '' : text.portraitAlt} />
    : <img className="studio-logo" src="/logo.png" alt={decorative ? '' : text.logoAlt} width="768" height="768" />
}

function StoreLinks({ app, text }) {
  return (
    <div>
      <div className="store-links">
        {[[app.store, 'phone_iphone', 'App Store'], [app.play, 'android', 'Google Play']].map(([href, icon, label], index) => (
          href
            ? <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${app.title} – ${label}`} className={`store-button ${index === 0 ? 'store-primary' : ''}`}><Icon>{icon}</Icon>{label}</a>
            : <span key={label} className={`store-button store-disabled ${index === 0 ? 'store-primary' : ''}`}><Icon>{icon}</Icon>{label}</span>
        ))}
        {app.webApp && <a href={app.webApp} target="_blank" rel="noopener noreferrer" aria-label={`${app.title} – ${text.webApp}`} className="store-button"><Icon>open_in_browser</Icon>{text.webApp}</a>}
        <a href={app.website} target="_blank" rel="noopener noreferrer" aria-label={`${app.title} – ${new URL(app.website).hostname}`} className="store-button website-link"><Icon>language</Icon>{new URL(app.website).hostname} ↗</a>
      </div>
      {(!app.store || !app.play) && <p className="store-note">{text.unavailable}</p>}
    </div>
  )
}

function Divider() {
  return <div className="page-width" aria-hidden="true"><svg className="divider" viewBox="0 0 1200 14" preserveAspectRatio="none"><path d="M2 7.5 C180 4.2 420 5.5 620 6.8 C840 8.1 1040 5 1198 7.2 C1040 8.8 840 9.8 620 8.4 C420 7.1 180 9.4 2 7.5 Z" fill="currentColor" /></svg></div>
}

function QuickCard({ app, text }) {
  return (
    <article className="quick-card shoji-card">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <AppLogo app={app} />
          <div><h2 className="quick-title">{app.title}</h2><p className="body-small">{text[app.short]}</p></div>
        </div>
        <span className="badge red">LIVE</span>
      </div>
      <StoreLinks app={app} text={text} />
    </article>
  )
}

function AppCard({ app, text }) {
  return (
    <article className="app-card shoji-card">
      <div className="flex flex-col gap-5">
        <div><span className="badge red">LIVE · {app.platform}</span></div>
        <div><div className="app-card-heading"><AppLogo app={app} /><h3 className="card-title">{app.title}</h3></div><p className="body-small mt-2">{text[app.description]}</p></div>
        <div className="mockup-bg blueprint"><img className="app-screenshot" src={app.screenshot} alt={text[app.screenshotAlt]} width="1206" height="2622" loading="lazy" /></div>
      </div>
      <div className="app-card-footer"><StoreLinks app={app} text={text} /></div>
    </article>
  )
}

function SectionHeading({ index, title, subtitle }) {
  return <div className="section-heading"><div><p className="mono text-indigo">{index}</p><h2 className="section-title">{title}</h2></div><p className="section-subtitle">{subtitle}</p></div>
}

function App({ initialLanguage = 'de', page = 'home' }) {
  const language = initialLanguage
  const text = copy[language]

  useEffect(() => {
    document.documentElement.lang = language
    const seo = metadata(language, page)
    document.title = seo.title
    for (const [selector, value] of Object.entries(seo.tags)) {
      document.querySelector(selector)?.setAttribute(selector.startsWith('link') ? 'href' : 'content', value)
    }
  }, [language, page])

  return (
    <>
      <svg className="paper-grain" aria-hidden="true"><filter id="paper-grain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter><rect width="100%" height="100%" filter="url(#paper-grain)" /></svg>
      <header className="site-header">
        <div className="page-width header-inner">
          <a className="brand" href={page === 'home' ? '#top' : pagePath('home', language)} target="_blank" rel="noopener noreferrer"><img className="brand-logo" src="/favicon.png" alt="" width="96" height="96" /><span>Claudi&apos;s Developer<small>INDIE APP STUDIO</small></span></a>
          <nav className="navigation" aria-label={text.navLabel}>
            <a className="nav-link" href={`${page === 'home' ? '' : pagePath('home', language)}#apps`} target="_blank" rel="noopener noreferrer">Apps</a><a className="nav-link" href={`${page === 'home' ? '' : pagePath('home', language)}#about`} target="_blank" rel="noopener noreferrer">{text.about}</a>
            <div className="language-toggle" role="group" aria-label={text.language}>
              <span aria-hidden="true">[</span>
              {['de', 'en'].map((lang, index) => <span className="contents" key={lang}>{index > 0 && <span aria-hidden="true" className="language-separator">|</span>}<a href={pagePath(page, lang)} target="_blank" rel="noopener noreferrer" lang={lang} hrefLang={lang} className={language === lang ? 'active' : ''} aria-current={language === lang ? 'page' : undefined}>{lang.toUpperCase()}</a></span>)}
              <span aria-hidden="true">]</span>
            </div>
          </nav>
        </div>
      </header>
      <main id="top">
        {page === 'home' ? <>
        <section className="page-width hero">
          <div className="hero-copy">
            <div className="mobile-identity">
              <div className="mobile-portrait"><StudioImage text={text} decorative /><Seal /></div>
              <div><p className="mono location"><span className="location-dot" />{text.location}</p><p className="body-small mt-1">{text.tagline}</p></div>
            </div>
            <p className="desktop-location mono"><span className="location-dot" />{text.location}</p>
            <h1>{text.headline}</h1>
            <p className="hero-intro">{text.intro}</p>
            <div className="hero-action"><a className="primary-button" href="#apps" target="_blank" rel="noopener noreferrer">{text.explore}<Icon>arrow_downward</Icon></a><a className="secondary-link" href="#about" target="_blank" rel="noopener noreferrer">{text.bentoTitle} <Icon>arrow_downward</Icon></a></div>
            <div className="quick-hub">
              <div className="quick-hub-heading"><span className="mono text-indigo">{text.quickLabel}</span><span className="mono muted">iOS · ANDROID · WEB</span></div>
              {apps.map(app => <QuickCard key={app.id} app={app} text={text} />)}
              <div className="quick-bottom"><a href="#apps" target="_blank" rel="noopener noreferrer">{text.quickExplore}<Icon>arrow_downward</Icon></a><span className="mono muted">51.43° N</span></div>
            </div>
          </div>
          <div className="portrait-area">
            <div className="portrait-watermark" aria-hidden="true">栗</div>
            <div className="portrait-frame">
              <div className="portrait-image"><StudioImage text={text} /><span className="portrait-label mono">{portrait ? 'STUDIO PORTRAIT // 01' : 'STUDIO LOGO // 01'}</span></div>
              <Seal className="portrait-seal" />
              <a className="floating-app floating-left shoji-card" href="#apps" target="_blank" rel="noopener noreferrer"><AppLogo app={apps[0]} /><span><strong>DILI Journal</strong><small>PERSONAL JOURNAL</small></span></a>
              <a className="floating-app floating-right shoji-card" href="#apps" target="_blank" rel="noopener noreferrer"><AppLogo app={apps[1]} /><span><strong>Claudi&apos;s Recipes</strong><small>WEB &amp; MOBILE</small></span></a>
            </div>
          </div>
        </section>
        <Divider />
        <section className="page-width section" id="apps">
          <SectionHeading index={text.appsIndex} title={text.appsTitle} subtitle={text.appsSubtitle} />
          <div className="apps-grid">{apps.map(app => <AppCard key={app.id} app={app} text={text} />)}</div>
        </section>
        <Divider />
        <section className="page-width section" id="about">
          <SectionHeading index={text.bentoIndex} title={text.bentoTitle} subtitle={text.bentoSubtitle} />
          <div className="bento-grid">
            <article className="bento-card bento-wide blueprint shoji-card">
              <div><div className="bento-label"><span className="mono text-indigo">ARCHITECTURE // 01</span><span className="mono muted desktop-only">CLEAN · OFFLINE-FIRST</span></div><h3 className="card-title">{text.archTitle}</h3><p className="bento-body">{text.archBody}</p></div>
              <div className="tag-row bento-bottom">{['DOMAIN-DRIVEN', 'ZERO BLOAT', 'LOCAL-FIRST'].map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
            </article>
            <article className="bento-card warm shoji-card">
              <div><div className="bento-label"><span className="mono text-red">ORIGIN // 栗 KURI</span><Seal className="small-seal" /></div><h3 className="card-title">{text.originTitle}</h3><p className="bento-body">{text.originBody}</p></div>
              <p className="mono muted bento-bottom desktop-only">EST. DUISBURG, DE</p>
            </article>
            <article className="bento-card shoji-card">
              <div><p className="mono text-indigo">STACK // 03</p><h3 className="card-title mt-3">{text.stackTitle}</h3>{[['Mobile', 'Flutter', 'Capacitor', 'iOS & Android'], ['Frontend', 'React', 'TypeScript', 'Vite', 'Tailwind'], ['Backend & Cloud', 'Firebase', 'AWS', 'PostgreSQL', 'Docker']].map(([category, ...tags]) => <div className="stack-group" key={category}><p className="mono text-indigo">{category}</p><div className="tag-row">{tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div>)}</div>
              <p className="mono muted bento-bottom desktop-only">CROSS-PLATFORM · WEB</p>
            </article>
            <article className="bento-card bento-wide warm shoji-card">
              <div><div className="bento-label"><span className="mono text-indigo">ANALOG LIFE // 04</span><span className="mono muted desktop-only">AWAY FROM KEYBOARD</span></div><h3 className="card-title">{text.offlineTitle}</h3></div>
              <div className="hobbies">
                {[[ 'landscape', text.dog, text.dogDetail ], [ 'directions_bike', text.endurance, text.enduranceDetail ], [ 'carpenter', text.wood, text.woodDetail ]].map(([icon, title, detail]) => <div className="hobby" key={icon}><Icon>{icon}</Icon><div><strong>{title}</strong><small>{detail}</small></div></div>)}
              </div>
            </article>
          </div>
        </section>
        </> : page === 'impressum' ? <>
        <section className="page-width section imprint" id="impressum" aria-labelledby="imprint-title">
          <p className="mono text-indigo">03 // {text.imprint.toUpperCase()}</p>
          <h1 className="section-title" id="imprint-title">{text.imprint}</h1>
          <div className="imprint-card" lang="de">
            <div>
              <h3 className="card-title">Angaben gemäß § 5 DDG</h3>
              <p>Claudi&apos;s Developer – Christian Smierzchalski<br />Kleingewerbe<br />Inhaber: Christian Smierzchalski<br />Graudenzer Ring 25a<br />47279 Duisburg<br />Deutschland</p>
              <p>Gewerbe-ID: DE459583512<br />Umsatzsteuerbefreiung nach § 19 UStG</p>
            </div>
            <div>
              <h3 className="card-title">Kontakt</h3>
              <p>E-Mail: <a href="mailto:info@claudisdeveloper.com" target="_blank" rel="noopener noreferrer">info@claudisdeveloper.com</a><br />Telefon: <a href="tel:+4915678223083" target="_blank" rel="noopener noreferrer">+49 156 7822 3083</a></p>
            </div>
          </div>
        </section>
        </> : <section className="page-width section legal-page" id="datenschutz"><h1>{text.privacy}</h1><p className="bento-body">{text.privacyPlaceholder}</p><a className="footer-link" href={pagePath('home', language)} target="_blank" rel="noopener noreferrer">{text.back}</a></section>}
      </main>
      <Divider />
      <footer className="site-footer page-width">
        <img className="brand-logo footer-logo" src="/favicon.png" alt="" width="96" height="96" />
        <p className="mono muted">© {new Date().getFullYear()} {text.footer}</p>
        <div className="footer-links">
          <a className="mono footer-link" href="mailto:info@claudisdeveloper.com" target="_blank" rel="noopener noreferrer">info@claudisdeveloper.com</a>
          <a className="mono footer-link" href="https://www.instagram.com/claudisdeveloper/" target="_blank" rel="noopener noreferrer" aria-label="Instagram: @claudisdeveloper">Instagram</a>
        </div>
        <div className="footer-links"><a className="mono footer-link" href={pagePath('impressum', language)} target="_blank" rel="noopener noreferrer">{text.imprint}</a><a className="mono footer-link" href={pagePath('datenschutz', language)} target="_blank" rel="noopener noreferrer">{text.privacy}</a></div>
      </footer>
    </>
  )
}

export default App
