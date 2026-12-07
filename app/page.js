import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'GMRL — Your Lifts. Your Crew. Your Story.',
  description:
    'Film your lifts, tag your PRs, and share the grind with your gym crew. Tap phones to connect, watch each other\'s stories, and keep every rep organized.',
}

const APP_STORE_URL = 'https://apps.apple.com/app/id6757939929'

/* ---------- Shared pieces ---------- */

/* Official-style App Store badge, drawn in code */
function AppStoreBadge({ large }) {
  return (
    <a href={APP_STORE_URL} className="lp-appstore" style={large ? { padding: '14px 26px' } : undefined}>
      <svg viewBox="0 0 384 512" width={large ? 26 : 22} height={large ? 26 : 22} aria-hidden="true">
        <path
          fill="currentColor"
          d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
        />
      </svg>
      <span>
        <small>Download on the</small>
        App Store
      </span>
    </a>
  )
}

function StoryRing({ color, size = 52, children, pulse }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        padding: 3,
        background: `linear-gradient(135deg, ${color}, ${color}88)`,
        animation: pulse ? 'lpPulse 2.6s ease-in-out infinite' : 'none',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          background: '#1C1C1E',
          border: '2px solid #0B0B0C',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  )
}

/* A fake vertical video card: gradient "footage" + duration badge */
function ClipCard({ hue1, hue2, duration, label, pr, width = 150 }) {
  return (
    <div
      style={{
        position: 'relative',
        borderRadius: 14,
        overflow: 'hidden',
        width,
        flexShrink: 0,
        aspectRatio: '9 / 13',
        background: `linear-gradient(160deg, ${hue1}, ${hue2} 70%, #0a0a0a)`,
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <svg viewBox="0 0 100 140" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <ellipse cx="50" cy="128" rx="34" ry="6" fill="rgba(0,0,0,0.35)" />
        <rect x="14" y="78" width="72" height="5" rx="2.5" fill="rgba(255,255,255,0.75)" />
        <circle cx="18" cy="80" r="9" fill="rgba(20,20,20,0.9)" />
        <circle cx="82" cy="80" r="9" fill="rgba(20,20,20,0.9)" />
        <circle cx="50" cy="58" r="8" fill="rgba(255,255,255,0.85)" />
        <path d="M50 66 q-10 6 -12 22 l6 30 h12 l6 -30 q-2 -16 -12 -22z" fill="rgba(255,255,255,0.7)" />
      </svg>
      <span
        style={{
          position: 'absolute',
          top: 8,
          right: 8,
          fontSize: 10,
          fontWeight: 700,
          padding: '3px 7px',
          borderRadius: 6,
          background: 'rgba(0,0,0,0.65)',
        }}
      >
        {duration}
      </span>
      <span
        style={{
          position: 'absolute',
          left: 8,
          bottom: 8,
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: '0.08em',
          color: pr ? 'var(--yellow)' : 'rgba(255,255,255,0.85)',
        }}
      >
        {label} {pr ? '🏆' : ''}
      </span>
    </div>
  )
}

/* The hero phone: real tap-ceremony screenshot */
function HeroPhone() {
  return (
    <div
      className="lp-phone"
      aria-hidden="true"
      style={{ height: 'auto', aspectRatio: '540 / 1174', position: 'relative' }}
    >
      <Image src="/shot-tap.png" alt="" fill priority sizes="300px" style={{ objectFit: 'cover' }} />
    </div>
  )
}

/* Mini player mock for the streaming row */
function PlayerMock() {
  return (
    <div
      style={{
        position: 'relative',
        borderRadius: 22,
        overflow: 'hidden',
        aspectRatio: '9 / 12',
        width: 'min(250px, 70vw)',
        background: 'linear-gradient(165deg, #2b3450, #131722 70%, #0a0a0a)',
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
      }}
    >
      <div style={{ position: 'absolute', top: 12, left: 12, right: 12, display: 'flex', gap: 4 }}>
        <div style={{ flex: 1, height: 3, borderRadius: 2, background: '#fff' }} />
        <div style={{ flex: 1, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.3)', overflow: 'hidden' }}>
          <div style={{ height: '100%', background: '#fff', animation: 'lpFill 3s ease-in-out infinite alternate' }} />
        </div>
        <div style={{ flex: 1, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.3)' }} />
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 58,
          animation: 'lpHeart 2.8s ease-in-out infinite',
        }}
      >
        🤍
      </div>
      <span style={{ position: 'absolute', bottom: 12, left: 14, fontSize: 12, fontWeight: 700 }}>
        DEADLIFT <span style={{ color: 'var(--yellow)' }}>🏆 PR</span>
      </span>
    </div>
  )
}

/* ---------- Page ---------- */

const appJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['SoftwareApplication', 'MobileApplication'],
  name: 'Gym Reel (GMRL)',
  operatingSystem: 'iOS',
  applicationCategory: 'HealthApplication',
  description:
    'Film your lifts, tag your PRs, and share the grind with your gym crew. Organize workout videos into dated sessions with exercise tagging and PR tracking.',
  url: 'https://gmrl.app',
  installUrl: APP_STORE_URL,
  downloadUrl: APP_STORE_URL,
  image: 'https://gmrl.app/AppIcon.png',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Organization', name: 'GMRL', url: 'https://gmrl.app' },
}

const CLIPS = [
  { hue1: '#35433f', hue2: '#101614', duration: '0:19', label: 'BACK SQUAT 225', pr: true },
  { hue1: '#423a2a', hue2: '#161310', duration: '0:31', label: 'DEADLIFT ×3' },
  { hue1: '#2b3450', hue2: '#10121c', duration: '0:12', label: 'POWER CLEAN' },
  { hue1: '#463030', hue2: '#171010', duration: '0:24', label: 'BENCH 185', pr: true },
  { hue1: '#2f4238', hue2: '#0f1512', duration: '0:16', label: 'SNATCH WORK' },
  { hue1: '#3d3550', hue2: '#13101c', duration: '0:21', label: 'FRONT SQUAT' },
  { hue1: '#50452b', hue2: '#1b1710', duration: '0:27', label: 'OHP ×5' },
  { hue1: '#2b4550', hue2: '#0f171c', duration: '0:14', label: 'CLEAN & JERK', pr: true },
]

const STEPS = [
  {
    n: '01',
    title: 'Tap phones',
    body: 'Hold your phones together at the gym. That\'s the friend request — in person, verified, no usernames.',
    color: 'var(--teal)',
  },
  {
    n: '02',
    title: 'Film & tag',
    body: 'Capture the rep, tag the exercise, mark the PR. Every clip files itself into dated sessions.',
    color: 'var(--yellow)',
  },
  {
    n: '03',
    title: 'Watch the crew',
    body: 'Your friends\' latest lifts stream instantly as stories. Double-tap to hype. No strangers, no algorithm.',
    color: '#fff',
  },
]

export default function Home() {
  const year = new Date().getFullYear()

  return (
    <main className="lp">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
      <div className="lp-grain" />

      {/* Nav */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          padding: '14px 24px',
          background: 'rgba(5,5,5,0.72)',
          backdropFilter: 'blur(18px)',
          borderBottom: '1px solid var(--border)',
          zIndex: 100,
        }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Image src="/AppIcon.png" alt="GMRL" width={36} height={36} style={{ borderRadius: 9 }} />
            <span className="lp-display" style={{ fontSize: 20, letterSpacing: '-0.02em' }}>GMRL</span>
          </Link>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            <Link href="#how" className="lp-navlink">How it works</Link>
            <Link href="#features" className="lp-navlink">Features</Link>
            <Link href="/blog" className="lp-navlink">Blog</Link>
            <a href={APP_STORE_URL} className="lp-btn lp-btn-yellow" style={{ padding: '10px 20px', fontSize: 14 }}>
              Get the app
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ position: 'relative', padding: '150px 24px 30px', zIndex: 2 }}>
        <div
          className="container lp-hero-grid"
          style={{ display: 'flex', alignItems: 'center', gap: 60, flexWrap: 'wrap', justifyContent: 'space-between' }}
        >
          <div style={{ flex: 1, minWidth: 300, maxWidth: 580 }}>
            <div className="lp-rise lp-chip teal" style={{ marginBottom: 22 }}>
              ● NOW ON iOS — v1.3
            </div>
            <h1
              className="lp-display lp-rise lp-d1"
              style={{
                fontSize: 'clamp(54px, 9vw, 104px)',
                lineHeight: 0.96,
                letterSpacing: '-0.025em',
                textTransform: 'uppercase',
              }}
            >
              Film the rep.
              <br />
              <span style={{ color: 'var(--yellow)' }}>Tap the crew.</span>
              <br />
              <span style={{ color: 'transparent', WebkitTextStroke: '2px rgba(255,255,255,0.85)' }}>
                Share the grind.
              </span>
            </h1>
            <p
              className="lp-rise lp-d2"
              style={{ color: 'var(--text-secondary)', fontSize: 18, lineHeight: 1.6, margin: '26px 0 32px', maxWidth: 470 }}
            >
              GMRL is the private video diary for your gym crew. Tap phones with your
              gym friends to connect, then watch each other&apos;s lifts as stories —
              no strangers, no algorithm, just the grind.
            </p>
            <div className="lp-rise lp-d3" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
              <AppStoreBadge />
              <Link href="#how" className="lp-btn lp-btn-ghost">See how it works</Link>
            </div>
            <div className="lp-rise lp-d4" style={{ display: 'flex', gap: 18, marginTop: 26, flexWrap: 'wrap' }}>
              {['Free on iPhone', 'No public feed', 'Private by design'].map((t) => (
                <span key={t} style={{ fontSize: 13, color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ color: 'var(--teal)' }}>✓</span> {t}
                </span>
              ))}
            </div>
          </div>

          <div
            className="lp-rise lp-d3"
            style={{ position: 'relative', ['--tilt']: '3deg', animation: 'lpRise 0.7s cubic-bezier(0.22,1,0.36,1) 0.3s both' }}
          >
            <div style={{ animation: 'lpFloat 7s ease-in-out infinite', ['--tilt']: '3deg' }}>
              <HeroPhone />
            </div>
            {/* floating mascot stickers (Duolingo-style) */}
            <Image
              src="/mascot-pr.png"
              alt=""
              width={132}
              height={132}
              style={{ position: 'absolute', bottom: -30, left: -96, zIndex: 3, transform: 'rotate(-8deg)', animation: 'lpFloat 6s ease-in-out 0.8s infinite' }}
            />
            <Image
              src="/mascot-add.png"
              alt=""
              width={92}
              height={92}
              style={{ position: 'absolute', top: -34, left: -54, zIndex: 3, transform: 'rotate(-10deg)', animation: 'lpFloat 8s ease-in-out 1.6s infinite' }}
            />
            {/* glow */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '-10% -20%',
                zIndex: 0,
                background: 'radial-gradient(45% 40% at 55% 45%, rgba(53,196,165,0.22), transparent 70%)',
                filter: 'blur(10px)',
                pointerEvents: 'none',
              }}
            />
          </div>
        </div>
      </section>

      {/* Clip strip (Partiful-style media marquee) */}
      <div style={{ position: 'relative', zIndex: 2, padding: '34px 0 10px', overflow: 'hidden' }}>
        <div className="lp-marquee" style={{ animationDuration: '46s' }}>
          {[0, 1].map((i) => (
            <div key={i} style={{ display: 'flex', gap: 14, paddingRight: 14 }} aria-hidden={i === 1}>
              {CLIPS.map((c) => (
                <ClipCard key={`${i}-${c.label}`} {...c} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Text marquee divider */}
      <div style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', overflow: 'hidden', position: 'relative', zIndex: 2, marginTop: 30 }}>
        <div className="lp-marquee">
          {[0, 1].map((i) => (
            <span key={i}>
              SQUAT&nbsp;·&nbsp;<b>PR&nbsp;🏆</b>&nbsp;·&nbsp;DEADLIFT&nbsp;·&nbsp;TAP&nbsp;IN&nbsp;·&nbsp;CLEAN&nbsp;&amp;&nbsp;JERK&nbsp;·&nbsp;<b>YOUR&nbsp;CREW</b>&nbsp;·&nbsp;BENCH&nbsp;·&nbsp;SNATCH&nbsp;·&nbsp;<b>GMRL</b>&nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* How it works — 3 steps */}
      <section id="how" style={{ position: 'relative', zIndex: 2, padding: '90px 24px 40px' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, flexWrap: 'wrap', marginBottom: 44 }}>
            <h2
              className="lp-display"
              style={{ fontSize: 'clamp(34px, 5vw, 56px)', letterSpacing: '-0.02em', textTransform: 'uppercase' }}
            >
              Three moves. <span style={{ color: 'var(--teal)' }}>That&apos;s it.</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
            {STEPS.map((s) => (
              <div key={s.n} className="lp-card lp-step">
                <div className="lp-display lp-step-n" style={{ color: s.color }}>{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature row 1 — tap to connect (visual left, copy right) */}
      <section id="features" style={{ position: 'relative', zIndex: 2, padding: '60px 24px' }}>
        <div className="container lp-featrow">
          <div className="lp-featvis">
            <div style={{ position: 'relative', width: 180, height: 180, margin: '0 auto' }}>
              {[0, 0.7, 1.4].map((d) => (
                <div
                  key={d}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '50%',
                    border: '2px solid var(--teal)',
                    animation: `lpRipple 2.4s ease-out ${d}s infinite`,
                  }}
                />
              ))}
              <div
                style={{
                  position: 'absolute',
                  inset: 28,
                  borderRadius: '50%',
                  background: 'var(--teal)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#04110d',
                  fontSize: 34,
                  boxShadow: '0 20px 60px rgba(53,196,165,0.35)',
                }}
              >
                )))
              </div>
              <Image
                src="/mascot-onboarding.png"
                alt=""
                width={120}
                height={120}
                style={{ position: 'absolute', right: -74, bottom: -34, transform: 'rotate(6deg)' }}
              />
            </div>
          </div>
          <div className="lp-featcopy">
            <span className="lp-chip teal" style={{ marginBottom: 16 }}>THE TAP CEREMONY</span>
            <h2 className="lp-display" style={{ fontSize: 'clamp(30px, 4vw, 46px)', textTransform: 'uppercase', letterSpacing: '-0.015em', lineHeight: 1.04 }}>
              Tap phones. That&apos;s the friend request.
            </h2>
            <p>
              No usernames, no follow spam, no strangers sliding in. Hold your phones
              together at the gym and you&apos;re crew — a real-life handshake,
              verified in person. Block &amp; report are built in, just in case.
            </p>
            <div style={{ display: 'flex', gap: 8, marginTop: 18, flexWrap: 'wrap' }}>
              <span className="lp-chip teal">In person only</span>
              <span className="lp-chip">Mutual by design</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature row 2 — instant streaming (copy left, visual right) */}
      <section style={{ position: 'relative', zIndex: 2, padding: '60px 24px' }}>
        <div className="container lp-featrow lp-featrow-flip">
          <div className="lp-featcopy">
            <span className="lp-chip" style={{ marginBottom: 16, background: 'var(--yellow-dim)', color: 'var(--yellow)', borderColor: 'rgba(245,200,66,0.35)' }}>
              STORIES THAT STREAM
            </span>
            <h2 className="lp-display" style={{ fontSize: 'clamp(30px, 4vw, 46px)', textTransform: 'uppercase', letterSpacing: '-0.015em', lineHeight: 1.04 }}>
              Plays instantly. Like, instantly.
            </h2>
            <p>
              Your crew&apos;s clips stream the moment you tap — no downloads, no
              spinners. Segments auto-advance like stories, and a double-tap sends
              the love straight to their PR.
            </p>
            <div style={{ display: 'flex', gap: 14, marginTop: 22 }}>
              <StoryRing color="var(--teal)" size={54} pulse>
                <svg viewBox="0 0 40 40" width="40" height="40">
                  <circle cx="20" cy="14" r="7" fill="#E8907A" />
                  <path d="M7 35 q13 -15 26 0z" fill="#E8907A" />
                </svg>
              </StoryRing>
              <StoryRing color="var(--yellow)" size={54}>
                <span style={{ fontSize: 18, lineHeight: 1 }}>🏋️</span>
              </StoryRing>
              <StoryRing color="var(--yellow)" size={54}>
                <span style={{ fontSize: 19 }}>🔥</span>
              </StoryRing>
            </div>
          </div>
          <div className="lp-featvis">
            <PlayerMock />
          </div>
        </div>
      </section>

      {/* Smaller feature grid */}
      <section style={{ position: 'relative', zIndex: 2, padding: '40px 24px 90px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
            <div className="lp-card">
              <h3>Every PR, findable in seconds</h3>
              <p>Tag exercises, mark PRs, add your own custom tags — then filter your whole library live.</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 18 }}>
                <span className="lp-chip on">PR 🏆</span>
                <span className="lp-chip">Squat</span>
                <span className="lp-chip">Deadlift</span>
                <span className="lp-chip teal">+ Add &quot;Sled Push&quot;</span>
              </div>
            </div>
            <div className="lp-card">
              <h3>Highlight reels</h3>
              <p>Stack your best clips into collections — the 6-month squat glow-up edits itself.</p>
              <div style={{ display: 'flex', gap: 14, marginTop: 18, alignItems: 'center' }}>
                {['SQUAT', 'OLY', 'PRs'].map((n, i) => (
                  <div key={n} style={{ textAlign: 'center' }}>
                    <StoryRing color={i === 1 ? 'var(--teal)' : 'var(--yellow)'} size={54}>
                      <span style={{ fontSize: 16 }}>{['🦵', '🏋️', '🏆'][i]}</span>
                    </StoryRing>
                    <div style={{ fontSize: 10, fontWeight: 700, marginTop: 6, color: 'var(--text-secondary)' }}>{n}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lp-card">
              <h3>No public feed. Ever.</h3>
              <p>
                Clips stay on your device by default. Share only with mutually-added
                friends. Optional encrypted cloud backup. Delete everything anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA (Railway-style centered) */}
      <section style={{ position: 'relative', zIndex: 2, padding: '30px 24px 120px', textAlign: 'center' }}>
        <div className="container" style={{ position: 'relative' }}>
          <Image
            src="/GMRLLogoMascot.png"
            alt="GMRL mascot"
            width={150}
            height={150}
            style={{ margin: '0 auto 6px', animation: 'lpFloat 6s ease-in-out infinite' }}
          />
          <div className="lp-chip teal" style={{ marginBottom: 20 }}>● Free on iPhone</div>
          <h2
            className="lp-display"
            style={{ fontSize: 'clamp(40px, 7vw, 76px)', textTransform: 'uppercase', letterSpacing: '-0.02em', lineHeight: 0.98 }}
          >
            Don&apos;t train <span style={{ color: 'var(--yellow)' }}>alone</span>.
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 17, margin: '18px auto 32px', maxWidth: 420 }}>
            Bring your gym crew. Keep every rep.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <AppStoreBadge large />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ position: 'relative', zIndex: 2, borderTop: '1px solid var(--border)', padding: '36px 24px' }}>
        <div
          className="container"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Image src="/AppIcon.png" alt="GMRL" width={28} height={28} style={{ borderRadius: 7 }} />
            <span style={{ color: 'var(--text-tertiary)', fontSize: 14 }}>© {year} AskQuala</span>
          </div>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            <Link href="/privacy" style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Privacy</Link>
            <Link href="/terms" style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Terms</Link>
            <Link href="/support" style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Support</Link>
            <Link href="/help" style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Help</Link>
            <Link href="/blog" style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Blog</Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
