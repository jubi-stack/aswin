
import { useState } from 'react'

/* ---------- helpers ---------- */
// Image slot: shows the image from /public/images/<file>; if missing, shows a labelled placeholder.
function Slot({ file, label, className = '', alt }) {
  const [ok, setOk] = useState(true)
  return (
    <div className={`slot ${className}`}>
      {ok ? (
        <img src={`/images/${file}`} alt={alt || label} loading="lazy" onError={() => setOk(false)} />
      ) : (
        <div className="slot-empty"><span>{label}</span><small>images/{file}</small></div>
      )}
    </div>
  )
}

function Strip({ word, count = 8, dir = 'left', dark = true, className = '' }) {
  const items = Array.from({ length: count * 2 })
  return (
    <div className={`strip ${dark ? 'strip-dark' : 'strip-light'} ${className}`}>
      <div className={`strip-track ${dir}`}>
        {items.map((_, i) => <span key={i}>{word}</span>)}
      </div>
    </div>
  )
}

function Banner({ title }) {
  return (
    <section className="banner">
      <div className="banner-inner">
        <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
        <h2 className="pixel">{title}</h2>
      </div>
    </section>
  )
}

// Arrow above the name: uses /public/images/arrow.png if you add it, otherwise a hand-drawn SVG arrow.
function Arrow() {
  const [ok, setOk] = useState(true)
  if (ok) return <img className="hero-arrow" src="/images/arrow.png" alt="" onError={() => setOk(false)} />
  return (
    <svg className="hero-arrow" viewBox="0 0 60 80" fill="none" stroke="#111" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 C 44 18, 14 40, 30 68" />
      <path d="M14 54 L30 70 L44 52" />
    </svg>
  )
}

/* ---------- data ---------- */
const experience = [
  ['Dec 2025 – Present', 'Graphic Designer, DESCO Copy & Print Centre, Dubai, UAE'],
  ['2024 – Present', 'Graphic Designer & Video Editor (Freelance), India & UAE'],
  ['Apr 2024 – Oct 2025', 'Graphic Designer & Brand Manager, Vertex Blends & Associated Businesses, Kerala'],
  ['', 'Graphic Designer, Doca Home Care, Kerala (6 Months)'],
  ['', 'Multimedia Intern, Inmakes Learning Hub, Kerala (5 Months)'],
]
const skills = [['Ps', '#31A8FF', '#001E36'], ['Ai', '#FF9A00', '#330000'], ['Ae', '#9999FF', '#00005B'], ['Pr', '#9999FF', '#00005B']]
const slider = [1, 2, 3, 4, 5]
const grid = Array.from({ length: 9 }, (_, i) => i + 1)
const sports = [1, 2, 3, 4, 5, 6]
const prompt =
  'Using the exact pose, composition, camera angle, and lighting of the attached photo, replace the man with a hyper-realistic, human-sized anthropomorphic black ant standing upright on two hind legs. Keep the exact same dark navy blue zip-up bomber jacket, black over-ear headphones around its neck, and thin-rimmed rectangular eyeglasses on its ant head, with realistic glossy black chitin exoskeleton texture, mandibles, segmented antennae, and slender insect arms and legs. Replace the yellow dog with a hyper-realistic miniature baby African elephant walking forward in the exact same stride, wearing a black nylon chest harness attached to the same black leash held in the ant’s hand. Isolated on a pure solid white background (#FFFFFF) with soft, natural contact shadows beneath the ant’s feet and the elephant’s paws, studio commercial photography lighting, ultra-sharp focus, 8k resolution.'

/* ---------- page ---------- */
export default function App() {
  return (
    <main>
      {/* PAGE 1 — HERO */}
      <section className="hero">
        <div className="hero-photo">
          <Arrow />
          <h3 className="hero-name">Aswin Sajeev</h3>
          <img src="/images/hero.jpg" alt="Aswin Sajeev" />
        </div>
        <div className="hero-title">
          <p className="hero-sub">GRAPHIC DESIGNER/VIDEO EDITOR</p>
          <div className="hero-word">
            <h1>Portfolio</h1>
            <span className="hero-year">2026</span>
          </div>
        </div>
      </section>

      {/* PAGE 2 — ABOUT */}
      <Strip word="ABOUT" count={8} dir="left" />
      <section className="about">
        <h2 className="hello">HELLO</h2>
        <div className="about-grid">
          <div className="about-text">
            <p>Hi, I’m Aswin Sajeev.</p>
            <p>Creating clean, engaging visuals has always been how I turn ideas into something people actually notice. Whether it’s digital or print, I focus on translating real business needs into sharp, practical design.</p>
            <p>With nearly 3 years of experience across India and the UAE, I enjoy working across everything from brand identity, social media creatives, and packaging to photo editing, basic shoots, video editing, and motion graphics.</p>
            <p>Right now, I’m based in Dubai working in a fast-paced print and design environment—handling artwork preparation, client revisions, and print production while taking on freelance design and video projects.</p>
          </div>
          <div className="about-side">
            <h3 className="mini">SKILLS</h3>
            <div className="skills">
              {skills.map(([t, c, bg]) => (
                <span key={t} className="skill" style={{ color: c, background: bg, borderColor: c }}>{t}</span>
              ))}
            </div>
            <h3 className="mini">EXPERIENCE</h3>
            <ul className="exp">
              {experience.map(([d, t], i) => (
                <li key={i}>{d && <b>{d}</b>}<span>{t}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PAGE 3 — MARQUEE (moves to the right) */}
      <div className="band">
        <div className="band-track right">
          {Array.from({ length: 6 }).map((_, i) => <span key={i}>GRAPHIC DESIGNER - VIDEO EDITOR</span>)}
        </div>
      </div>

      {/* PAGE 4 — BRAND IDENTITY */}
      <Banner title="BRAND IDENTITY" />
      <Strip word="BRANDING" count={5} dir="left" />
      <section className="brand">
        <Slot file="pixel-logo.png" label="Pixel Concepts logo" className="brand-logo" />
        <div className="brand-row">
          <div className="palette">
            <div style={{ background: '#FF5722', color: '#fff' }}><b>Electric Orange</b><small>#FF5722</small></div>
            <div style={{ background: '#120826', color: '#fff' }}><b>Midnight Slate</b><small>#120826</small></div>
            <div style={{ background: '#FFFFFF', color: '#120826', border: '1px solid #ddd' }}><b>Pure White</b><small>#FFFFFF</small></div>
          </div>
          <div className="font-card"><span>MONTSERRAT</span><b>Aa</b></div>
        </div>
        <div className="grid4">
          {[1, 2, 3, 4].map(n => <Slot key={n} file={`brand-mockup-${n}.jpg`} label={`Mockup ${n}`} className="sq" />)}
        </div>
        <div className="grid2">
          {[1, 2, 3, 4].map(n => <Slot key={n} file={`brand-post-${n}.jpg`} label={`Social post ${n}`} className="sq" />)}
        </div>
      </section>

      {/* PAGE 5 — POSTERS */}
      <Strip word="POSTERS" count={7} dir="left" />
      <Banner title="POSTERS" />
      <section className="slider">
        <div className="slider-track">
          {[...slider, ...slider].map((n, i) => (
            <Slot key={i} file={`slide-${n}.jpg`} label={`Poster ${n}`} className="slide" />
          ))}
        </div>
      </section>
      <section className="grid3">
        {grid.map(n => <Slot key={n} file={`poster-${String(n).padStart(2, '0')}.jpg`} label={`Poster ${n}`} className="poster" />)}
      </section>

      {/* PAGE 6 — REAL ESTATE */}
      <Strip word="Real Estate" count={6} dir="left" dark={false} className="strip-serif" />
      <section className="estate">
        <div className="grid2 big">
          <Slot file="estate-1.jpg" label="Real estate poster 1" className="portrait" />
          <Slot file="estate-2.jpg" label="Real estate poster 2" className="portrait" />
        </div>
        <div className="grid2 mid">
          <Slot file="estate-3.jpg" label="Instagram post 1" className="sq" />
          <Slot file="estate-4.jpg" label="Instagram post 2" className="sq" />
        </div>
        <div className="billboard">
          <h3 className="marker">BILL BOARD</h3>
          <Slot file="billboard.jpg" label="Billboard" className="wide" />
        </div>
      </section>

      {/* PAGE 7 — AI PROCESS */}
      <section className="ai">
        <div className="ai-top">
          <figure><figcaption>FINAL OUT</figcaption><Slot file="ai-final.jpg" label="Final out" className="sq" /></figure>
          <figure><figcaption>REFERENCE</figcaption><Slot file="ai-reference.jpg" label="Reference" className="sq" /></figure>
          <figure><figcaption>AI GENERATED</figcaption><Slot file="ai-generated.jpg" label="AI generated" className="sq" /></figure>
        </div>
        <p className="prompt"><b>PROMPT</b> - {prompt}</p>
      </section>

      {/* PAGE 8 — SPORTS */}
      <Strip word="SPORTS" count={7} dir="left" />
      <section className="grid3 sports">
        {sports.map(n => <Slot key={n} file={`sports-${n}.jpg`} label={`Sports ${n}`} className="poster" />)}
      </section>
    </main>
  )
}
