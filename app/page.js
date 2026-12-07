import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'GMRL — Your Lifts. Your Crew. Your Story.',
  description:
    'Film your lifts, tag your PRs, and share the grind with your gym crew. Tap phones to connect, watch each other\'s stories, and keep every rep organized.',
}

const APP_STORE_URL = 'https://apps.apple.com/app/id6757939929'

/* Official-style App Store badge, drawn in code. variant: "dark" | "light" */
function AppStoreBadge({ variant = 'dark', large }) {
  return (
    <a
      href={APP_STORE_URL}
      className={`lp2-appstore ${variant === 'light' ? 'light' : ''}`}
      style={large ? { padding: '15px 28px' } : undefined}
    >
      <svg viewBox="0 0 384 512" width={large ? 27 : 22} height={large ? 27 : 22} aria-hidden="true">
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

/* Real app screenshot in a phone frame */
function Phone({ src, tilt = 0, width = 300, priority }) {
  return (
    <div
      className="lp2-phone"
      aria-hidden="true"
      style={{ width, aspectRatio: '540 / 1174', transform: `rotate(${tilt}deg)` }}
    >
      <Image src={src} alt="" fill priority={priority} sizes={`${width}px`} style={{ objectFit: 'cover' }} />
    </div>
  )
}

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

const STEPS = [
  {
    n: '01',
    title: 'Tap phones',
    body: 'Hold your phones together at the gym — that\'s the friend request. In person, mutual, no usernames, no follow spam.',
  },
  {
    n: '02',
    title: 'Film & tag',
    body: 'Capture the rep, tag the lift, mark the PR. Every clip files itself into dated sessions automatically.',
  },
  {
    n: '03',
    title: 'Watch the crew',
    body: 'Your friends\' latest lifts stream instantly as stories. Double-tap to hype. No strangers, no algorithm.',
  },
]

export default function Home() {
  const year = new Date().getFullYear()

  return (
    <main className="lp2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />

      {/* Nav — black text on yellow */}
      <nav className="lp2-nav">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--ink2)' }}>
            <Image src="/AppIcon.png" alt="GMRL" width={38} height={38} style={{ borderRadius: 10, border: '2px solid var(--ink2)' }} />
            <span className="lp-display" style={{ fontSize: 21, letterSpacing: '0.01em' }}>GMRL</span>
          </Link>
          <div style={{ display: 'flex', gap: 26, alignItems: 'center' }}>
            <Link href="#how" className="lp2-navlink">How it works</Link>
            <Link href="/blog" className="lp2-navlink">Blog</Link>
            <a href={APP_STORE_URL} className="lp2-pill">Get the app</a>
          </div>
        </div>
      </nav>

      {/* ============ HERO — yellow poster ============ */}
      <section className="lp2-hero">
        <div className="container" style={{ position: 'relative' }}>
          <h1 className="lp-display lp2-hl" aria-label="Don't train alone.">
            <span className="lp-rise lp-d1" style={{ display: 'block' }}>Don&apos;t</span>
            <span className="lp-rise lp-d2" style={{ display: 'block' }}>train</span>
            <span className="lp-rise lp-d3 lp2-hl-stroke" style={{ display: 'block' }}>alone.</span>
          </h1>

          {/* phone overlapping the headline */}
          <div className="lp2-hero-phone lp-rise lp-d3">
            <Phone src="/shot-tap2.png" tilt={5} width={310} priority />
            <Image
              src="/mascot-pr.png"
              alt=""
              width={140}
              height={140}
              style={{ position: 'absolute', bottom: -28, left: -92, transform: 'rotate(-9deg)', zIndex: 3, animation: 'lpFloat 6s ease-in-out infinite' }}
            />
            <Image
              src="/mascot-add.png"
              alt=""
              width={98}
              height={98}
              style={{ position: 'absolute', top: -40, left: -36, transform: 'rotate(-12deg)', zIndex: 3, animation: 'lpFloat 8s ease-in-out 1.2s infinite' }}
            />
          </div>

          <div className="lp2-hero-foot lp-rise lp-d4">
            <p>
              The private video diary for your gym crew. Tap phones to connect,
              film your lifts, and watch each other&apos;s PRs as stories — no
              strangers, no algorithm, just the grind.
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
              <AppStoreBadge />
              <span className="lp2-free">FREE ON iPHONE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee — black strip */}
      <div className="lp2-marquee-wrap">
        <div className="lp-marquee">
          {[0, 1].map((i) => (
            <span key={i} className="lp2-marquee-text">
              SQUAT&nbsp;·&nbsp;<b>PR&nbsp;🏆</b>&nbsp;·&nbsp;DEADLIFT&nbsp;·&nbsp;TAP&nbsp;IN&nbsp;·&nbsp;CLEAN&nbsp;&amp;&nbsp;JERK&nbsp;·&nbsp;<b>YOUR&nbsp;CREW</b>&nbsp;·&nbsp;BENCH&nbsp;·&nbsp;SNATCH&nbsp;·&nbsp;<b>GMRL</b>&nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ============ HOW — black editorial list ============ */}
      <section id="how" className="lp2-black">
        <div className="container">
          <div className="lp2-kicker">HOW IT WORKS</div>
          <h2 className="lp-display lp2-h2">
            Three moves.<br /><span style={{ color: 'var(--yellow)' }}>That&apos;s it.</span>
          </h2>
          <div className="lp2-steps">
            {STEPS.map((s) => (
              <div key={s.n} className="lp2-steprow">
                <div className="lp-display lp2-stepnum">{s.n}</div>
                <div className="lp-display lp2-steptitle">{s.title}</div>
                <p className="lp2-stepbody">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HIGHLIGHTS — yellow, real UI crop ============ */}
      <section className="lp2-yellow">
        <div className="container lp2-split">
          <div>
            <div className="lp2-kicker ink">STRAIGHT FROM THE APP</div>
            <h2 className="lp-display lp2-h2 ink">
              Every PR becomes a highlight.
            </h2>
            <p className="lp2-body ink">
              Tag exercises, mark PRs, stack your best clips into reels — PRs,
              Leg Day, Chest, whatever you&apos;re building. The 6-month squat
              glow-up edits itself, and your whole library filters live.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 22 }}>
              {['PR 🏆', 'Squat', 'Leg Day', '+ Your own tags'].map((t) => (
                <span key={t} className="lp2-tag">{t}</span>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            <div className="lp2-uicard">
              <Image
                src="/ui-highlights.png"
                alt="GMRL highlight reels: PRs, Leg Day, Chest"
                width={1284}
                height={330}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
              <div className="lp2-uicard-label">Real screenshot · Highlights</div>
            </div>
            <div className="lp2-uicard" style={{ transform: 'rotate(-1.5deg)' }}>
              <Image
                src="/ui-crew.png"
                alt="GMRL crew list with the GMRL Mascot"
                width={1206}
                height={740}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
              <div className="lp2-uicard-label">Real screenshot · Your Crew</div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PRIVACY — black statement ============ */}
      <section className="lp2-black">
        <div className="container" style={{ textAlign: 'center', maxWidth: 820 }}>
          <div className="lp2-kicker">PRIVATE BY DESIGN</div>
          <h2 className="lp-display lp2-h2" style={{ fontSize: 'clamp(42px, 7vw, 88px)' }}>
            No public feed.<br />
            <span className="lp2-hl-stroke-w">No strangers.</span><br />
            <span style={{ color: 'var(--teal)' }}>No algorithm.</span>
          </h2>
          <p className="lp2-body" style={{ margin: '24px auto 0', maxWidth: 520 }}>
            Clips stay on your device by default and share only with friends you
            added in person. Block &amp; report built in. Delete everything, anytime.
          </p>
        </div>
      </section>

      {/* ============ FINAL CTA — yellow, real login screenshot ============ */}
      <section className="lp2-yellow lp2-cta">
        <div className="container lp2-split" style={{ alignItems: 'center' }}>
          <div>
            <h2 className="lp-display lp2-h2 ink" style={{ fontSize: 'clamp(46px, 7vw, 92px)' }}>
              Bring your crew.
            </h2>
            <p className="lp2-body ink" style={{ maxWidth: 440 }}>
              Free on iPhone. Tap in with the people you actually lift with and
              keep every rep.
            </p>
            <div style={{ marginTop: 28 }}>
              <AppStoreBadge large />
            </div>
          </div>
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <Phone src="/screenshot-login.png" tilt={-5} width={280} />
            <Image
              src="/mascot-onboarding.png"
              alt=""
              width={120}
              height={120}
              style={{ position: 'absolute', bottom: -18, right: 8, transform: 'rotate(8deg)', zIndex: 3, animation: 'lpFloat 7s ease-in-out infinite' }}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="lp2-footer">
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
