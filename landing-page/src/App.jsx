import { useState } from 'react'
import './App.css'

const REPO = 'https://github.com/Ecila-01/DripCheck_MOBILE'
const APK = `${REPO}/releases/download/v1.0.0/Dripcheck.v1.0.0.apk`
const RELEASE = `${REPO}/releases/latest`
const MEDIA = 'https://res.cloudinary.com/dmwhbhssm/image/upload'

const screens = [
  {
    label: 'Your closet',
    title: 'Your saved clothes, in view.',
    description: 'Keep your pieces together and find them by category when you need them.',
    image: `${MEDIA}/c_crop,w_680,h_1500,x_2250,y_50/f_auto,q_auto,pg_6/dripcheck_cxycop.jpg`,
    alt: 'DripCheck closet showing saved clothing and category filters',
  },
  {
    label: 'Add a piece',
    title: 'Give each piece its place.',
    description: 'Save an item with a photo, name, category and the details you want to remember.',
    image: `${MEDIA}/c_crop,w_680,h_1500,x_1540,y_50/f_auto,q_auto,pg_6/dripcheck_cxycop.jpg`,
    alt: 'DripCheck form for adding a clothing item',
  },
  {
    label: 'Trend feed',
    title: 'Find your next outfit idea.',
    description: 'Browse the trend feed when you want a little inspiration.',
    image: `${MEDIA}/c_crop,w_720,h_1510,x_1930,y_80/f_auto,q_auto,pg_7/dripcheck_cxycop.jpg`,
    alt: 'DripCheck trend feed displaying outfit posts',
  },
]

function Arrow() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function ArrowDiagonal() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M9 5h10v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function App() {
  const [active, setActive] = useState(0)
  const [slide, setSlide] = useState(0)
  const screen = screens[active]
  const selectScreen = (index) => {
    setActive(index)
    document.getElementById(`screen-tab-${index}`)?.focus()
  }

  return (
    <div className="site" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header">
        <a className="brand" href="#top" aria-label="DripCheck home"><img src="/DripCheckLogo.png" alt="DripCheck" /><span>dripcheck<span className="brand-period">.</span></span></a>
        <nav className="nav" aria-label="Main navigation"><a href="#features">How it works</a><a href="#screens">Inside the app</a><a href="#project">The project</a></nav>
        <a className="header-download" href={APK}>Download APK <ArrowDiagonal /></a>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">GET DRESSED<br />WITH WHAT<br /><span>YOU OWN.</span></h1>
            <p className="hero-description">Your clothes, all in one place. Add your pieces, find what you need and browse ideas for what to wear next.</p>
            <div className="hero-actions"><a className="button button-ink" href={APK}>Download the Android APK <ArrowDiagonal /></a><a className="text-link" href="#project">View the project <Arrow /></a></div>
            <p className="hero-note">Android version 1.0.0 is hosted on GitHub Releases.</p>
          </div>
          <div className="hero-visual">
            <div className="hero-visual-heading" aria-hidden="true"><span>YOUR WARDROBE</span><span>IN YOUR POCKET</span></div>
            <div className="hero-image hero-image-back" aria-hidden="true"><img src={screens[2].image} alt="" /></div>
            <div className="hero-image hero-image-front"><img src={screens[0].image} alt={screens[0].alt} fetchPriority="high" /></div>
            <div className="hero-visual-footer" aria-hidden="true"><span>DRIPCHECK</span><span>ANDROID APP</span></div>
          </div>
        </section>

        <section className="features section-wrap" id="features" aria-labelledby="features-title">
          <div className="features-heading"><h2 id="features-title">More of your closet.<br /><em>Less searching.</em></h2><p>DripCheck brings the pieces you already own into a closet you can browse from your phone.</p></div>
          <div className="feature-list">
            <article><div><h3>Add your clothes</h3><p>Save an item with a photo, category and details that help you recognize it later.</p></div><ArrowDiagonal /></article>
            <article><div><h3>Find a piece</h3><p>Search your closet and filter by category to get to the item you have in mind.</p></div><ArrowDiagonal /></article>
            <article><div><h3>Browse ideas</h3><p>Open the trend feed for outfit inspiration when you want to try something different.</p></div><ArrowDiagonal /></article>
          </div>
        </section>

        <section className="screens" id="screens" aria-labelledby="screens-title">
          <div className="screens-intro section-wrap"><h2 id="screens-title">Take a look<br /><em>inside.</em></h2><p>These screens come from the DripCheck project presentation. Choose a view to explore.</p></div>
          <div className="screen-explorer section-wrap">
            <div className="screen-tabs" role="tablist" aria-label="App screens">
              {screens.map((item, index) => (
                <button key={item.label} id={`screen-tab-${index}`} className={`screen-tab${active === index ? ' selected' : ''}`} type="button" role="tab" aria-selected={active === index} aria-controls="screen-panel" tabIndex={active === index ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => {
                    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return
                    event.preventDefault()
                    if (event.key === 'Home') selectScreen(0)
                    else if (event.key === 'End') selectScreen(screens.length - 1)
                    else selectScreen((index + (['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1) + screens.length) % screens.length)
                  }}>
                  <span>{item.label}</span><ArrowDiagonal />
                </button>
              ))}
            </div>
            <div className="screen-panel" id="screen-panel" role="tabpanel" aria-labelledby={`screen-tab-${active}`} tabIndex={0}>
              <div className="screen-image" key={screen.image}><img src={screen.image} alt={screen.alt} loading="lazy" /></div>
              <div className="screen-caption"><h3>{screen.title}</h3><p>{screen.description}</p></div>
            </div>
          </div>
        </section>

        <section className="project section-wrap" id="project" aria-labelledby="project-title">
          <div className="project-heading"><div><h2 id="project-title">See how<br /><em>it was built.</em></h2><p>Browse the original eight-page presentation of the idea, features and app screens.</p></div><a className="text-link" href={REPO} target="_blank" rel="noreferrer">View the source code <ArrowDiagonal /></a></div>
          <div className="presentation"><img src={`${MEDIA}/f_auto,q_auto,pg_${slide + 2}/dripcheck_cxycop.jpg`} alt={`DripCheck project presentation, page ${slide + 1} of 8`} loading="lazy" /></div>
          <div className="presentation-controls"><span>Project walkthrough <strong>{slide + 1} / 8</strong></span><div><button type="button" onClick={() => setSlide((value) => Math.max(0, value - 1))} disabled={slide === 0} aria-label="Previous presentation page"><Arrow /></button><button type="button" onClick={() => setSlide((value) => Math.min(7, value + 1))} disabled={slide === 7} aria-label="Next presentation page"><Arrow /></button></div></div>
        </section>

        <section className="download" id="download" aria-labelledby="download-title">
          <div className="download-content section-wrap">
            <div className="download-copy"><h2 id="download-title">YOUR CLOSET<br />GOES WITH YOU.</h2><p>Download DripCheck for Android and start adding the pieces you own.</p><a className="button button-light" href={APK}>Download version 1.0.0 <ArrowDiagonal /></a><p className="download-note">The APK is hosted on GitHub. Android may ask you to allow installation from your browser.</p></div>
            <div className="download-details"><a href={RELEASE} target="_blank" rel="noreferrer"><span>View release details</span><ArrowDiagonal /></a><a href={REPO} target="_blank" rel="noreferrer"><span>Explore the GitHub repository</span><ArrowDiagonal /></a><p>Built with React Native and Node.js. Clothing photos use Cloudinary, and email codes help verify accounts.</p></div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand footer-brand" href="#top" aria-label="DripCheck home"><img src="/DripCheckLogo.png" alt="DripCheck" /><span>dripcheck<span className="brand-period">.</span></span></a><div className="footer-links"><a href={REPO} target="_blank" rel="noreferrer">GitHub</a><a href={RELEASE} target="_blank" rel="noreferrer">Releases</a><a href="https://wifraim.dev" target="_blank" rel="noreferrer">Built by Wifraim</a></div><p>© {new Date().getFullYear()} DripCheck</p></footer>
    </div>
  )
}

export default App
