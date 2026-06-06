import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: WinzerMarketplace,
})

function ShieldIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M24 4L6 12v14c0 10.5 7.8 20.3 18 22.7C34.2 46.3 42 36.5 42 26V12L24 4z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M24 4L6 12v14c0 10.5 7.8 20.3 18 22.7C34.2 46.3 42 36.5 42 26V12L24 4z"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M17 24l5 5 9-10"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="24" height="24">
      <path
        d="M12 2l2.9 6.3 6.8.6-5 4.7 1.5 6.7L12 17l-6.2 3.3 1.5-6.7L2.3 8.9l6.8-.6L12 2z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.2"
      />
    </svg>
  )
}

function UserCheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="24" height="24" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" strokeLinecap="round" />
      <circle cx="9" cy="7" r="4" />
      <path d="m16 11 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function GroupIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="24" height="24" stroke="currentColor" strokeWidth="1.5">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" strokeLinecap="round" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" />
    </svg>
  )
}

function HandshakeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="24" height="24" stroke="currentColor" strokeWidth="1.5">
      <path d="M11 17H7l-4-4 4-2 2 2 4-4 4 1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 7l-6 6-2-2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 7h4l2 2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 17h-4l-3-3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="32" height="32" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16" stroke="currentColor" strokeWidth="1.5">
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const rules = [
  {
    id: '01',
    title: 'Verification Fee',
    text: 'A one-time, non-refundable fee of <strong>$150</strong> is required to gain marketplace access. Payment must be made in cryptocurrency.',
    danger: false,
  },
  {
    id: '02',
    title: 'Post Frequency',
    text: 'A maximum of <strong>4 posts are permitted within any 12-hour window.</strong> All posts must follow the prescribed format exactly.',
    danger: false,
  },
  {
    id: '03',
    title: 'Required Mentions',
    text: 'Every post must tag <strong>@WinzerVerified</strong> and <strong>@EscrowXperteBot</strong>. Posts without these mentions will be removed without notice.',
    danger: false,
  },
  {
    id: '04',
    title: 'Disputes & Ripping',
    text: 'Any dispute involvement or ripping charge will result in <strong>permanent debarment</strong> from all services. Your username will be removed from the verified list. No refund will be issued.',
    danger: true,
  },
  {
    id: '05',
    title: 'No Refund Policy',
    text: 'There are <strong>no refunds</strong> once verification is granted, or in cases of muting or banning resulting from rule violations. All decisions are final.',
    danger: true,
  },
  {
    id: '06',
    title: 'Acceptance of Terms',
    text: 'Completing the verification process constitutes <strong>unconditional acceptance</strong> of all conditions set forth by Winzer Escrow Marketplace.',
    danger: false,
  },
]

export default function WinzerMarketplace() {
  return (
    <div className="page-wrapper">
      <div className="ambient" />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-ornament">
          <div className="ornament-line" />
          <div className="ornament-badge">Est. Verified Market</div>
          <div className="ornament-line right" />
        </div>

        <div className="hero-emblem">
          <svg viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: 'var(--gold)' }}>
            <path
              d="M45 6L10 20v22c0 18.2 14.7 34.8 35 38.8C65.3 76.8 80 60.2 80 42V20L45 6z"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="currentColor"
              fillOpacity="0.06"
            />
            <path
              d="M45 6L10 20v22c0 18.2 14.7 34.8 35 38.8C65.3 76.8 80 60.2 80 42V20L45 6z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M32 45l9 9 17-18"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1 className="hero-title">Winzer Escrow<br />Marketplace</h1>
        <p className="hero-subtitle">Verified &bull; Trusted &bull; Secured</p>
        <p className="hero-desc">
          The peer-to-peer escrow platform where only verified traders operate.
          Security by vetting. Trust by design.
        </p>

        <div className="hero-cta-row">
          <a href="#verify" className="btn-primary"><span>Get Verified</span></a>
          <a href="#rules" className="btn-secondary">Read the Rules</a>
        </div>

        <div className="hero-scroll-hint">
          <span>Scroll</span>
          <ChevronDownIcon />
        </div>
      </section>

      <div className="divider" />

      {/* ── VERIFICATION REQUIREMENTS ───────────────────── */}
      <section className="section verify-section" id="verify">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-eyebrow">Eligibility</div>
            <h2 className="section-title">Verification Requirements</h2>
          </div>

          <p className="verify-intro">
            Any <em>one</em> of the following qualifications is sufficient for verification.
          </p>

          <div className="verify-cards">
            <div className="verify-card">
              <div className="verify-card-icon">
                <StarIcon />
              </div>
              <div className="verify-card-title">Admin Vouch</div>
              <p className="verify-card-text">
                A credible endorsement from a known admin within the network.
              </p>
            </div>

            <div className="verify-card">
              <div className="verify-card-icon">
                <GroupIcon />
              </div>
              <div className="verify-card-title">Prior Verification</div>
              <p className="verify-card-text">
                Already verified status in another recognized and trusted group.
              </p>
            </div>

            <div className="verify-card">
              <div className="verify-card-icon">
                <HandshakeIcon />
              </div>
              <div className="verify-card-title">Proven Track Record</div>
              <p className="verify-card-text">
                Evidence of a recent, successful deal with confirmed counterparty.
              </p>
            </div>
          </div>

          <div className="verify-note">
            <strong>Note:</strong> Only one qualification is required. Present your proofs
            and crypto payment together when contacting support for the fastest processing.
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── FEE ─────────────────────────────────────────── */}
      <section className="section fee-section">
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <div className="section-header" style={{ marginBottom: '2rem' }}>
            <div className="section-eyebrow">Access Fee</div>
            <h2 className="section-title">One-Time Verification</h2>
          </div>

          <div className="fee-display">
            <div className="fee-amount">$150</div>
            <div className="fee-label">One-time &bull; Non-refundable &bull; Cryptocurrency only</div>
          </div>

          <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', maxWidth: '480px', margin: '0 auto', fontSize: '1rem' }}>
            Your single investment unlocks permanent marketplace access — trade freely
            within the rules with the full weight of Winzer's reputation behind each transaction.
          </p>
        </div>
      </section>

      <div className="divider" />

      {/* ── RULES ───────────────────────────────────────── */}
      <section className="section rules-section" id="rules">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-eyebrow">Conduct</div>
            <h2 className="section-title">Marketplace Rules</h2>
          </div>

          <div className="rules-list">
            {rules.map((rule) => (
              <div key={rule.id} className={`rule-item${rule.danger ? ' danger' : ''}`}>
                <div className="rule-number">{rule.id}</div>
                <div className="rule-body">
                  <div className="rule-title">{rule.title}</div>
                  <p
                    className="rule-text"
                    dangerouslySetInnerHTML={{ __html: rule.text }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── CONTACT ─────────────────────────────────────── */}
      <section className="section contact-section" id="contact">
        <div className="contact-inner">
          <div className="section-header">
            <div className="section-eyebrow">Begin</div>
            <h2 className="section-title">Ready to Get Verified?</h2>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <MessageIcon />
            </div>

            <h3 className="contact-title">Contact Support</h3>

            <p className="contact-text">
              Reach out via private message only when you are ready with
              your verification proofs and cryptocurrency.
            </p>

            <div style={{ margin: '1.5rem 0' }}>
              <span className="contact-handle">@WinzerSupport</span>
            </div>

            <p className="contact-text" style={{ fontSize: '0.9rem', marginTop: '1rem' }}>
              Tag these accounts in every marketplace post:
            </p>
            <div>
              <span className="contact-handle">@WinzerVerified</span>
              <span className="contact-handle">@EscrowXperteBot</span>
            </div>

            <div className="contact-proofs">
              Come prepared — proofs and crypto must be ready before messaging support.
              Incomplete submissions will not be processed.
            </div>

            <div className="contact-cta">
              <a href="#verify" className="btn-primary"><span>Review Requirements</span></a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────── */}
      <footer className="footer">
        <div className="footer-logo">Winzer Escrow Marketplace</div>
        <p className="footer-copy">
          By accessing this marketplace you agree to all posted terms and conditions.
        </p>
      </footer>
    </div>
  )
}
