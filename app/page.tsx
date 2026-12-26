import styles from './page.module.css'
import MassSchedule from './MassSchedule'
import { getSchedule } from './lib/schedule'

// Re-render on the server at most every 15 minutes, so Google (and the first
// paint for visitors) always gets a real schedule in the HTML.
export const revalidate = 900

// ---------------------------------------------------------------------------
// MISSION PROGRESS — update these by hand as gifts come in, then push.
// ---------------------------------------------------------------------------
const FIRST_GOAL: number = 5000    // reached Dec 20, 2026
const RAISED: number = 5410        // total received so far, all gifts (gross amount, before Stripe fees)
const SUPPORTERS: number = 9       // people who have given, any amount, any way

// Where the money goes. GOAL is the sum of these lines, so the bar always matches the list.
// "quote" = a written quote in hand; "estimate" = our best estimate until a quote arrives.
const BUDGET: { item: string; amount: number; basis: 'quote' | 'estimate' }[] = [
  { item: 'Forming our nonprofit and applying for 501(c)(3) status', amount: 1600, basis: 'quote' },
  { item: 'Legal review of bylaws and the transfer of the site to the nonprofit', amount: 1000, basis: 'estimate' },
  { item: 'First-year state and IRS filings', amount: 250, basis: 'quote' },
  { item: 'Carrying the Mass directly from partner parishes (first year of streaming)', amount: 2400, basis: 'estimate' },
  { item: 'Building and publishing our television app', amount: 6000, basis: 'estimate' },
  { item: 'Contingency', amount: 750, basis: 'estimate' },
]
const GOAL: number = BUDGET.reduce((sum, b) => sum + b.amount, 0)

const MONTHLY_LINK = 'https://buy.stripe.com/14A6oH3Gz2V53UR66ndjO01'
const ONE_TIME_LINK = 'https://donate.stripe.com/28EeVdfphanxfDzdyPdjO00'

export default async function Home() {
  const schedule = await getSchedule()
  const pct = Math.min(100, Math.round((RAISED / GOAL) * 100))

  return (
    <main className={styles.page}>
      {/* Watermark background */}
      <div className={styles.watermark} />

      {/* Logo Banner */}
      <section className={styles.logoBanner}>
        <div className={styles.logoBannerInner}>
          <img
            src="/logo.png"
            alt="Sacred Tradition Television"
            className={styles.logo}
          />
        </div>
      </section>

      {/* Mass Hero Image */}
      <section className={styles.massHero}>
        <div className={styles.massOverlay} />
        <div className={styles.massContent}>
          <p className={styles.tagline}>A Digital Chapel for the Faithful</p>
          <p className={styles.taglineSecondary}>
            Watch live Traditional Latin Masses, Gregorian chant adoration, and
            Catholic devotions streamed daily from faithful parishes worldwide.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className={styles.mission}>
        <div className={styles.missionCard}>
          <span className={styles.missionIcon}>✠</span>
          <h2 className={styles.missionTitle}>Our Mission: Bring the Latin Mass to the Television</h2>
          <div className={styles.missionDivider} />

          <p className={styles.missionText}>
            For many of the homebound, the elderly, and the sick, opening a website
            on a phone is hard. Turning on the TV is not. We are building a Sacred
            Tradition TV channel for the living-room television, carrying the
            Traditional Latin Mass directly from partner parishes, so that the
            homebound can find the Holy Sacrifice with one button.
          </p>

          <p className={styles.missionText}>
            <strong>Our first goal is met.</strong> On December 20 we passed our first
            goal of ${FIRST_GOAL.toLocaleString()}, thanks to {SUPPORTERS} supporters,
            among them one very generous benefactor who has asked to remain
            anonymous. We are grateful beyond words. That gift lets us move up our
            next steps: forming our nonprofit and applying for 501(c)(3) status in
            January, and piloting live Mass carried directly from partner parishes.
          </p>

          <div className={styles.milestone}>
            <span className={styles.milestoneCheck}>✓</span>
            First goal of ${FIRST_GOAL.toLocaleString()} reached &middot; December 20, 2026
          </div>

          <div className={styles.progress} role="progressbar" aria-valuemin={0} aria-valuemax={GOAL} aria-valuenow={RAISED}>
            <div className={styles.progressTrack}>
              <div className={styles.progressFill} style={{ width: `${Math.max(pct, 1)}%` }} />
            </div>
            <div className={styles.progressLabels}>
              <span>${RAISED.toLocaleString()} of ${GOAL.toLocaleString()} raised</span>
              <span>{SUPPORTERS} {SUPPORTERS === 1 ? 'supporter' : 'supporters'}</span>
            </div>
          </div>

          <div className={styles.budget}>
            <h3 className={styles.budgetTitle}>Where your gift goes</h3>
            <ul className={styles.budgetList}>
              {BUDGET.map((b) => (
                <li key={b.item} className={styles.budgetRow}>
                  <span className={styles.budgetItem}>{b.item}</span>
                  <span className={styles.budgetAmount}>
                    {b.basis === 'estimate' ? '~' : ''}${b.amount.toLocaleString()}
                  </span>
                </li>
              ))}
              <li className={`${styles.budgetRow} ${styles.budgetTotal}`}>
                <span className={styles.budgetItem}>Total</span>
                <span className={styles.budgetAmount}>${GOAL.toLocaleString()}</span>
              </li>
            </ul>
            <p className={styles.budgetNote}>
              Amounts marked ~ are estimates; we will update them as quotes come in.
            </p>
          </div>

          <div className={styles.missionButtons}>
            <a href={ONE_TIME_LINK} target="_blank" rel="noopener noreferrer" className={styles.missionPrimary}>
              Make a Gift
            </a>
            <a href={MONTHLY_LINK} target="_blank" rel="noopener noreferrer" className={styles.missionSecondary}>
              Give $10 a month
            </a>
          </div>

          <p className={styles.missionNote}>
            Contributions are not tax-deductible at this time. We are forming a
            nonprofit and will apply for 501(c)(3) status in early 2027. Monthly
            gifts can be cancelled any time.
          </p>
        </div>
      </section>

      {/* Mass Schedule */}
      <section className={styles.schedule}>
        <div className={styles.sectionHeader}>
          <span className={styles.headerOrnament}>❧</span>
          <h2 className={styles.sectionTitle}>Daily Mass &amp; Devotions</h2>
          <span className={styles.headerOrnamentFlip}>❧</span>
        </div>
        <p className={styles.sectionSubtitle}>
          The Traditional Latin Mass &middot; Click any Mass to watch live
        </p>
        <p className={styles.sectionIntro}>
          Sacred Tradition TV aggregates live and recorded Traditional Latin Mass
          streams from over forty faithful Catholic parishes, religious orders,
          and seminaries around the world &mdash; including the{' '}
          <a href="/masses/sspx">SSPX</a>, <a href="/masses/fssp">FSSP</a>,{' '}
          <a href="/masses/icrss">ICRSS</a>, Canons Regular, Transalpine
          Redemptorists, and diocesan communities. Watch the Sunday Latin Mass,
          daily Mass, sung Vespers, the Holy Rosary, Eucharistic Adoration, and
          traditional devotions whenever you cannot be physically present at your
          parish.
        </p>
        <MassSchedule initialData={schedule} />
      </section>

      {/* Donation section */}
      <section className={styles.donation}>
        <div className={styles.donationCard}>
          <span className={styles.donationIcon}>✠</span>
          <h2 className={styles.donationTitle}>Support Our Mission</h2>
          <div className={styles.donationDividerLine} />
          <p className={styles.donationText}>
            Sacred Tradition TV is sustained by the generosity of the faithful. Every
            dollar goes toward broadcasting the Faith &mdash; and toward the
            channel that will bring the Latin Mass to the living-room television.
          </p>
          <div className={styles.donationButtons}>
            <a
              href={ONE_TIME_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.donateButton}
            >
              Make a Gift
            </a>
            <a
              href={MONTHLY_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.donateButtonOutline}
            >
              Give $10 a Month
            </a>
          </div>
          <p className={styles.donationNote}>
            Contributions are not tax-deductible at this time.
          </p>
        </div>
      </section>

      {/* Email signup */}
      <section className={styles.signup}>
        <p className={styles.signupText}>
          For the homebound, the isolated, and all the faithful who hunger for Tradition.
        </p>
        <p className={styles.signupCta}>
          Stay informed as we prepare to launch.
        </p>
        <a href="mailto:info@sacredtradition.tv" className={styles.emailLink}>
          info@sacredtradition.tv
        </a>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerDivider}>
          <span className={styles.footerLine} />
          <span className={styles.footerCrossIcon}>✠</span>
          <span className={styles.footerLine} />
        </div>
        <p className={styles.footerMotto}>
          <em>Ad Majorem Dei Gloriam</em>
        </p>
        <p className={styles.footerCopy}>
          &copy; 2026 Sacred Tradition TV
        </p>
      </footer>
    </main>
  )
}
