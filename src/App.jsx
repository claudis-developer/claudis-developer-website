import { useEffect } from 'react'
import { metadata, pagePath } from './site.js'

const copy = {
  en: {
    navLabel: 'Primary navigation', apps: 'Apps', about: 'About', language: 'Language',
    live: 'LIVE · DUISBURG, GERMANY',
    headline: 'Thoughtful apps. Handcrafted architecture.',
    intro: 'Independent mobile app studio by Christian Smierzchalski. Enterprise Solutions Architect by day, indie app builder by night—focused on calm, reliable tools people actually enjoy using.',
    explore: 'Explore Apps', makerLink: 'Behind the Code',
    appsIndex: '01 // PUBLISHED APPS', appsMeta: 'SEC_01 // PRODUCTION RELEASES',
    appsTitle: 'Published Apps',
    appsSubtitle: 'Independent apps made for everyday life.',
    diliDesc: 'A calm, private personal rating and review journal for everything worth remembering—coffee, restaurants, books, wines, and everyday discoveries without social noise.',
    recipesDesc: 'A clean, distraction-free recipe manager and cooking companion. No pop-ups or life stories before the ingredients—just structured recipes across all your kitchen devices.',
    makerIndex: '02 // THE MAKER', makerMeta: 'SEC_02 // CHRISTIAN SMIERZCHALSKI',
    makerTitle: 'Behind the Code',
    makerSubtitle: 'The person, ideas, and craft behind the apps.',
    archLabel: 'ARCHITECTURE // CRAFT',
    archTitle: 'Enterprise Architecture meets Indie Spirit',
    archBody: 'By day, I design enterprise software architectures. By night, I bring the same care to independent apps: thoughtful data models, clear interfaces, and features built around everyday needs.',
    archDili: 'DILI makes personal decisions easier to remember with customizable rating templates, weighted criteria, collections, and barcode scanning.',
    archRecipes: "Claudi's Recipes brings recipes together across web and mobile, with search, meal planning, shopping lists, and cloud sync across devices.",
    role: 'ROLE', roleValue: 'Solutions Architect',
    base: 'BASE', model: 'MODEL', modelValue: '100% Independent',
    originLabel: 'WASHI NOTE // ORIGIN',
    originTitle: 'The Story Behind the Name & Logo',
    originBody: "It started with Claudi's Recipes: I built a recipe app for my wife, Claudia, because we couldn't find one that suited her needs. Our dog Taro features in the logo, which brings together classical beauty and modern convenience.",
    stackLabel: 'STACK // TOOLBOX', stackTitle: 'Tech Toolbox',
    offlineLabel: 'OFFLINE MODE // BALANCE', offlineTitle: 'When the Laptop Closes',
    dogTitle: 'Outdoors & Dog', dogBody: 'Long forest trails along the Lower Rhine with Taro.',
    sportTitle: 'Endurance Sports', sportBody: 'Clearing the head on long runs and cycling routes.',
    craftTitle: 'Family', craftBody: 'Time with my family is an important counterbalance to work and everyday life.',
    imprint: 'Imprint', privacy: 'Privacy', back: 'Back to home',
    backOverview: 'Back to portfolio',
    legalEyebrow: '00 // LEGAL · IMPRESSUM',
    legalUpdated: 'UPDATED // DECEMBER 2026',
    legalSubtitle: 'Mandatory provider identification pursuant to German law (§ 5 DDG) for claudisdeveloper.com and its mobile applications.',
    providerTitle: 'Information pursuant to § 5 DDG',
    responsibleTitle: 'Responsible for Content (§ 18 Abs. 2 MStV)',
    responsibleBody: 'Christian Smierzchalski, address as stated above. Responsible for all editorial texts, app documentation, and technical content on claudisdeveloper.com.',
    liabilityTitle: 'Dispute Resolution & Liability',
    liabilityP1: 'We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board (§ 36 VSBG).',
    liabilityP2: 'Liability for content & links: All content has been created with utmost care. External linked websites are the sole responsibility of their respective operators.',
    liabilityP3: "Copyright: The Claudi's Developer crest, code examples, texts, and graphics are protected under German copyright law.",
    contactChannel: 'CONTACT CHANNEL', directContact: 'Direct Contact', location: 'LOCATION',
    privacyTitle: 'Privacy Policy →',
    privacyDescription: 'Details on data processing on this website and across our mobile apps.',
    privacyBadge: 'NO TRACKING COOKIES · PRIVACY',
    privacyEyebrow: '00 // PRIVACY · DATA PROTECTION',
    privacySubtitle: 'A transparent overview of what data is processed when visiting claudisdeveloper.com—and why we intentionally avoid analytics trackers.',
    tocTitle: 'TABLE OF CONTENTS',
    privacyP1Title: 'Data Controller',
    privacyP1Body: "The controller responsible under the General Data Protection Regulation (GDPR) is Christian Smierzchalski, Claudi's Developer, Graudenzer Ring 25a, 47279 Duisburg, Germany. Privacy inquiries can be sent anytime to info@claudisdeveloper.com.",
    privacyP2Title: 'Website Hosting',
    privacyP2P1: 'This website is hosted using Firebase Hosting, a Google service. Requests to the website are sent to Google, including your IP address and technical request information. Google states that Firebase Hosting uses IP addresses to detect abuse and analyze usage and retains IP data for a few months. Hosting serves our interest in delivering and securing the website pursuant to Art. 6(1)(f) GDPR.',
    privacyP2P2: 'This website does not set marketing, tracking, or analytics cookies and does not load third-party ad networks.',
    privacyFontsTitle: 'Google Fonts & Icons',
    privacyFontsBody: 'This website loads fonts and Material Symbols icons from Google Fonts. Your browser connects to Google servers to request the stylesheets and font files, transmitting your IP address and technical request information. Google may process data outside the European Economic Area. Please consult Google’s privacy policy for further information.',
    privacyGoogleLink: 'Google Privacy Policy',
    privacyFirebaseLink: 'Firebase privacy information',
    privacyP3Title: 'Contact via Email',
    privacyP3Body: 'If you contact us via email, your submitted details (email address, name, and message content) are processed to handle your inquiry pursuant to Art. 6(1)(b) or (f) GDPR. Email service providers involved in delivering and processing the message may also process this information.',
    privacyP4Title: "Mobile Apps (DILI & Claudi's Recipes)",
    privacyP4Body: 'Our published apps maintain dedicated, product-specific privacy policies at dili.info and claudisrecipes.com, detailing cloud sync, authentication, and local device storage.',
    privacyP5Title: 'Your Rights under GDPR',
    privacyRights: ['Right of access to your stored personal data (Art. 15 GDPR)', 'Right to rectification of inaccurate or incomplete data (Art. 16 GDPR)', 'Right to erasure or restriction of processing (Art. 17 & 18 GDPR)', 'Right to data portability and right to object (Art. 20 & 21 GDPR)', 'Right to lodge a complaint with a supervisory authority (Art. 77 GDPR)'],
    toImprint: 'Legal Notice (Impressum) →',
    toImprintDescription: 'Provider details pursuant to § 5 DDG and contact information.',
    diliScreenshot: 'DILI app showing the collections overview',
    recipesScreenshot: "Claudi's Recipes app showing the recipe list",
  },
  de: {
    navLabel: 'Hauptnavigation', apps: 'Apps', about: 'Über mich', language: 'Sprache',
    live: 'LIVE · DUISBURG, DEUTSCHLAND',
    headline: 'Durchdachte Apps. Handgemachte Architektur.',
    intro: 'Unabhängiges Mobile-App-Studio von Christian Smierzchalski. Tagsüber Enterprise Solutions Architect, abends Indie-Entwickler – für ruhige, verlässliche Werkzeuge ohne Ballast.',
    explore: 'Apps entdecken', makerLink: 'Hinter dem Code',
    appsIndex: '01 // VERÖFFENTLICHTE APPS', appsMeta: 'SEC_01 // PRODUKTIONSVERSIONEN',
    appsTitle: 'Veröffentlichte Apps',
    appsSubtitle: 'Unabhängige Apps für den Alltag.',
    diliDesc: 'Ein ruhiges, privates Bewertungs- und Notizbuch für alles, was man sich merken möchte – Kaffee, Restaurants, Bücher, Weine und Alltagsentdeckungen ganz ohne Social-Media-Lärm.',
    recipesDesc: 'Ein aufgeräumter, ablenkungsfreier Rezept-Manager und Kochbegleiter. Keine Pop-ups oder langen Vorgeschichten vor den Zutaten – nur strukturierte Rezepte auf all deinen Geräten.',
    makerIndex: '02 // HINTER DEM CODE', makerMeta: 'SEC_02 // CHRISTIAN SMIERZCHALSKI',
    makerTitle: 'Hinter dem Code',
    makerSubtitle: 'Der Mensch, die Ideen und das Handwerk hinter den Apps.',
    archLabel: 'ARCHITEKTUR // HANDWERK',
    archTitle: 'Enterprise-Architektur trifft Indie-Spirit',
    archBody: 'Tagsüber entwerfe ich Enterprise-Softwarearchitekturen. Abends fließt dieselbe Sorgfalt in unabhängige Apps: durchdachte Datenmodelle, klare Oberflächen und Funktionen für echte Bedürfnisse im Alltag.',
    archDili: 'DILI macht persönliche Entscheidungen wieder auffindbar – mit eigenen Bewertungsvorlagen, gewichteten Kriterien, Sammlungen und Barcode-Scan.',
    archRecipes: "Claudi's Recipes vereint Rezepte auf Web und Smartphone – mit Suche, Wochenplanung, Einkaufslisten und Cloud-Synchronisation zwischen Geräten.",
    role: 'ROLLE', roleValue: 'Solutions Architect',
    base: 'STANDORT', model: 'MODELL', modelValue: '100% Unabhängig',
    originLabel: 'WASHI-NOTIZ // URSPRUNG',
    originTitle: 'Die Geschichte hinter Name & Logo',
    originBody: 'Los ging es mit Claudis Recipes: Für meine Frau Claudia habe ich eine Rezept-App entwickelt, weil wir keine passende Lösung für ihre Bedürfnisse gefunden haben. Unser Hund Taro ziert das Logo, das klassische Schönheit und modernen Komfort verbindet.',
    stackLabel: 'STACK // WERKZEUGKASTEN', stackTitle: 'Tech-Werkzeugkasten',
    offlineLabel: 'OFFLINE-MODUS // BALANCE', offlineTitle: 'Wenn der Laptop zuklappt',
    dogTitle: 'Natur & Hund', dogBody: 'Lange Wald- und Trail-Runden am Niederrhein gemeinsam mit Taro.',
    sportTitle: 'Ausdauersport', sportBody: 'Kopf freibekommen beim Laufen und auf langen Radtouren.',
    craftTitle: 'Familie', craftBody: 'Zeit mit meiner Familie ist ein wichtiger Ausgleich zu Arbeit und Alltag.',
    imprint: 'Impressum', privacy: 'Datenschutz', back: 'Zurück zur Startseite',
    backOverview: 'Zurück zur Übersicht',
    legalEyebrow: '00 // RECHTLICHES · LEGAL NOTICE',
    legalUpdated: 'STAND // DEZEMBER 2026',
    legalSubtitle: 'Gesetzliche Anbieterkennzeichnung und rechtliche Hinweise für claudisdeveloper.com sowie die zugehörigen mobilen Apps.',
    providerTitle: 'Angaben gemäß § 5 DDG',
    responsibleTitle: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
    responsibleBody: 'Christian Smierzchalski, Anschrift wie oben angegeben. Verantwortlich für sämtliche redaktionellen Beiträge, App-Dokumentationen und technischen Inhalte auf claudisdeveloper.com.',
    liabilityTitle: 'Verbraucherstreitbeilegung & Haftung',
    liabilityP1: 'Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen (§ 36 VSBG).',
    liabilityP2: 'Haftung für Inhalte & Links: Alle Inhalte wurden mit größter Sorgfalt erstellt. Für die Inhalte externer verlinkter Seiten sind ausschließlich deren jeweilige Betreiber verantwortlich.',
    liabilityP3: "Urheberrecht: Das Claudi's Developer Wappen, Quellcode-Beispiele, Texte und Grafiken unterliegen dem deutschen Urheberrecht.",
    contactChannel: 'KONTAKTKANAL', directContact: 'Direkter Kontakt', location: 'STANDORT',
    privacyTitle: 'Datenschutzerklärung →',
    privacyDescription: 'Informationen zur Datenverarbeitung auf dieser Website und in unseren Apps.',
    privacyBadge: 'KEINE TRACKING-COOKIES · DATENSCHUTZ',
    privacyEyebrow: '00 // DATENSCHUTZ · PRIVACY',
    privacySubtitle: 'Transparenter Überblick darüber, welche Daten beim Besuch von claudisdeveloper.com verarbeitet werden – und warum wir bewusst auf Analyse-Tracker verzichten.',
    tocTitle: 'INHALTSVERZEICHNIS',
    privacyP1Title: 'Verantwortliche Stelle',
    privacyP1Body: "Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) ist Christian Smierzchalski, Claudi's Developer, Graudenzer Ring 25a, 47279 Duisburg, Deutschland. Anfragen zum Datenschutz richten Sie bitte jederzeit an info@claudisdeveloper.com.",
    privacyP2Title: 'Bereitstellung der Website',
    privacyP2P1: 'Diese Website wird über Firebase Hosting, einen Dienst von Google, bereitgestellt. Beim Aufruf werden Anfragen einschließlich Ihrer IP-Adresse und technischer Anfragedaten an Google übermittelt. Google zufolge verwendet Firebase Hosting IP-Adressen zur Missbrauchserkennung und Auswertung der Nutzung und speichert IP-Daten für einige Monate. Das Hosting dient unserem berechtigten Interesse an der Bereitstellung und Absicherung der Website gemäß Art. 6 Abs. 1 lit. f DSGVO.',
    privacyP2P2: 'Diese Website setzt keine Marketing-, Tracking- oder Analyse-Cookies ein und bindet keine Werbenetzwerke ein.',
    privacyFontsTitle: 'Google Fonts & Icons',
    privacyFontsBody: 'Diese Website lädt Schriftarten und Material-Symbols-Icons über Google Fonts. Ihr Browser stellt hierfür eine Verbindung zu Google-Servern her und übermittelt dabei Ihre IP-Adresse und technische Anfragedaten. Google kann Daten außerhalb des Europäischen Wirtschaftsraums verarbeiten. Weitere Informationen finden Sie in der Datenschutzerklärung von Google.',
    privacyGoogleLink: 'Datenschutzerklärung von Google',
    privacyFirebaseLink: 'Datenschutzinformationen zu Firebase',
    privacyP3Title: 'Kontaktaufnahme per E-Mail',
    privacyP3Body: 'Wenn Sie uns per E-Mail kontaktieren, werden Ihre angegebenen Daten (E-Mail-Adresse, Name und Nachrichteninhalt) zur Bearbeitung Ihrer Anfrage verarbeitet (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO). An der Zustellung und Verarbeitung beteiligte E-Mail-Dienstleister können diese Daten ebenfalls verarbeiten.',
    privacyP4Title: "Mobile Apps (DILI & Claudi's Recipes)",
    privacyP4Body: 'Für unsere veröffentlichten Apps gelten jeweils eigene, auf das jeweilige Produkt zugeschnittene Datenschutzerklärungen unter dili.info bzw. claudisrecipes.com. Dort finden Sie Details zu Cloud-Sync, Authentifizierung und lokalen Gerätespeichern.',
    privacyP5Title: 'Ihre Rechte nach der DSGVO',
    privacyRights: ['Auskunft über Ihre gespeicherten personenbezogenen Daten (Art. 15 DSGVO)', 'Berichtigung unrichtiger oder Vervollständigung unvollständiger Daten (Art. 16 DSGVO)', 'Löschung oder Einschränkung der Verarbeitung (Art. 17 & 18 DSGVO)', 'Datenübertragbarkeit sowie Widerspruch gegen die Verarbeitung (Art. 20 & 21 DSGVO)', 'Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO)'],
    toImprint: 'Zum Impressum →',
    toImprintDescription: 'Anbieterkennzeichnung gemäß § 5 DDG und Kontaktdaten.',
    diliScreenshot: 'DILI-App mit der Übersicht der Sammlungen',
    recipesScreenshot: "Claudi's Recipes App mit der Rezeptübersicht",
  },
}

const apps = [
  { id: 'dili', title: 'DILI – Did I Like It?', description: 'diliDesc', logo: '/apps/dili-logo.svg', screenshot: '/apps/dili-screenshot.png', alt: 'diliScreenshot', platform: 'iOS & ANDROID', store: 'https://apps.apple.com/us/app/dili-did-i-like-it/id6836018867', play: 'https://play.google.com/store/apps/details?id=com.dili.app', website: 'https://dili.info/' },
  { id: 'recipes', title: "Claudi's Recipes", description: 'recipesDesc', logo: '/apps/recipes-logo.svg', screenshot: '/apps/recipes-screenshot.png', alt: 'recipesScreenshot', platform: 'WEB, iOS & ANDROID', store: 'https://apps.apple.com/app/id6752824595', play: 'https://play.google.com/store/apps/details?id=com.claudisrecipes.app', website: 'https://claudisrecipes.com/', hasWebApp: true },
]

function Icon({ children }) {
  return <span className="material-symbols-outlined" aria-hidden="true">{children}</span>
}

function Divider({ compact = false }) {
  return (
    <div className={`section-divider ${compact ? 'compact' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1200 16" fill="none" preserveAspectRatio="none">
        <path d="M0 8 C80 4 210 5 360 7 C430 8 490 8 540 8 L540 9 C470 10 320 11 180 10 C90 10 30 11 0 8Z" fill="#D93829" />
        <circle cx="552" cy="8" r="2.5" fill="#00E5FF" />
        <line x1="564" y1="8" x2="960" y2="8" stroke="#00E5FF" strokeWidth="1.5" strokeDasharray="10 6 2 6" />
        <circle cx="972" cy="8" r="2" fill="#00FF99" />
        <line x1="982" y1="8" x2="1186" y2="8" stroke="#00FF99" strokeWidth="1.5" strokeDasharray="6 6" />
        <rect x="1192" y="5" width="6" height="6" stroke="#00E5FF" strokeWidth="1.5" />
      </svg>
    </div>
  )
}

function PaperEdge({ bottom = false }) {
  return (
    <svg className={`maker-paper-edge${bottom ? ' maker-paper-edge-bottom' : ''}`} viewBox="0 0 1200 32" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 17c10 1 15-2 23-1l6 2 5-3 12 1 4-2 9 3c12-2 16 1 25-1l8-4 5 3 8-1 5 4c11-2 20-1 30-3l4 2 8-3 8 2c18-1 28 2 41-1l6-3 5 2 7-1 5 4 15-2 9 2c15-3 25-1 36-2l8-3 6 2 4-1 8 3c14-1 21 1 35-1l5-3 7 2 6-1 5 3c13-1 26 1 38-2l7 2 6-2 7 3c15-2 27 1 40-1l6-3 5 2 8-1 5 3c12-1 23 2 35-1l9-3 5 2 8-1 5 4c15-3 25 0 39-2l5-2 7 2 6-1 6 3c12-1 23 1 35-1l7-3 4 2 8-1 6 3c16-2 29 1 42-1l6-2 5 1 5-2 8 4c12-2 23 1 36-1l8-3 5 2 6-1 7 3c14-2 24 1 36-1l7-3 6 2 5-1 7 3c17-2 27 1 40-1l7-2 6 2 8-3 7 3c14-2 25 1 38-1l6-2 7 2 6-1 7 3c11-2 23 0 37-1l8-3 5 2 6-1 7 3c14-2 25 1 39-1l7-2 6 2 5-1 6 2 17-1 6 2 7-1 6 3 8-2 9 2 8-1 6 1 4-2 7 2L1200 16V32H0Z" fill="#f4efe6" />
      <path d="M25 19l11-2m61 1 14 2m99-3 13-1m87 3 12-1m113 0 16 2m84-3 12-1m109 3 14-1m79 0 15 2m111-3 13-1m93 3 13-1m88 0 15 2" fill="none" stroke="#b9ac94" strokeWidth=".7" opacity=".55" />
      <path d="M57 15l-5-3m103 3-4-3m132 2-4-3m116 4-5-3m123 3-4-4m136 3-5-3m115 4-4-3m118 3-4-3m127 3-5-3m109 3-4-3" fill="none" stroke="#eee5d6" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

function SectionHeading({ index, meta, title, subtitle }) {
  return (
    <header className="section-heading reveal">
      <div className="section-heading-meta"><span className="section-heading-index">{index}</span><span>{meta}</span></div>
      <Divider />
      <div className="section-heading-copy"><h2>{title}</h2><p>{subtitle}</p></div>
    </header>
  )
}

function StoreLinks({ app, text }) {
  return (
    <div className="app-links">
      <a className="app-domain" href={app.website} target="_blank" rel="noopener noreferrer">{new URL(app.website).hostname.replace(/^www\./, '')} ↗</a>
      <div className="store-buttons">
        {app.hasWebApp && <a href={app.website} target="_blank" rel="noopener noreferrer" className="store-button"><Icon>language</Icon> Web</a>}
        {app.store && <a href={app.store} target="_blank" rel="noopener noreferrer" className="store-button" aria-label={`${app.title} – App Store`}><Icon>phone_iphone</Icon> App Store</a>}
        {app.play && <a href={app.play} target="_blank" rel="noopener noreferrer" className="store-button" aria-label={`${app.title} – Google Play`}><Icon>android</Icon> Google Play</a>}
      </div>
    </div>
  )
}

function AppCard({ app, text }) {
  return (
    <article className="app-card reveal">
      <div className="app-details">
        <header className="app-card-header">
          <div className="app-card-title"><img src={app.logo} alt="" width="48" height="48" /><h3>{app.title}</h3></div>
          <span className="live-status" role="status"><span /> LIVE · {app.platform}</span>
        </header>
        <p className="app-description">{text[app.description]}</p>
        <StoreLinks app={app} text={text} />
      </div>
      <div className="app-preview"><img src={app.screenshot} alt={text[app.alt]} width="1206" height="2622" loading="lazy" /></div>
    </article>
  )
}

export default function App({ initialLanguage = 'de', page = 'home' }) {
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

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const paper = document.querySelector('.maker-section')
    document.documentElement.classList.add('js-reveal')

    if (reducedMotion || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(element => element.classList.add('is-visible'))
      paper?.classList.add('paper-open')
      return () => document.documentElement.classList.remove('js-reveal')
    }

    const paperObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('paper-open')
          paperObserver.unobserve(entry.target)
        }
      })
    }, { rootMargin: '0px 0px -5% 0px' })
    if (paper) paperObserver.observe(paper)

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })

    const elements = document.querySelectorAll('.reveal')
    elements.forEach(element => observer.observe(element))

    return () => {
      observer.disconnect()
      paperObserver.disconnect()
      document.documentElement.classList.remove('js-reveal')
    }
  }, [language, page])

  return (
    <>
      <header className="site-header">
        <div className="nav-inner">
          <a className="brand" href={page === 'home' ? '#top' : pagePath('home', language)} {...(page === 'home' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
            <img className="brand-logo" src="/logo.png" alt="" width="768" height="768" />
            <span>INDIE APP STUDIO</span>
          </a>
          <nav aria-label={text.navLabel}>
            {page === 'home' ? <>
              <a href="#apps">{text.apps}</a>
              <a href="#about">{text.about}</a>
            </> : <a href={pagePath('home', language)} target="_blank" rel="noopener noreferrer">{text.back}</a>}
            <div className="language-toggle" role="group" aria-label={text.language}>
              {['de', 'en'].map((lang) => (
                <a key={lang} href={pagePath(page, lang)} target="_blank" rel="noopener noreferrer" lang={lang} hrefLang={lang} className={language === lang ? 'active' : ''} aria-current={language === lang ? 'page' : undefined}>{lang.toUpperCase()}</a>
              ))}
            </div>
          </nav>
        </div>
      </header>

      <main id="top">
        {page === 'home' ? <>
          <section className="hero page-width" aria-labelledby="hero-title">
            <div className="hero-copy reveal">
              <p className="live-eyebrow"><span />{text.live}</p>
              <h1 id="hero-title">{text.headline}</h1>
              <p className="hero-intro">{text.intro}</p>
              <div className="hero-actions">
                <a className="primary-button" href="#apps">{text.explore} <Icon>arrow_downward</Icon></a>
                <a className="secondary-button" href="#about">{text.makerLink} <Icon>arrow_downward</Icon></a>
              </div>
            </div>
            <div className="hero-crest reveal">
              <span className="crosshair top-left">+</span><span className="crosshair top-right">+</span>
              <span className="crosshair bottom-left">+</span><span className="crosshair bottom-right">+</span>
              <div className="crest-ring"><img src="/logo.png" alt="Claudi's Developer — Sumi-e and Cyber-Circuit crest" width="768" height="768" /></div>
            </div>
          </section>

          <section className="page-width apps-section" id="apps">
            <SectionHeading index={text.appsIndex} meta={text.appsMeta} title={text.appsTitle} subtitle={text.appsSubtitle} />
            <div className="apps-grid">{apps.map(app => <AppCard key={app.id} app={app} text={text} />)}</div>
          </section>

          <section className="page-width maker-section" id="about">
            <PaperEdge />
            <header className="maker-heading reveal">
              <div>
                <p className="maker-index">{text.makerIndex}</p>
                <h2>{text.makerTitle}</h2>
                <p className="maker-subtitle">{text.makerSubtitle}</p>
              </div>
              <div className="maker-mark" aria-hidden="true"><span>栗</span><small>DUISBURG<br />INDIE STUDIO</small></div>
            </header>
            <div className="maker-brush" aria-hidden="true"><svg viewBox="0 0 1000 18" preserveAspectRatio="none"><path d="M0 9C105 3 227 4 344 7s254 0 357 1 199-1 299 1c-126 2-219 2-321 2s-222 1-329 0S99 14 0 9Z" fill="currentColor" /><path d="M18 14c146-2 247-1 387-2" stroke="currentColor" strokeWidth="1" opacity=".45" /></svg></div>
            <div className="bento-grid">
              <article className="bento-card architecture reveal">
                <header><span>{text.archLabel}</span><h3>{text.archTitle}</h3></header>
                <p>{text.archBody}</p>
                <p>{text.archDili}</p>
                <p>{text.archRecipes}</p>
                <div className="bento-stats">
                  <div><small>{text.role}</small><strong>{text.roleValue}</strong></div>
                  <div><small>{text.base}</small><strong>Duisburg, DE</strong></div>
                  <div><small>{text.model}</small><strong className="green">{text.modelValue}</strong></div>
                </div>
              </article>
              <article className="bento-card origin reveal">
                <header><span>{text.originLabel}</span><b aria-hidden="true">印</b></header>
                <h3>{text.originTitle}</h3>
                <p>{text.originBody}</p>
              </article>
              <article className="bento-card toolbox reveal">
                <header><span>{text.stackLabel}</span><h3>{text.stackTitle}</h3></header>
                <div className="stack">
                  <div><small>MOBILE</small><p><b>Flutter</b><span>Capacitor</span><span>Dart</span></p></div>
                  <div><small>WEB</small><p><b>React</b><span>TypeScript</span><span>Tailwind</span></p></div>
                  <div><small>CLOUD & BACKEND</small><p><b>Firebase</b><span>Cloud Functions</span></p></div>
                </div>
              </article>
              <article className="bento-card offline reveal">
                <header><span>{text.offlineLabel}</span><h3>{text.offlineTitle}</h3></header>
                <div className="offline-grid">
                  <div><Icon>pets</Icon><h4>{text.dogTitle}</h4><p>{text.dogBody}</p></div>
                  <div><Icon>directions_run</Icon><h4>{text.sportTitle}</h4><p>{text.sportBody}</p></div>
                  <div><Icon>family_restroom</Icon><h4>{text.craftTitle}</h4><p>{text.craftBody}</p></div>
                </div>
              </article>
            </div>
            <PaperEdge bottom />
          </section>
        </> : page === 'impressum' ? (
          <section className="page-width legal-page">
            <a className="back-link" href={pagePath('home', language)} target="_blank" rel="noopener noreferrer"><Icon>arrow_back</Icon>{text.backOverview}</a>
            <header className="legal-header">
              <div className="legal-meta"><span>{text.legalEyebrow}</span><span>{text.legalUpdated}</span></div>
              <h1>{text.imprint}</h1>
              <p>{text.legalSubtitle}</p>
              <Divider />
            </header>
            <div className="legal-layout">
              <div className="legal-main">
                <article className="legal-card reveal">
                  <span className="crosshair" aria-hidden="true">+</span>
                  <header><small>01 // {language === 'de' ? 'ANBIETER' : 'PROVIDER'}</small><h2>{text.providerTitle}</h2></header>
                  <div className="legal-card-body">
                    <strong>Claudi&apos;s Developer — Independent Mobile App Studio</strong>
                    <p>{language === 'de' ? 'Inhaber: Christian Smierzchalski' : 'Owner: Christian Smierzchalski'}<br />Kleingewerbe</p>
                    <p>Graudenzer Ring 25a<br />47279 Duisburg<br />{language === 'de' ? 'Deutschland' : 'Germany'}</p>
                    <p>Gewerbe-ID: DE459583512<br />Umsatzsteuerbefreiung nach § 19 UStG</p>
                  </div>
                </article>
                <article className="legal-card reveal">
                  <header><small>02 // {language === 'de' ? 'REDAKTIONELL VERANTWORTLICH' : 'EDITORIAL RESPONSIBILITY'}</small><h2>{text.responsibleTitle}</h2></header>
                  <p className="legal-card-body">{text.responsibleBody}</p>
                </article>
                <article className="legal-card reveal">
                  <header><small>03 // {language === 'de' ? 'STREITSCHLICHTUNG & URHEBERRECHT' : 'DISPUTE RESOLUTION & COPYRIGHT'}</small><h2>{text.liabilityTitle}</h2></header>
                  <div className="legal-card-body"><p>{text.liabilityP1}</p><p>{text.liabilityP2}</p><p>{text.liabilityP3}</p></div>
                </article>
              </div>
              <aside className="legal-aside">
                <div className="contact-card reveal">
                  <span className="contact-channel"><b />{text.contactChannel}</span>
                  <h2>{text.directContact}</h2>
                  <div className="contact-details">
                    <div><small>E-MAIL</small><a href="mailto:info@claudisdeveloper.com" target="_blank" rel="noopener noreferrer">info@claudisdeveloper.com</a></div>
                    <div><small>TELEFON</small><a href="tel:+4915678223083" target="_blank" rel="noopener noreferrer">+49 156 7822 3083</a></div>
                    <div><small>{text.location}</small><p>Duisburg, DE</p></div>
                  </div>
                </div>
                <a className="privacy-card reveal" href={pagePath('datenschutz', language)} target="_blank" rel="noopener noreferrer">
                  <small>WEITERLESEN // PRIVACY</small>
                  <strong>{text.privacyTitle}</strong>
                  <p>{text.privacyDescription}</p>
                </a>
              </aside>
            </div>
          </section>
        ) : (
          <section className="page-width legal-page privacy-page">
            <a className="back-link" href={pagePath('home', language)} target="_blank" rel="noopener noreferrer"><Icon>arrow_back</Icon>{text.backOverview}</a>
            <header className="legal-header privacy-header">
              <div className="privacy-header-meta">
                <span className="privacy-badge"><b />{text.privacyBadge}</span>
                <span>{text.legalUpdated}</span>
              </div>
              <h1>{text.privacy}</h1>
              <p>{text.privacySubtitle}</p>
              <Divider />
            </header>
            <div className="privacy-layout">
              <aside className="privacy-toc">
                <nav className="reveal" aria-label={text.tocTitle}>
                  <span>{text.tocTitle}</span>
                  <a href="#p1">01 // {language === 'de' ? 'Verantwortlicher' : 'Controller'}</a>
                  <a href="#p2">02 // {language === 'de' ? 'Hosting & Server-Logs' : 'Hosting & Server Logs'}</a>
                  <a href="#p6">03 // Google Fonts &amp; Icons</a>
                  <a href="#p3">04 // {language === 'de' ? 'Kontaktaufnahme per E-Mail' : 'Email Contact'}</a>
                  <a href="#p4">05 // {language === 'de' ? 'Mobile Apps & eigene Domains' : 'Mobile Apps & Domains'}</a>
                  <a href="#p5">06 // {language === 'de' ? 'Ihre Rechte (DSGVO)' : 'Your Rights (GDPR)'}</a>
                </nav>
                <a className="privacy-card imprint-route reveal" href={pagePath('impressum', language)} target="_blank" rel="noopener noreferrer">
                  <small>RECHTLICHES // IMPRINT</small>
                  <strong>{text.toImprint}</strong>
                  <p>{text.toImprintDescription}</p>
                </a>
              </aside>
              <div className="privacy-main">
                <article id="p1" className="privacy-card-section reveal">
                  <header><small>01 // {language === 'de' ? 'VERANTWORTLICHER' : 'CONTROLLER'}</small><h2>{text.privacyP1Title}</h2></header>
                  <p>{text.privacyP1Body}</p>
                </article>
                <article id="p2" className="privacy-card-section reveal">
                  <header><small>02 // HOSTING &amp; SERVER-LOGS</small><h2>{text.privacyP2Title}</h2></header>
                  <div><p>{text.privacyP2P1}</p><p>{text.privacyP2P2}</p><p><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">{text.privacyFirebaseLink}</a></p></div>
                </article>
                <article id="p6" className="privacy-card-section reveal">
                  <header><small>03 // GOOGLE FONTS</small><h2>{text.privacyFontsTitle}</h2></header>
                  <div><p>{text.privacyFontsBody}</p><p><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">{text.privacyGoogleLink}</a></p></div>
                </article>
                <article id="p3" className="privacy-card-section reveal">
                  <header><small>04 // {language === 'de' ? 'KOMMUNIKATION' : 'COMMUNICATION'}</small><h2>{text.privacyP3Title}</h2></header>
                  <p>{text.privacyP3Body}</p>
                </article>
                <article id="p4" className="privacy-card-section reveal">
                  <header><small>05 // {language === 'de' ? 'PRODUKTE' : 'PRODUCTS'}</small><h2>{text.privacyP4Title}</h2></header>
                  <p>{text.privacyP4Body}</p>
                </article>
                <article id="p5" className="privacy-card-section reveal">
                  <header><small>06 // {language === 'de' ? 'BETROFFENENRECHTE' : 'YOUR RIGHTS'}</small><h2>{text.privacyP5Title}</h2></header>
                  <ul>{text.privacyRights.map(right => <li key={right}>{right}</li>)}</ul>
                </article>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer page-width">
        <Divider />
        <div className="footer-inner">
          <div className="footer-brand"><img className="brand-logo footer-logo" src="/logo.png" alt="" width="768" height="768" /><span>© {new Date().getFullYear()} Claudi&apos;s Developer · Christian Smierzchalski</span></div>
          <div className="footer-links">
            <a href="mailto:info@claudisdeveloper.com" target="_blank" rel="noopener noreferrer">Email</a>
            <a href="https://www.instagram.com/claudisdeveloper/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={pagePath('impressum', language)} target="_blank" rel="noopener noreferrer">{text.imprint}</a>
            <a href={pagePath('datenschutz', language)} target="_blank" rel="noopener noreferrer">{text.privacy}</a>
          </div>
        </div>
      </footer>
    </>
  )
}
