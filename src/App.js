import React, { useMemo, useState } from "react";

/**
 * PerianthsTravel — Nigeria-based Travel Agency
 * React single file • Inline CSS only (no Tailwind)
 * RESPONSIVE across phones, tablets, laptops, ultra-wide.
 * - Sticky navbar with mobile menu (hamburger)
 * - Hero with search (from/to/date)
 * - Services (inline SVG icons)
 * - Destinations
 * - Packages (₦)
 * - Testimonials
 * - Contact
 * - "Website in Progress" animated overlay for not-yet-built sections
 */

export default function App() {
  const [search, setSearch] = useState({
    from: "Lagos (LOS)",
    to: "Dubai (DXB)",
    date: "",
  });
  const [contactMsg, setContactMsg] = useState("");
  const [wipOpen, setWipOpen] = useState(false);
  const [wipLabel, setWipLabel] = useState("Website in Progress");
  const [mobileOpen, setMobileOpen] = useState(false);

  const s = useMemo(() => styles, []);

  const onSearch = (e) => {
    e.preventDefault();
    const { from, to, date } = search;
    toast(
      `Finding best fares from ${from} to ${to} on ${date || "your dates"}…`
    );
    setTimeout(
      () => toast("Agent will reach out with 3 options shortly."),
      900
    );
  };

  const openWIP = (label) => {
    setWipLabel(label || "Website in Progress");
    setWipOpen(true);
  };

  // close mobile menu on route hash change clicks
  const onNavClick = (e) => {
    if (e?.target?.getAttribute("href")?.startsWith("#")) setMobileOpen(false);
  };

  return (
    <div id="top" style={s.app}>
      {/* Global keyframes + responsive helpers (still in-file, no external CSS) */}
      <style>{keyframesCSS}</style>

      {/* Header */}
      <header style={s.header}>
        <div style={s.container}>
          <nav style={s.nav}>
            <a
              href="#top"
              style={s.brand}
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <div aria-hidden style={s.logo} />
              <span>PerianthsTravel</span>
            </a>
            <button
              aria-label="Toggle menu"
              className="hamburger"
              style={s.hamburger}
              onClick={() => setMobileOpen((o) => !o)}
            >
              <div style={s.hamBar} />
              <div style={s.hamBar} />
              <div style={s.hamBar} />
            </button>
            <div style={s.navLinks} className="nav-links" onClick={onNavClick}>
              <a href="#services" style={s.navA}>
                Services
              </a>
              <a href="#destinations" style={s.navA}>
                Destinations
              </a>
              <a href="#packages" style={s.navA}>
                Packages
              </a>
              <a href="#contact" style={s.navA}>
                Contact
              </a>
              {/* Not-yet-built sections trigger WIP overlay */}
              <a
                href="#blog"
                style={s.navA}
                onClick={(e) => {
                  e.preventDefault();
                  openWIP("Blog — Website in Progress");
                }}
              >
                Blog
              </a>
              <a
                href="#careers"
                style={s.navA}
                onClick={(e) => {
                  e.preventDefault();
                  openWIP("Careers — Website in Progress");
                }}
              >
                Careers
              </a>
              <a
                href="#partners"
                style={s.navA}
                onClick={(e) => {
                  e.preventDefault();
                  openWIP("Partners — Website in Progress");
                }}
              >
                Partners
              </a>
              <a href="#book" style={s.cta}>
                Book a Trip
              </a>
            </div>
          </nav>
          {/* Mobile drawer */}
          <div
            className={`mobile-menu ${mobileOpen ? "open" : ""}`}
            style={{ ...s.mobileMenu, maxHeight: mobileOpen ? 360 : 0 }}
            onClick={onNavClick}
          >
            <a href="#services" style={s.mobileLink}>
              Services
            </a>
            <a href="#destinations" style={s.mobileLink}>
              Destinations
            </a>
            <a href="#packages" style={s.mobileLink}>
              Packages
            </a>
            <a href="#contact" style={s.mobileLink}>
              Contact
            </a>
            <a
              href="#soon"
              style={s.mobileLink}
              onClick={(e) => {
                e.preventDefault();
                openWIP("Blog — Website in Progress");
              }}
            >
              Blog (WIP)
            </a>
            <a
              href="#soon"
              style={s.mobileLink}
              onClick={(e) => {
                e.preventDefault();
                openWIP("Careers — Website in Progress");
              }}
            >
              Careers (WIP)
            </a>
            <a
              href="#soon"
              style={s.mobileLink}
              onClick={(e) => {
                e.preventDefault();
                openWIP("Partners — Website in Progress");
              }}
            >
              Partners (WIP)
            </a>
            <a href="#book" style={{ ...s.mobileLink, ...s.mobileCTA }}>
              Book a Trip
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main style={s.heroWrap}>
        <div style={s.heroBg} />
        <div style={s.container}>
          <div style={s.heroGrid} className="hero-grid">
            <div>
              <span style={s.badge}>✈︎ Nigeria • Visa help • 24/7 support</span>
              <h1 style={s.h1}>
                Curated journeys from Nigeria, planned perfectly.
              </h1>
              <p style={s.lead}>
                We handle visas, flights, hotels, tours and insurance. You
                choose the vibe; we deliver the itinerary, deals, and on‑trip
                concierge.
              </p>
              <div style={s.rowGap} className="cta-row">
                <a href="#packages" style={s.btn}>
                  Explore Packages
                </a>
                <a href="#contact" style={s.btn}>
                  Talk to an Agent
                </a>
              </div>
            </div>
            <div style={s.card}>
              <form
                onSubmit={onSearch}
                autoComplete="on"
                style={s.searchGrid}
                className="search-grid"
              >
                <div>
                  <Label>From</Label>
                  <Input
                    value={search.from}
                    onChange={(e) =>
                      setSearch((sv) => ({ ...sv, from: e.target.value }))
                    }
                    placeholder="City or Airport"
                    required
                  />
                </div>
                <div>
                  <Label>To</Label>
                  <Input
                    value={search.to}
                    onChange={(e) =>
                      setSearch((sv) => ({ ...sv, to: e.target.value }))
                    }
                    placeholder="City or Airport"
                    required
                  />
                </div>
                <div>
                  <Label>Depart</Label>
                  <Input
                    type="date"
                    value={search.date}
                    onChange={(e) =>
                      setSearch((sv) => ({ ...sv, date: e.target.value }))
                    }
                    required
                  />
                </div>
                <div style={{ display: "flex", alignItems: "end" }}>
                  <Button id="book" type="submit" style={{ width: "100%" }}>
                    Find Deals
                  </Button>
                </div>
              </form>
              <p style={{ ...s.sub, margin: "12px 4px 0" }}>
                Popular from Nigeria: Dubai • Zanzibar • Mauritius • London
              </p>
            </div>
          </div>
        </div>
      </main>

      <Section
        id="services"
        title="What we do"
        subtitle="End‑to‑end travel management for individuals, families, and groups."
      >
        <div style={s.cards} className="grid-3">
          <Card
            img="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop"
            tag={<IconShield />}
            title="Paperwork, simplified"
            desc="Visa advisory, appointment scheduling, and travel insurance with claim support."
          />
          <Card
            img="https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1600&auto=format&fit=crop"
            tag={<IconFlight />}
            title="Best rates, guaranteed"
            desc="Multi‑airline search, flexible fares, and hand‑picked stays that fit your style."
          />
          <Card
            img="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop"
            tag={<IconTour />}
            title="Seamless on‑ground"
            desc="Airport pickups, city passes, private guides, and curated experiences."
          />
        </div>
      </Section>

      <Section
        id="destinations"
        title="Trending Destinations"
        subtitle="Handpicked places travelers from Nigeria love right now."
      >
        <div style={s.cards} className="grid-3">
          <CardSimple
            img="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1600&auto=format&fit=crop"
            title="Santorini, Greece"
            desc="5‑day escape"
            pill="Couples"
          />
          <CardSimple
            img="https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?q=80&w=1600&auto=format&fit=crop"
            title="Dubai, UAE"
            desc="4‑day luxe"
            pill="Shopping"
          />
          <CardSimple
            img="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=1600&auto=format&fit=crop"
            title="Bali, Indonesia"
            desc="7‑day wellness"
            pill="Nature"
          />
        </div>
      </Section>

      <Section
        id="packages"
        title="Popular Packages"
        subtitle="Transparent pricing (indicative). All packages customizable to your dates and preferences."
      >
        <div style={s.cards} className="grid-3">
          <PackageCard
            img="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop"
            title="Paris Starter (4D/3N)"
            desc="Round‑trip flight, 3‑star hotel, Louvre + Seine cruise."
            price="₦1,350,000"
          />
          <PackageCard
            img="https://images.unsplash.com/photo-1568306286426-b1ae953ac38e?q=80&w=1600&auto=format&fit=crop"
            title="Zanzibar Beach (5D/4N)"
            desc="Flights, 4‑star beachfront, spice tour, Stone Town."
            price="₦1,800,000"
          />
          <PackageCard
            img="https://images.unsplash.com/photo-1548786811-dd3c1b6d74b5?q=80&w=1600&auto=format&fit=crop"
            title="Mauritius Luxe (6D/5N)"
            desc="Direct flight, 5‑star resort, catamaran + transfers."
            price="₦2,650,000"
          />
        </div>
      </Section>

      <Section
        title="Loved by travelers"
        subtitle="Real feedback from recent trips."
      >
        <div style={s.testi} className="grid-3">
          <Quote
            text="Flawless visa process and the exact kind of hotel we wanted. Will book again."
            who="Ada & Tayo, Santorini"
          />
          <Quote
            text="They found cheaper flights than search engines, plus airport pickup was smooth."
            who="Kene, Dubai"
          />
          <Quote
            text="Our Zanzibar honeymoon was perfectly curated. Zero stress."
            who="Damilola, Honeymoon"
          />
        </div>
      </Section>

      <Section
        id="contact"
        title="Talk to an Agent"
        subtitle="Tell us your dates, budget and vibe. We’ll reply with an itinerary within 24h."
      >
        <div style={s.contactGrid} className="grid-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setContactMsg("Thanks! We’ll email an itinerary soon.");
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
              }}
              className="grid-2"
            >
              <div>
                <Label>Full Name</Label>
                <Input placeholder="Your name" required />
              </div>
              <div>
                <Label>Email</Label>
                <Input type="email" placeholder="you@example.com" required />
              </div>
              <div>
                <Label>Phone/WhatsApp</Label>
                <Input placeholder="+234…" />
              </div>
              <div>
                <Label>Budget (₦)</Label>
                <Input type="number" placeholder="1500000" />
              </div>
            </div>
            <div style={{ marginTop: 12 }}>
              <Label>Trip Details</Label>
              <Textarea placeholder="Dates, destination(s), preferences" />
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginTop: 14,
              }}
            >
              <Button type="submit">Request Itinerary</Button>
              <span style={s.sub}>{contactMsg}</span>
            </div>
          </form>
          <div>
            <div style={s.quoteBox}>
              <p style={{ margin: "0 0 8px", fontWeight: 600 }}>Office</p>
              <p style={{ ...s.sub, margin: "0 0 14px" }}>
                Lekki Phase 1, Lagos • Mon–Sat 9am–6pm
              </p>
              {/* <p style={{ margin: "0 0 6px" }}>
                WhatsApp:{" "}
                <a
                  href="https://wa.me/2348012345678"
                  target="_blank"
                  rel="noreferrer"
                  style={s.link}
                >
                  +234 80 1234 5678
                </a>
              </p> */}
              <p style={{ margin: "0 0 6px" }}>
                Email:{" "}
                <a href="mailto:info@perianthstravel.com" style={s.link}>
                  info@perianthstravel.com
                </a>
              </p>
              {/* <p style={{ margin: 0 }}>
                Instagram:{" "}
                <a href="#" style={s.link}>
                  @perianthstravel
                </a>
              </p> */}
            </div>
            <div
              style={{
                height: 220,
                marginTop: 14,
                borderRadius: 16,
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,.08)",
              }}
            >
              <iframe
                title="map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126906.60639229939!2d3.375!3d6.524!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b1b1b1b1b1b%3ALagos!5e0!3m2!1sen!2sng!4v1680000000000"
              />
            </div>
          </div>
        </div>
      </Section>

      <footer style={s.footer}>
        <div style={s.container}>
          <div style={s.footRow}>
            <a href="#top" style={s.brand}>
              <div aria-hidden style={s.logo} />
              <span>PerianthsTravel</span>
            </a>
            <div style={s.sub}>
              © {new Date().getFullYear()} PerianthsTravel. All rights reserved.
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Social>IG</Social>
              <Social>FB</Social>
              <Social>X</Social>
            </div>
          </div>
          {/* Quick links that open WIP */}
          <div
            style={{
              marginTop: 10,
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            {["Visa Checker", "Student Travel", "Corporate", "Group Trips"].map(
              (lbl) => (
                <a
                  key={lbl}
                  href="#soon"
                  onClick={(e) => {
                    e.preventDefault();
                    openWIP(`${lbl} — Website in Progress`);
                  }}
                  style={s.tagLink}
                >
                  {lbl}
                </a>
              )
            )}
          </div>
        </div>
      </footer>

      {wipOpen && (
        <WIPOverlay label={wipLabel} onClose={() => setWipOpen(false)} />
      )}
    </div>
  );
}

/* ----------------------------- Styles (inline) ----------------------------- */
const styles = {
  app: {
    minHeight: "100vh",
    color: "#e5eef9",
    background: "linear-gradient(180deg,#0c1320,#0f172a)",
    fontFamily:
      "Poppins,Inter,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif",
  },
  container: { width: "min(1200px,92vw)", margin: "0 auto" },
  header: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    background: "rgba(12,19,32,.6)",
    backdropFilter: "saturate(1.2) blur(10px)",
    borderBottom: "1px solid rgba(255,255,255,.06)",
  },
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 0",
    gap: 10,
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontWeight: 700,
    letterSpacing: ".3px",
    color: "inherit",
    textDecoration: "none",
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 10,
    background: "linear-gradient(135deg,#2dd4bf,#7dd3fc)",
    boxShadow: "0 10px 25px rgba(0,0,0,.35), 0 2px 10px rgba(20,184,166,.25)",
  },
  navLinks: { display: "flex", alignItems: "center", gap: 18 },
  navA: { opacity: 0.9, textDecoration: "none", color: "inherit" },
  cta: {
    padding: "10px 16px",
    background: "linear-gradient(135deg,#2dd4bf,#7dd3fc)",
    color: "#06221f",
    borderRadius: 999,
    fontWeight: 700,
    boxShadow: "0 10px 25px rgba(0,0,0,.35), 0 2px 10px rgba(20,184,166,.25)",
    textDecoration: "none",
  },
  hamburger: {
    display: "none",
    background: "transparent",
    border: "none",
    padding: 6,
    marginLeft: "auto",
  },
  hamBar: {
    width: 22,
    height: 2,
    background: "#e5eef9",
    margin: "4px 0",
    borderRadius: 2,
  },

  heroWrap: { position: "relative", isolation: "isolate" },
  heroBg: {
    position: "absolute",
    inset: 0,
    background:
      "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2400&auto=format&fit=crop') center/cover no-repeat",
    opacity: 0.22,
    zIndex: -1,
  },
  heroGrid: {
    display: "grid",
    gridTemplateColumns: "1.1fr .9fr",
    gap: 40,
    alignItems: "center",
    padding: "80px 0 40px",
  },
  badge: {
    display: "inline-flex",
    gap: 8,
    alignItems: "center",
    padding: "6px 10px",
    borderRadius: 999,
    background: "rgba(20,184,166,.15)",
    border: "1px solid rgba(45,212,191,.25)",
    color: "#b8fff3",
    fontSize: 12,
  },
  h1: {
    fontSize: "clamp(28px,6vw,56px)",
    lineHeight: 1.1,
    margin: "0.45em 0 0.25em",
    fontWeight: 800,
  },
  lead: {
    fontSize: "clamp(14px,2.8vw,18px)",
    lineHeight: 1.7,
    color: "#94a3b8",
  },
  rowGap: { display: "flex", gap: 14, marginTop: 26, flexWrap: "wrap" },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    padding: "12px 16px",
    borderRadius: 14,
    fontWeight: 700,
    border: "1px solid rgba(255,255,255,.08)",
    background: "rgba(255,255,255,.05)",
    color: "inherit",
    textDecoration: "none",
  },
  card: {
    background: "rgba(255,255,255,.04)",
    border: "1px solid rgba(255,255,255,.08)",
    padding: 18,
    borderRadius: 16,
    boxShadow: "0 10px 25px rgba(0,0,0,.35), 0 2px 10px rgba(20,184,166,.15)",
  },
  searchGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr 1fr",
    gap: 10,
  },

  section: { padding: "64px 0", borderTop: "1px solid rgba(255,255,255,.06)" },
  h2: { fontSize: "clamp(20px,4vw,36px)", margin: "0 0 14px", fontWeight: 800 },
  sub: { color: "#94a3b8" },
  cards: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 },
  cardWrap: {
    background: "#121a2c",
    border: "1px solid rgba(255,255,255,.08)",
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,.35), 0 2px 10px rgba(20,184,166,.15)",
  },
  cardPad: { padding: 16 },
  tag: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontSize: 12,
    padding: "6px 10px",
    borderRadius: 999,
    background: "rgba(255,255,255,.06)",
    border: "1px solid rgba(255,255,255,.08)",
    color: "#cdeaf5",
  },
  meta: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    color: "#94a3b8",
    fontSize: 14,
  },
  price: { fontWeight: 800, fontSize: 22 },
  testi: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 },
  quoteBox: {
    background:
      "linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02))",
    border: "1px solid rgba(255,255,255,.08)",
    padding: 18,
    borderRadius: 16,
  },
  contactGrid: { display: "grid", gridTemplateColumns: "1.1fr .9fr", gap: 24 },

  footer: {
    padding: "28px 0",
    borderTop: "1px solid rgba(255,255,255,.06)",
    color: "#94a3b8",
  },
  footRow: {
    display: "flex",
    gap: 16,
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tagLink: {
    display: "inline-block",
    fontSize: 12,
    padding: "6px 10px",
    borderRadius: 999,
    background: "rgba(255,255,255,.06)",
    border: "1px solid rgba(255,255,255,.08)",
    color: "#cdeaf5",
    textDecoration: "none",
  },

  // Mobile drawer styles
  mobileMenu: {
    overflow: "hidden",
    transition: "max-height .35s ease",
    borderTop: "1px solid rgba(255,255,255,.06)",
  },
  mobileLink: {
    display: "block",
    padding: "12px 2px",
    color: "#e5eef9",
    textDecoration: "none",
    opacity: 0.95,
  },
  mobileCTA: {
    marginTop: 6,
    background: "linear-gradient(135deg,#2dd4bf,#7dd3fc)",
    color: "#06221f",
    textAlign: "center",
    borderRadius: 12,
  },
};

/* ------------------------------ Components ------------------------------ */
const Section = ({ id, title, subtitle, children }) => (
  <section id={id} style={styles.section}>
    <div style={styles.container}>
      {title && <h2 style={styles.h2}>{title}</h2>}
      {subtitle && (
        <p style={{ ...styles.sub, marginBottom: 28 }}>{subtitle}</p>
      )}
      {children}
    </div>
  </section>
);

const Label = ({ children }) => (
  <label
    style={{
      fontSize: 12,
      color: "#94a3b8",
      display: "block",
      marginBottom: 6,
    }}
  >
    {children}
  </label>
);
const Input = (props) => (
  <input
    {...props}
    style={{
      width: "100%",
      padding: "12px 12px",
      background: "#0b1222",
      border: "1px solid rgba(255,255,255,.08)",
      borderRadius: 12,
      color: "#e5eef9",
      outline: "none",
    }}
  />
);
const Textarea = (props) => (
  <textarea
    {...props}
    style={{
      minHeight: 120,
      width: "100%",
      padding: "12px 12px",
      background: "#0b1222",
      border: "1px solid rgba(255,255,255,.08)",
      borderRadius: 12,
      color: "#e5eef9",
      outline: "none",
    }}
  />
);
const Button = ({ children, style, ...rest }) => (
  <button
    {...rest}
    style={{
      padding: "12px 16px",
      borderRadius: 14,
      fontWeight: 700,
      border: "none",
      background: "linear-gradient(135deg,#2dd4bf,#7dd3fc)",
      color: "#06221f",
      boxShadow: "0 10px 25px rgba(0,0,0,.35), 0 2px 10px rgba(20,184,166,.25)",
      ...style,
    }}
  >
    {children}
  </button>
);

const Card = ({ img, tag, title, desc }) => (
  <article style={styles.cardWrap}>
    {img && (
      <img
        src={img}
        alt=""
        className="card-img"
        style={{
          height: "clamp(140px,24vw,180px)",
          width: "100%",
          objectFit: "cover",
        }}
      />
    )}
    <div style={styles.cardPad}>
      {tag && (
        <span style={styles.tag}>
          {tag}
          <span style={{ fontWeight: 700, marginLeft: 6 }}>{title}</span>
        </span>
      )}
      {!tag && (
        <h3 style={{ marginTop: 6, fontSize: 18, fontWeight: 700 }}>{title}</h3>
      )}
      {tag && (
        <div style={{ marginTop: 10 }}>
          <p style={{ ...styles.sub }}>{desc}</p>
        </div>
      )}
      {!tag && <p style={styles.sub}>{desc}</p>}
    </div>
  </article>
);

const CardSimple = ({ img, title, desc, pill }) => (
  <article style={styles.cardWrap}>
    <img
      src={img}
      alt=""
      className="card-img"
      style={{
        height: "clamp(140px,24vw,180px)",
        width: "100%",
        objectFit: "cover",
      }}
    />
    <div style={styles.cardPad}>
      <h3 style={{ fontSize: 18, fontWeight: 700 }}>{title}</h3>
      <div style={styles.meta}>
        <span>{desc}</span>
        <span style={styles.tag}>{pill}</span>
      </div>
    </div>
  </article>
);

const PackageCard = ({ img, title, desc, price }) => (
  <article style={styles.cardWrap}>
    <img
      src={img}
      alt=""
      className="card-img"
      style={{
        height: "clamp(140px,24vw,180px)",
        width: "100%",
        objectFit: "cover",
      }}
    />
    <div style={styles.cardPad}>
      <h3 style={{ fontSize: 18, fontWeight: 700 }}>{title}</h3>
      <p style={styles.sub}>{desc}</p>
      <div style={{ ...styles.meta, marginTop: 8 }}>
        <span style={styles.price}>{price}</span>
        <a href="#contact" style={styles.tag}>
          Enquire
        </a>
      </div>
    </div>
  </article>
);

const Quote = ({ text, who }) => (
  <div style={styles.quoteBox}>
    <p style={{ marginTop: 0 }}>“{text}”</p>
    <span style={{ ...styles.sub }}>— {who}</span>
  </div>
);

const Social = ({ children }) => (
  <a
    href="#"
    style={{
      width: 36,
      height: 36,
      display: "grid",
      placeItems: "center",
      borderRadius: 12,
      background: "rgba(255,255,255,.06)",
      border: "1px solid rgba(255,255,255,.08)",
      color: "#e5eef9",
      textDecoration: "none",
    }}
  >
    {children}
  </a>
);

/* ------------------------------ Inline SVG Icons ------------------------------ */
function IconShield() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#a7f3d0"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ marginRight: 6 }}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
function IconFlight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#a7f3d0"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ marginRight: 6 }}
    >
      <path d="M2.5 19.5l6-6L21 3l-3-3L9.5 10.5l-6 6-1 3 3-1z" />
    </svg>
  );
}
function IconTour() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#a7f3d0"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ marginRight: 6 }}
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06A2 2 0 1 1 6.04 3.3l.06.06a1.65 1.65 0 0 0 1.82.33H8a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.08a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

/* ------------------------- Website-in-Progress Overlay ------------------------- */
function WIPOverlay({ label, onClose }) {
  const wrap = {
    position: "fixed",
    inset: 0,
    background: "rgba(2,6,23,.8)",
    backdropFilter: "blur(6px)",
    display: "grid",
    placeItems: "center",
    zIndex: 9999,
  };
  const card = {
    width: "min(680px,92vw)",
    borderRadius: 20,
    padding: 24,
    border: "1px solid rgba(255,255,255,.1)",
    background:
      "linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,.02))",
    boxShadow: "0 20px 60px rgba(0,0,0,.5)",
  };
  const title = { fontSize: 26, fontWeight: 800, margin: "0 0 6px" };
  const bar = {
    height: 10,
    background: "rgba(255,255,255,.08)",
    borderRadius: 999,
    overflow: "hidden",
    marginTop: 12,
  };
  const barFill = {
    height: "100%",
    width: "40%",
    background: "linear-gradient(90deg,#2dd4bf,#7dd3fc,#2dd4bf)",
    animation: "wipMove 1.4s linear infinite",
  };
  const shimmer = {
    height: 120,
    borderRadius: 16,
    background:
      "linear-gradient(90deg, rgba(255,255,255,.05) 0%, rgba(255,255,255,.15) 50%, rgba(255,255,255,.05) 100%)",
    backgroundSize: "200% 100%",
    animation: "shimmer 1.6s ease-in-out infinite",
  };
  const btn = {
    marginTop: 18,
    padding: "12px 16px",
    borderRadius: 12,
    fontWeight: 700,
    background: "linear-gradient(135deg,#2dd4bf,#7dd3fc)",
    color: "#06221f",
    border: "none",
  };
  return (
    <div style={wrap} onClick={onClose}>
      <div style={card} onClick={(e) => e.stopPropagation()}>
        <div style={shimmer} />
        <h3 style={title}>{label}</h3>
        <p style={{ margin: "0 0 6px", color: "#94a3b8" }}>
          We’re crafting this page. Check back soon or reach out to our agents
          for help now.
        </p>
        <div style={bar}>
          <div style={barFill} />
        </div>
        <button style={btn} onClick={onClose}>
          Back to site
        </button>
      </div>
    </div>
  );
}

/* ------------------------------ Helpers ------------------------------ */
function toast(text) {
  const el = document.createElement("div");
  el.textContent = text;
  el.style.cssText =
    "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);background:linear-gradient(135deg,#2dd4bf,#7dd3fc);color:#06221f;padding:12px 16px;border-radius:12px;font-weight:700;z-index:1000";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

const keyframesCSS = `
/* Layout breakpoints */
@media (max-width: 1200px){
  .grid-3{grid-template-columns: 1fr 1fr !important}
}
@media (max-width: 980px){
  .hero-grid{grid-template-columns: 1fr !important; gap:20px !important; padding:56px 0 24px !important}
  .search-grid{grid-template-columns: 1fr 1fr !important}
  .grid-3{grid-template-columns: 1fr 1fr !important}
  .grid-2{grid-template-columns: 1fr !important}
  .nav-links{display:none !important}
  .hamburger{display:block !important}
}
@media (max-width: 640px){
  .search-grid{grid-template-columns: 1fr !important}
  .grid-3{grid-template-columns: 1fr !important}
  .cta-row a{width:100% !important; text-align:center}
}
/* Mobile menu animation handled via inline max-height transition */

/* animated progress */
@keyframes wipMove{ 0%{transform:translateX(-60%)} 100%{transform:translateX(160%)} }
@keyframes shimmer{ 0%{background-position: 0% 0%} 100%{background-position: 200% 0%} }
`;
