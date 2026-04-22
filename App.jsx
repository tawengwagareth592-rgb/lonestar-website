import React from 'react'

const phoneNumbers = [
  { label: '+263 77 726 9495', href: 'https://wa.me/263777269495' },
  { label: '+263 78 403 7886', href: 'https://wa.me/263784037886' },
  { label: '+263 77 555 0867', href: 'https://wa.me/263775550867' },
  { label: '+263 78 620 3226', href: 'https://wa.me/263786203226' },
]

const highlights = [
  'Countrywide delivery',
  'Fast quotations',
  'WhatsApp support',
  'Restaurant and event supply',
]

const categories = [
  {
    title: 'Cooking Equipment',
    description:
      'Crepe makers, fryers, grills, burners, and other practical machines for busy food operations.',
  },
  {
    title: 'Cooling & Display',
    description:
      'Fridges, freezers, and display equipment that help businesses store and present products properly.',
  },
  {
    title: 'Restaurant Supply',
    description:
      'Cutlery, cookware, utensils, and service essentials for restaurants, cafés, lodges, and caterers.',
  },
  {
    title: 'Event Machines',
    description:
      'Popcorn, candy floss, and revenue-friendly machines for activations, parties, and venues.',
  },
]

const featuredProducts = [
  {
    name: 'Electric Crepe Maker',
    description:
      'A dependable countertop machine for cafés, dessert stations, food stalls, and catering businesses.',
    image: '/crepe-maker.jpeg',
    alt: 'Electric crepe maker countertop machine',
  },
  {
    name: 'Popcorn Machines',
    description:
      'A popular choice for events, schools, entertainment spaces, and concession-style businesses.',
  },
  {
    name: 'Candy Floss Machines',
    description:
      'A fun, high-visibility machine for family events, brand activations, and party setups.',
  },
  {
    name: 'Restaurant Cutlery & Serviceware',
    description:
      'Practical essentials that help restaurants and hospitality businesses stay service-ready every day.',
  },
]

const reasons = [
  {
    title: 'Trusted by foodservice businesses',
    description:
      'Professional presentation, clear contacts, and practical product categories give buyers confidence to inquire.',
  },
  {
    title: 'Fast quotation support',
    description:
      'Send us your requirements and our team will respond with pricing, availability, and product guidance.',
  },
  {
    title: 'Countrywide delivery',
    description:
      'We support businesses across Zimbabwe with dependable delivery and responsive service.',
  },
  {
    title: 'Simple ordering process',
    description:
      'Customers can call, WhatsApp, or request a quote for quick assistance with products and orders.',
  },
]

const servicePoints = [
  'Quick quotations and helpful product guidance for hospitality businesses.',
  'Practical equipment and supply solutions for restaurants, caterers, cafés, and events.',
  'Countrywide delivery and convenient WhatsApp ordering.',
  'Clear communication from inquiry to order fulfillment.',
]

function LogoSymbol({ size = 56 }) {
  const outerRing = [
    [60, 10],
    [77, 13],
    [92, 22],
    [104, 35],
    [110, 52],
    [109, 69],
    [102, 84],
    [90, 96],
    [75, 106],
    [60, 110],
    [45, 106],
    [30, 96],
    [18, 84],
    [11, 69],
    [10, 52],
    [16, 35],
    [28, 22],
    [43, 13],
  ]

  const innerRing = [
    [60, 24],
    [73, 28],
    [84, 36],
    [91, 48],
    [91, 62],
    [84, 74],
    [73, 82],
    [60, 86],
    [47, 82],
    [36, 74],
    [29, 62],
    [29, 48],
    [36, 36],
    [47, 28],
  ]

  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" className="logo-symbol">
      {outerRing.map(([cx, cy], index) => (
        <circle
          key={`outer-${index}`}
          cx={cx}
          cy={cy}
          r={index % 3 === 0 ? 6 : index % 3 === 1 ? 4.5 : 3.4}
          fill="#d8bd3d"
        />
      ))}
      {innerRing.map(([cx, cy], index) => (
        <circle
          key={`inner-${index}`}
          cx={cx}
          cy={cy}
          r={index % 2 === 0 ? 5.3 : 4.2}
          fill="#e6ca57"
        />
      ))}
      <circle cx="60" cy="60" r="20" fill="white" />
    </svg>
  )
}

function LonestarLogo({ size = 'md', invert = false }) {
  return (
    <div className={`logo logo-${size} ${invert ? 'logo-invert' : ''}`} aria-label="Lonestar Restaurant Supply">
      <LogoSymbol size={size === 'lg' ? 70 : size === 'sm' ? 42 : 54} />
      <div className="logo-text">
        <div className="logo-title">LONESTAR</div>
        <div className="logo-subtitle">RESTAURANT SUPPLY</div>
      </div>
    </div>
  )
}

function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <div className={`section-heading ${align === 'center' ? 'center' : ''}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {description ? <p className="section-copy">{description}</p> : null}
    </div>
  )
}

function ProductCard({ product }) {
  return (
    <article className="card product-card">
      {product.image ? (
        <div className="product-image-wrap">
          <img src={product.image} alt={product.alt || product.name} className="product-image" />
        </div>
      ) : (
        <div className="product-icon">✦</div>
      )}
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <a className="text-link" href="https://wa.me/263777269495" target="_blank" rel="noreferrer">
        Request pricing →
      </a>
    </article>
  )
}

export default function App() {
  return (
    <div className="site-shell">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Delivery available countrywide 🚚</span>
          <span>36 East Rd, Belgravia, Harare</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-link">
            <LonestarLogo size="sm" />
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            <a href="#categories">Products</a>
            <a href="#featured">Featured</a>
            <a href="#about">Why Lonestar</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="header-actions">
            <a
              className="secondary-button desktop-only"
              href="https://www.facebook.com/lonestarrestaurantsupply"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
            <a className="primary-button" href="https://wa.me/263777269495" target="_blank" rel="noreferrer">
              WhatsApp Us
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="pill">Lonestar Restaurant Supply</span>
              <h1>Catering equipment and restaurant supply for hospitality businesses across Zimbabwe.</h1>
              <p>
                We supply dependable catering equipment, hospitality essentials, and event-ready machines for
                restaurants, cafés, caterers, lodges, takeaways, and growing food businesses.
              </p>

              <div className="button-row">
                <a className="primary-button" href="https://wa.me/263777269495" target="_blank" rel="noreferrer">
                  Get a Quote on WhatsApp
                </a>
                <a className="secondary-button" href="#contact">
                  Call or Visit Us
                </a>
              </div>

              <div className="highlight-grid">
                {highlights.map((item) => (
                  <div key={item} className="highlight-chip">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-side">
              <div className="hero-panel">
                <div className="hero-panel-inner">
                  <LonestarLogo size="lg" />
                  <h3>Built for restaurants, cafés, catering, events, and hospitality supply.</h3>
                  <div className="hero-mini-grid">
                    <div>Countrywide Delivery</div>
                    <div>WhatsApp Support</div>
                    <div>Fast Quotations</div>
                    <div>Trusted Supply</div>
                  </div>
                </div>
              </div>

              <div className="mini-card-grid">
                <div className="mini-card">
                  <strong>Delivery available countrywide</strong>
                  <span>A strong trust signal for buyers across Zimbabwe.</span>
                </div>
                <div className="mini-card">
                  <strong>Fast quotations and WhatsApp support</strong>
                  <span>Quick contact options for pricing, availability, and product guidance.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="categories" className="section">
          <div className="container">
            <SectionHeading
              eyebrow="Core Categories"
              title="Essential equipment for restaurants, catering, and events."
              description="Browse our core product categories to find practical equipment and supply solutions for hospitality businesses."
            />

            <div className="card-grid four-col">
              {categories.map((category) => (
                <article key={category.title} className="card info-card">
                  <div className="icon-badge">▣</div>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                  <span className="text-link">Explore this range →</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="featured" className="section section-tint">
          <div className="container">
            <div className="split-heading">
              <SectionHeading
                eyebrow="Featured Lines"
                title="Popular equipment for hospitality and events."
                description="A selection of products commonly requested by restaurants, caterers, and event businesses."
              />
              <a className="secondary-button" href="https://wa.me/263777269495" target="_blank" rel="noreferrer">
                Request Pricing
              </a>
            </div>

            <div className="card-grid four-col">
              {featuredProducts.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container about-grid">
            <div>
              <SectionHeading
                eyebrow="Why Lonestar"
                title="Reliable supply. Fast response. Professional service."
                description="Lonestar supports restaurants, caterers, cafés, takeaways, lodges, and event businesses with practical equipment, dependable delivery, and responsive customer service."
              />

              <div className="card-grid two-col">
                {reasons.map((reason) => (
                  <article key={reason.title} className="card info-card">
                    <div className="icon-badge">◌</div>
                    <h3>{reason.title}</h3>
                    <p>{reason.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <aside className="service-panel">
              <p className="eyebrow on-dark">Why customers choose us</p>
              <h3>Professional supply backed by responsive service</h3>
              <div className="service-points">
                {servicePoints.map((point, index) => (
                  <div key={point} className="service-point">
                    <span className="service-number">{index + 1}</span>
                    <p>{point}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section id="contact" className="section section-tint">
          <div className="container contact-grid">
            <div>
              <SectionHeading
                eyebrow="Contact & Inquiry"
                title="Talk to our team about pricing and availability."
                description="Call, WhatsApp, or visit us for product information, quotations, order support, and delivery inquiries."
              />

              <div className="stack">
                <div className="contact-card">
                  <strong>Location</strong>
                  <span>36 East Rd, Belgravia, Harare</span>
                </div>

                <div className="contact-card">
                  <strong>Delivery</strong>
                  <span>Available countrywide</span>
                </div>

                <div className="contact-card">
                  <strong>Call / WhatsApp</strong>
                  <div className="phone-list">
                    {phoneNumbers.map((item) => (
                      <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                        <span>{item.label}</span>
                        <span>Open WhatsApp</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="social-grid">
                  <a
                    className="contact-card social-card"
                    href="https://www.facebook.com/lonestarrestaurantsupply"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <strong>Facebook</strong>
                    <span>Visit page</span>
                  </a>
                  <a
                    className="contact-card social-card"
                    href="https://www.tiktok.com/@rockwell.msalad0109?_r=1&_t=ZP-95fdGwsA4yt"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <strong>TikTok</strong>
                    <span>Watch content</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="quote-card">
              <h3>Request a Quote</h3>
              <p>Tell us what you need and our team will assist with pricing, availability, and delivery.</p>

              <form className="quote-form" onSubmit={(e) => e.preventDefault()}>
                <input type="text" placeholder="Full name" />
                <input type="text" placeholder="Company name" />
                <input type="text" placeholder="Phone number" />
                <input type="email" placeholder="Email address" />
                <input className="full-span" type="text" placeholder="Product or equipment needed" />
                <textarea
                  className="full-span"
                  placeholder="Tell us what you need, quantity, delivery area, and when you need it..."
                  rows="6"
                />
                <div className="form-actions full-span">
                  <button type="submit" className="dark-button">
                    Send Request
                  </button>
                  <a className="secondary-button" href="https://wa.me/263777269495" target="_blank" rel="noreferrer">
                    Chat on WhatsApp
                  </a>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <LonestarLogo size="sm" />
            <div>
              <div className="footer-title">Lonestar Restaurant Supply</div>
              <p>Catering equipment and supply for restaurants, events, cafés, and hospitality businesses.</p>
            </div>
          </div>

          <div className="footer-links">
            <a href="#categories">Products</a>
            <a href="#featured">Featured</a>
            <a href="#about">Why Lonestar</a>
            <a href="#contact">Contact</a>
            <a href="https://www.facebook.com/lonestarrestaurantsupply" target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a
              href="https://www.tiktok.com/@rockwell.msalad0109?_r=1&_t=ZP-95fdGwsA4yt"
              target="_blank"
              rel="noreferrer"
            >
              TikTok
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
