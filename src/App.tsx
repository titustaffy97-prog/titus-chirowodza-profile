export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Nav */}
      <nav className="nav">
        <span className="nav-name">TITUS CHIROWODZA</span>
        <div className="nav-links">
          <a href="#profile">Profile</a>
          <a href="#expertise">Expertise</a>
          <a href="#leadership">Leadership</a>
          <a href="#philosophy">Philosophy</a>
          <a href="#connect">Connect</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <div>
            <p className="hero-eyebrow fade-up">Commercial &amp; Procurement Leader</p>
            <h1 className="hero-name fade-up delay-1">Titus<br />Chirowodza</h1>
            <p className="hero-title fade-up delay-2">
              Strategic Sourcing · Negotiation · Stakeholder Influence · Advisory
            </p>
            <p className="hero-sectors fade-up delay-2">
              Media · Manufacturing · Medical · Construction · Luxury Automotive · Energy &amp; Utilities
            </p>
            <a
              href="https://www.linkedin.com/in/titus-chirowodza-b43254198/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta fade-up delay-3"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              Connect on LinkedIn
            </a>
          </div>
          <div className="hero-photo-wrap fade-up delay-2">
            <div className="hero-photo-glow" />
            <img
              src="/titus.jpg"
              alt="Titus Chirowodza"
              className="hero-photo"
            />
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Executive Profile */}
      <section id="profile" style={{ background: 'var(--bg)' }}>
        <div className="section">
          <p className="section-label">Executive Profile</p>
          <div className="gold-rule" />
          <div className="two-col" style={{ alignItems: 'start', gap: '3rem' }}>
            <div>
              <h2 className="section-heading">Commercially astute.<br />Strategically focused.</h2>
              <p style={{ color: 'var(--text-mid)', fontSize: '1rem', lineHeight: '1.8', marginBottom: '1.25rem' }}>
                Titus Chirowodza is a commercially astute procurement and supply chain professional, strategic negotiator and community leader with a proven track record delivering value across the media, manufacturing, medical, construction, luxury automotive, energy and utilities sectors.
              </p>
              <p style={{ color: 'var(--text-mid)', fontSize: '1rem', lineHeight: '1.8', marginBottom: '1.25rem' }}>
                He has built a career defined by commercial impact, stakeholder influence and delivery of measurable value in complex, high-pressure environments. His expertise spans end-to-end procurement, strategic sourcing, category management, supplier relationship optimisation and contract governance.
              </p>
              <p style={{ color: 'var(--text-mid)', fontSize: '1rem', lineHeight: '1.8' }}>
                Titus operates confidently within regulated, matrixed and commercially complex organisations, where success depends on influencing senior stakeholders, aligning cross-functional priorities and executing procurement strategies that directly support organisational objectives.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {[
                { label: 'Discipline', value: 'Commercial & Procurement Leadership' },
                { label: 'Focus', value: 'Strategic Sourcing · Category Management · Supplier Governance' },
                { label: 'Sectors', value: 'Media · Manufacturing · Medical · Construction · Luxury Automotive · Energy & Utilities' },
                { label: 'Approach', value: 'Procurement as a value creation and performance discipline — not a transactional function' },
                { label: 'Community', value: 'Senior Leadership, ZIMANO — UK Registered Charity No. 1214991' },
              ].map(({ label, value }) => (
                <div key={label} className="card" style={{ padding: '1.25rem 1.5rem' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.4rem' }}>{label}</div>
                  <div style={{ fontSize: '0.92rem', color: 'var(--text-mid)' }}>{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Commercial Impact */}
      <section style={{ background: 'var(--bg-card)' }}>
        <div className="section">
          <p className="section-label">Commercial Impact &amp; Delivery</p>
          <div className="gold-rule" />
          <div className="two-col">
            <div>
              <h2 className="section-heading">Delivering measurable value.</h2>
              <p style={{ color: 'var(--text-mid)', fontSize: '0.95rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                Titus approaches procurement as a value creation and performance discipline. He has consistently delivered outcomes across multi-million-pound sourcing initiatives, driving competitive tension in supplier markets, strengthening commercial terms and delivering cost efficiencies.
              </p>
              <p style={{ color: 'var(--text-mid)', fontSize: '0.95rem', lineHeight: '1.8' }}>
                His work is grounded in a clear principle: <em style={{ color: 'var(--gold-light)' }}>procurement must directly contribute to financial performance, operational efficiency and strategic delivery.</em>
              </p>
            </div>
            <ul className="bullet-list">
              {[
                'Structuring and executing competitive sourcing strategies that improve commercial position and supplier performance',
                'Leading RFQs, tenders and negotiations that optimise cost, risk and contractual protection',
                'Strengthening supplier governance frameworks to improve accountability, delivery and service quality',
                'Identifying and delivering cost optimisation opportunities without compromising operational requirements',
                'Supporting high-value procurement decisions through robust commercial analysis and stakeholder alignment',
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Core Expertise */}
      <section id="expertise" style={{ background: 'var(--bg)' }}>
        <div className="section">
          <p className="section-label">Core Expertise</p>
          <div className="gold-rule" />
          <h2 className="section-heading" style={{ marginBottom: '2.5rem' }}>Where capability meets delivery.</h2>
          <div className="expertise-grid">
            {[
              {
                title: 'Commercial & Procurement',
                chips: ['Strategic Procurement', 'Category Leadership', 'Strategic Sourcing', 'RFQs & Tendering', 'Commercial Negotiation', 'Cost Optimisation', 'Supplier Performance Management', 'Contract Governance'],
              },
              {
                title: 'Leadership & Stakeholders',
                chips: ['Senior Stakeholder Influence', 'Cross-functional Leadership', 'Strategic Planning', 'Decision-Making', 'Conflict Resolution', 'Organisational Alignment'],
              },
              {
                title: 'Delivery & Engagement',
                chips: ['Programme Leadership', 'Community & Civic Leadership', 'Partnership Development', 'Operational Coordination', 'Public Engagement', 'Cross-cultural Communication'],
              },
              {
                title: 'Advisory & Strategy',
                chips: ['Commercial Strategy', 'SOW Development', 'Pricing & Commercial Models', 'Procurement Transformation', 'Emerging Markets', 'Digital Innovation Strategy'],
              },
            ].map(({ title, chips }) => (
              <div key={title} className="expertise-card">
                <div className="expertise-card-title">{title}</div>
                <div className="chips">
                  {chips.map((c) => <span key={c} className="chip">{c}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Leadership */}
      <section id="leadership" style={{ background: 'var(--bg-card)' }}>
        <div className="section">
          <p className="section-label">Leadership &amp; Stakeholder Influence</p>
          <div className="gold-rule" />
          <div className="two-col">
            <div>
              <h2 className="section-heading">Influence without authority.</h2>
              <p style={{ color: 'var(--text-mid)', fontSize: '0.95rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                Alongside his corporate career, Titus has developed significant leadership capability through community, civic and voluntary roles. He holds senior leadership responsibilities within ZIMANO, a UK-based registered charity focused on social cohesion, cultural engagement, sport and community development.
              </p>
              <p style={{ color: 'var(--text-mid)', fontSize: '0.95rem', lineHeight: '1.8' }}>
                These responsibilities have reinforced his ability to lead in environments where success depends on influence rather than authority, and outcomes are achieved through trust, diplomacy and stakeholder alignment.
              </p>
            </div>
            <ul className="bullet-list">
              {[
                'Led governance, financial oversight and organisational planning activities',
                'Built and managed partnerships with external stakeholders and institutions',
                'Coordinated large-scale community and civic events across the United Kingdom',
                'Directed operational delivery involving logistics, communications, volunteers and multi-party coordination',
                'Strengthened organisational structure, accountability and delivery capability',
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* What Distinguishes */}
      <section style={{ background: 'var(--bg)' }}>
        <div className="section">
          <p className="section-label">What Distinguishes Him</p>
          <div className="gold-rule" />
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-heading" style={{ marginBottom: '0.75rem' }}>Operating at the intersection.</h2>
            <p style={{ color: 'var(--gold-light)', fontSize: '1.1rem', fontStyle: 'italic', fontFamily: "'Playfair Display', serif" }}>
              Commercial intelligence. Stakeholder influence. Execution discipline.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {[
              { icon: '⚙', title: 'Commercial Intelligence', desc: 'Deep analytical capability applied to procurement strategy, supplier markets and commercial risk.' },
              { icon: '🤝', title: 'Stakeholder Influence', desc: 'Proven ability to align senior stakeholders, cross-functional teams and external partners around shared outcomes.' },
              { icon: '🎯', title: 'Execution Discipline', desc: 'Consistent track record of translating commercial strategy into measurable, delivered outcomes.' },
              { icon: '🌍', title: 'Community Leadership', desc: 'Civic and voluntary leadership reinforcing the interpersonal and coordination skills that corporate roles demand.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{icon}</div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--gold-light)', marginBottom: '0.6rem', letterSpacing: '0.02em' }}>{title}</div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Philosophy */}
      <section id="philosophy" style={{ background: 'var(--bg-card)' }}>
        <div className="section">
          <p className="section-label">Leadership Philosophy</p>
          <div className="gold-rule" />
          <div style={{ maxWidth: '760px' }}>
            <h2 className="section-heading" style={{ marginBottom: '2rem' }}>Accountability, consistency and execution.</h2>
            <div className="quote-block" style={{ marginBottom: '2rem' }}>
              "Leadership is only meaningful when it delivers measurable outcomes."
            </div>
            <p style={{ color: 'var(--text-mid)', fontSize: '0.95rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
              Whether leading procurement negotiations, advising on commercial strategy, or coordinating community initiatives, Titus's focus remains constant:
            </p>
            <ul className="bullet-list">
              {[
                'Understand the objective',
                'Align stakeholders',
                'Challenge constructively',
                'Execute with discipline',
                'Deliver measurable value',
              ].map((item) => <li key={item} style={{ fontWeight: 500, color: 'var(--text)' }}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Executive Introduction */}
      <section style={{ background: 'var(--bg)' }}>
        <div className="section">
          <p className="section-label">In His Own Words</p>
          <div className="gold-rule" />
          <div style={{ maxWidth: '800px' }}>
            <div className="quote-block" style={{ fontSize: '1rem', fontFamily: 'Inter, sans-serif', fontStyle: 'normal', lineHeight: '1.85' }}>
              "I am a commercial and procurement professional with experience in strategic sourcing, negotiation, supplier management and stakeholder leadership.
              <br /><br />
              My background spans major corporate environments across media, manufacturing, medical, construction, luxury automotive, energy and utilities, alongside consulting and community leadership responsibilities.
              <br /><br />
              What defines me professionally is my ability to combine commercial thinking with strong stakeholder engagement. I am comfortable moving from detailed commercial analysis and supplier negotiation to senior stakeholder engagement and delivery leadership.
              <br /><br />
              Ultimately, I am focused on leadership, commercial strategy and delivering measurable value — whether within an organisation, a programme or the wider community."
            </div>
            <p style={{ marginTop: '1.25rem', color: 'var(--gold)', fontWeight: 600, fontSize: '0.9rem' }}>— Titus Chirowodza</p>
          </div>
        </div>
      </section>

      {/* CTA / Connect */}
      <section id="connect" className="cta-section">
        <p className="section-label" style={{ marginBottom: '1rem' }}>Connect</p>
        <div className="gold-rule" style={{ margin: '0 auto 1.5rem' }} />
        <h2>Let's connect.</h2>
        <p>Open to commercial leadership opportunities, advisory engagements and professional conversations.</p>
        <a
          href="https://www.linkedin.com/in/titus-chirowodza-b43254198/"
          target="_blank"
          rel="noopener noreferrer"
          className="hero-cta"
          style={{ display: 'inline-flex' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
          View LinkedIn Profile
        </a>
        <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', letterSpacing: '0.06em' }}>
            TITUS CHIROWODZA &nbsp;·&nbsp; COMMERCIAL &amp; PROCUREMENT LEADER &nbsp;·&nbsp; UNITED KINGDOM
          </p>
        </div>
      </section>
    </div>
  );
}
