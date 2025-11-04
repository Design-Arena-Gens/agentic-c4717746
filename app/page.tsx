"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Founder", href: "#founder" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" }
];

const services = [
  {
    title: "Corporate Solutions",
    description:
      "Strategic consulting, compliance, and turnkey operations to help enterprises scale with confidence.",
    highlights: ["End-to-end project ownership", "Compliance-first approach", "Growth-focused advisory"]
  },
  {
    title: "Property & Facility",
    description:
      "From premium real estate sourcing to facility management, we orchestrate spaces that inspire trust.",
    highlights: ["Estate scouting & leasing", "Facility operations", "Smart maintenance network"]
  },
  {
    title: "Home & Lifestyle",
    description:
      "Concierge-style services for your home—repairs, interiors, and premium experiences delivered seamlessly.",
    highlights: ["Lifestyle concierge", "Home innovation lab", "Trusted service partners"]
  },
  {
    title: "Financial Services",
    description:
      "Tailored finance pathways, from MSME enablement to cross-border transactions and private mandates.",
    highlights: ["Capital advisory", "Risk intelligence", "Transaction management"]
  },
  {
    title: "Events & Media",
    description:
      "Flagship experiences, brand launches, and media storytelling that amplify your presence with pride.",
    highlights: ["Corporate events", "Brand studios", "AV & production crew"]
  },
  {
    title: "Tech & Digital",
    description:
      "Full-stack digital transformation—from custom software to marketing automation for modern businesses.",
    highlights: ["Product strategy", "Automation suites", "Managed digital growth"]
  }
];

const ecosystemPillars = [
  { label: "Unified Operations Command", detail: "Central intelligence for cross-vertical execution." },
  { label: "Partner-first Network", detail: "Curated specialists with Sahukar governance and oversight." },
  { label: "Verified Trust Protocols", detail: "Multi-level verification ensuring reliable delivery every time." }
];

const industries = [
  "Real Estate & Infrastructure",
  "Hospitality & Lifestyle",
  "Manufacturing & Supply",
  "Retail & Franchising",
  "Education & Institutions",
  "Public Sector Projects"
];

const process = [
  {
    step: "Discover",
    description: "We listen deeply, map your goals, and decode the dynamics unique to your challenge."
  },
  {
    step: "Design",
    description: "Our specialists architect a solution blueprint blending strategy, people, and technology."
  },
  {
    step: "Deploy",
    description: "A dedicated command cell executes, monitors, and keeps you updated in real-time."
  },
  {
    step: "Evolve",
    description: "We refine continuously, building long-term value and trusted partnerships."
  }
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "WhatsApp", href: "https://wa.me/919876543210" }
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setMenuOpen(false);
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  return (
    <div>
      <header className="nav-blur" style={{ position: "sticky", top: 0, zIndex: 20 }}>
        <div className="container" style={{ display: "flex", alignItems: "center", padding: "22px 0" }}>
          <Link href="#hero" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div className="shield-frame">
              <span>S</span>
            </div>
            <div>
              <strong style={{ fontSize: "1.15rem", letterSpacing: "0.08em" }}>Sahukar Group</strong>
              <p style={{ fontSize: "0.74rem", marginTop: "4px", textTransform: "uppercase", letterSpacing: "0.26em" }}>
                Indore · Since 2012
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            style={{
              marginLeft: "auto",
              display: "none",
              background: "transparent",
              border: "1px solid var(--border)",
              padding: "10px 14px",
              borderRadius: "999px",
              color: "var(--silver)",
              letterSpacing: "0.12em",
              textTransform: "uppercase"
            }}
            className="nav-toggle"
          >
            Menu
          </button>
          <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {navLinks.map(({ href, label }) => (
              <Link key={label} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </Link>
            ))}
            <Link href="#contact" className="cta-secondary" onClick={() => setMenuOpen(false)}>
              Connect Direct
            </Link>
          </nav>
        </div>
        <hr className="divider" />
      </header>

      <main>
        <section id="hero">
          <div className="container" style={{ position: "relative" }}>
            <div className="floating-sparkle floating-sparkle--top" />
            <div className="floating-sparkle floating-sparkle--bottom" />
            <div className="surface hero-card">
              <div style={{ display: "grid", gap: "36px", maxWidth: "760px" }}>
                <span className="tagline">All Problem, One Solution – Sahukar Group</span>
                <h1 style={{ fontSize: "3.4rem", lineHeight: 1.1 }}>
                  From home to boardroom,
                  <br />
                  we solve everything under one trusted name.
                </h1>
                <p style={{ fontSize: "1.1rem", maxWidth: "580px" }}>
                  Sahukar Group is Indore&apos;s multi-vertical service ecosystem. We design, deploy, and evolve solutions
                  that power communities, entrepreneurs, and enterprises—locally rooted, globally aligned.
                </p>
                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <Link href="#contact" className="cta-primary">
                    Partner with Us
                    <span aria-hidden>→</span>
                  </Link>
                  <Link href="#services" className="cta-secondary">
                    Explore Services
                    <span aria-hidden>↗</span>
                  </Link>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                    gap: "18px",
                    marginTop: "24px"
                  }}
                >
                  {[
                    { label: "Years of Trust", value: "12+" },
                    { label: "Active Vertical Solutions", value: "24" },
                    { label: "Preferred Partners", value: "350+" }
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="silk-border"
                      style={{ padding: "18px 20px", display: "grid", gap: "4px" }}
                    >
                      <span style={{ fontSize: "2rem", fontWeight: 700, color: "#f5f5f5" }}>{item.value}</span>
                      <span style={{ fontSize: "0.82rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="hero-seal">
                <div style={{ display: "grid", placeItems: "center", gap: "18px" }}>
                  <div className="logo-emblem">
                    <span>S</span>
                  </div>
                  <p style={{ maxWidth: "220px", textAlign: "center" }}>
                    Royal corporate precision with a Desi heart. Built in Indore, empowering India.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="container">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
              <div>
                <span className="tagline">Service Universe</span>
                <h2 style={{ fontSize: "2.6rem", marginTop: "20px" }}>A multi-vertical powerhouse designed for you</h2>
                <p style={{ marginTop: "16px", maxWidth: "540px" }}>
                  We curate experts, partners, and assets under the Sahukar governance model—ensuring precision, safety,
                  and speed across every engagement.
                </p>
              </div>
              <Link href="#contact" className="cta-secondary" style={{ whiteSpace: "nowrap" }}>
                Request Custom Deck
              </Link>
            </div>
            <div
              className="grid"
              style={{
                marginTop: "48px",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))"
              }}
            >
              {services.map((service) => (
                <article
                  key={service.title}
                  className="surface service-card"
                  style={{
                    padding: "28px",
                    display: "grid",
                    gap: "18px",
                    minHeight: "270px",
                    borderRadius: "22px"
                  }}
                >
                  <h3 style={{ fontSize: "1.35rem" }}>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "10px" }}>
                    {service.highlights.map((highlight) => (
                      <li key={highlight} style={{ display: "flex", gap: "10px", color: "var(--silver)" }}>
                        <span aria-hidden style={{ color: "var(--accent)" }}>
                          ●
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="ecosystem">
          <div className="container">
            <div className="surface" style={{ padding: "54px", position: "relative", overflow: "hidden" }}>
              <div
                style={{
                  display: "grid",
                  gap: "32px",
                  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))"
                }}
              >
                <div style={{ display: "grid", gap: "18px" }}>
                  <span className="tagline">Sahukar Ecosystem</span>
                  <h2 style={{ fontSize: "2.4rem" }}>When you engage Sahukar, you engage an entire command center.</h2>
                  <p>
                    Our promise is simple: one relationship, infinite solutions. Sahukar Group integrates verified
                    partners, proprietary playbooks, and agile leadership to deliver on complex mandates without
                    compromise.
                  </p>
                </div>
                <div style={{ display: "grid", gap: "18px" }}>
                  {ecosystemPillars.map((pillar) => (
                    <div key={pillar.label} className="silk-border">
                      <h3 style={{ fontSize: "1.1rem", marginBottom: "10px" }}>{pillar.label}</h3>
                      <p>{pillar.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: "auto 40px -50px auto",
                  width: "220px",
                  height: "220px",
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(200, 200, 200, 0.28), rgba(80, 80, 80, 0.1), transparent)",
                  filter: "blur(0.5px)"
                }}
              />
            </div>
            <div
              className="surface"
              style={{
                marginTop: "36px",
                padding: "36px",
                display: "grid",
                gap: "16px"
              }}
            >
              <h3 style={{ fontSize: "1.2rem" }}>Industries We Champion</h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "16px"
                }}
              >
                {industries.map((industry) => (
                  <div
                    key={industry}
                    className="silk-border"
                    style={{
                      padding: "18px",
                      fontSize: "0.95rem",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase"
                    }}
                  >
                    {industry}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="founder">
          <div className="container">
            <div
              className="surface"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(260px, 320px) 1fr",
                gap: "48px",
                padding: "54px"
              }}
            >
              <div
                className="silk-border"
                style={{
                  display: "grid",
                  placeItems: "center",
                  padding: "36px",
                  position: "relative"
                }}
              >
                <div
                  style={{
                    width: "180px",
                    height: "220px",
                    borderRadius: "28px",
                    background:
                      "linear-gradient(140deg, rgba(220,220,220,0.15), rgba(130,130,130,0.25)), url('https://images.unsplash.com/photo-1520342868574-5fa3804e551c?auto=format&fit=crop&w=400&q=80')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    border: "1px solid rgba(255,255,255,0.18)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.35)"
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: "-30px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "rgba(12,12,16,0.86)",
                    padding: "16px 22px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.18)",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    fontSize: "0.75rem"
                  }}
                >
                  Krishna Sahukar · Founder
                </div>
              </div>
              <div style={{ display: "grid", gap: "22px" }}>
                <span className="tagline">Leadership Voice</span>
                <h2 style={{ fontSize: "2.4rem" }}>“We blend royal discipline with Indori warmth.”</h2>
                <p>
                  Krishna Sahukar started with a simple promise—solve hard problems without complicating life. Today, the
                  Sahukar Group stands as Indore&apos;s trusted bridge between local aspirations and global standards.
                  We champion relationships, governance, and relentless execution.
                </p>
                <div
                  style={{
                    display: "grid",
                    gap: "18px",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))"
                  }}
                >
                  {[
                    { metric: "24+ Verticals", detail: "Curated under a single signature to serve your every need." },
                    { metric: "Indore HQ", detail: "Rooted in Madhya Pradesh; collaborating across India & overseas." }
                  ].map((item) => (
                    <div key={item.metric} className="silk-border">
                      <h3 style={{ marginBottom: "10px" }}>{item.metric}</h3>
                      <p>{item.detail}</p>
                    </div>
                  ))}
                </div>
                <Link href="#contact" className="cta-primary" style={{ justifySelf: "flex-start" }}>
                  Speak with the Founder
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="process">
          <div className="container">
            <div style={{ display: "grid", gap: "24px", marginBottom: "32px" }}>
              <span className="tagline">Engagement Model</span>
              <h2 style={{ fontSize: "2.5rem" }}>A command protocol engineered for clarity</h2>
              <p style={{ maxWidth: "600px" }}>
                Every mandate moves through an audited workflow. You stay in control while Sahukar Group orchestrates
                the mission window, resources, and outcomes.
              </p>
            </div>
            <div
              className="grid"
              style={{
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))"
              }}
            >
              {process.map((stage, idx) => (
                <div
                  key={stage.step}
                  className="surface process-card"
                  style={{
                    padding: "28px",
                    display: "grid",
                    gap: "12px",
                    borderRadius: "22px"
                  }}
                >
                  <span style={{ color: "var(--accent)", letterSpacing: "0.12em" }}>
                    STEP {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3>{stage.step}</h3>
                  <p>{stage.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div
              className="surface"
              style={{
                padding: "42px",
                display: "grid",
                gap: "32px",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                alignItems: "center"
              }}
            >
              <div style={{ display: "grid", gap: "14px" }}>
                <span className="tagline">Trust & Assurance</span>
                <h2 style={{ fontSize: "2.1rem" }}>Governed by ethics, powered by performance</h2>
                <p>
                  Each engagement comes with confidentiality, compliance logs, and real-time transparency. Sahukar Group
                  is built for long-term relationships that accelerate your growth journey.
                </p>
              </div>
              <div
                style={{
                  display: "grid",
                  gap: "14px"
                }}
              >
                {[
                  "ISO-inspired operating checklists for mission-critical outcomes.",
                  "Background-verified partner network with Sahukar oversight.",
                  "Single-window reporting dashboard for every client."
                ].map((point) => (
                  <div key={point} className="silk-border" style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <span aria-hidden style={{ color: "var(--accent)", fontSize: "1.2rem" }}>
                      ◆
                    </span>
                    <p style={{ color: "var(--silver)" }}>{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="container">
            <div className="surface" style={{ padding: "52px", display: "grid", gap: "38px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "22px", justifyContent: "space-between" }}>
                <div>
                  <span className="tagline">Connect with Sahukar</span>
                  <h2 style={{ fontSize: "2.4rem", marginTop: "20px" }}>Partner with a team built on trust</h2>
                  <p style={{ marginTop: "12px", maxWidth: "520px" }}>
                    Share your requirement—corporate, personal, or community. Our command desk responds within 24 hours
                    with a tailored roadmap.
                  </p>
                </div>
                <div className="silk-border" style={{ padding: "20px 26px", minWidth: "260px" }}>
                  <h3 style={{ fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.12em" }}>
                    Head Office · Indore
                  </h3>
                  <p style={{ marginTop: "10px", color: "var(--silver)" }}>
                    3rd Floor, Signature Business Hub,
                    <br />
                    Vijay Nagar, Indore, Madhya Pradesh
                  </p>
                </div>
              </div>
              <div
                style={{
                  display: "grid",
                  gap: "24px",
                  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))"
                }}
              >
                {[
                  {
                    label: "Direct Line",
                    detail: "+91 93000 12345",
                    action: "Call Now",
                    href: "tel:+919300012345"
                  },
                  {
                    label: "Corporate Desk",
                    detail: "connect@sahukargroup.in",
                    action: "Email",
                    href: "mailto:connect@sahukargroup.in"
                  },
                  {
                    label: "Command Desk",
                    detail: "Mon - Sat · 09:30 to 20:00 IST",
                    action: "Schedule Meeting",
                    href: "https://cal.com"
                  }
                ].map((contact) => (
                  <div key={contact.label} className="silk-border" style={{ display: "grid", gap: "10px" }}>
                    <span style={{ color: "var(--accent)", letterSpacing: "0.12em" }}>{contact.label}</span>
                    <h3 style={{ fontSize: "1.2rem" }}>{contact.detail}</h3>
                    <Link href={contact.href} className="cta-secondary" style={{ justifyContent: "center" }}>
                      {contact.action}
                    </Link>
                  </div>
                ))}
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "18px",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between"
                }}
              >
                <div>
                  <h3 style={{ fontSize: "1rem", letterSpacing: "0.16em", textTransform: "uppercase" }}>
                    Follow the Sahukar Journey
                  </h3>
                </div>
                <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                  {socialLinks.map((link) => (
                    <Link key={link.label} href={link.href} className="cta-secondary" target="_blank">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ padding: "40px 0", borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
        <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <div className="logo-emblem" style={{ width: "42px", height: "48px" }}>
              <span>S</span>
            </div>
            <div>
              <strong style={{ letterSpacing: "0.08em" }}>Sahukar Group</strong>
              <p style={{ fontSize: "0.78rem" }}>All Problem, One Solution – Sahukar Group. Connect Me.</p>
            </div>
          </div>
          <div style={{ fontSize: "0.8rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)" }}>
            © {new Date().getFullYear()} Sahukar Group · Indore · All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
