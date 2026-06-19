"use client";

import Link from "next/link";
import { Zap, MapPin, Phone, Mail, ExternalLink } from "lucide-react";

const footerSections = [
  {
    title: "Company",
    links: [
      { label: "About SunPulse", href: "/about" },
      { label: "Leadership", href: "/about#leadership" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "News & Insights", href: "/#news" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Energy Solutions",
    links: [
      { label: "Wind Energy", href: "/energy-solutions#wind" },
      { label: "Solar + Storage", href: "/energy-solutions#solar" },
      { label: "Natural Gas", href: "/energy-solutions#gas" },
      { label: "Clean Hydrogen", href: "/energy-solutions#hydrogen" },
      { label: "Transmission", href: "/energy-solutions#transmission" },
    ],
  },
  {
    title: "Projects",
    links: [
      { label: "Project Portfolio", href: "/projects" },
      { label: "North America", href: "/projects#north-america" },
      { label: "Europe", href: "/projects#europe" },
      { label: "Asia Pacific", href: "/projects#asia" },
      { label: "Power Purchase", href: "/contact" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Partner With Us", href: "/contact" },
      { label: "Investor Relations", href: "/contact#investors" },
      { label: "Media Enquiries", href: "/contact#media" },
      { label: "Community Relations", href: "/contact#community" },
    ],
  },
];

const socials = [
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "YouTube", href: "#" },
];

export default function Footer() {
  return (
    <footer
      style={{
        background:
          "linear-gradient(180deg, #1c0e08 0%, #0f0804 100%)",
        borderTop: "1px solid rgba(249,115,22,0.15)",
        paddingTop: 80,
        paddingBottom: 0,
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Top Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 48,
            paddingBottom: 64,
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {/* Brand Column */}
          <div style={{ gridColumn: "span 1" }}>
            <Link href="/" style={{ textDecoration: "none" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background:
                      "linear-gradient(135deg, #c2410c, #f97316)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow:
                      "0 4px 16px rgba(249,115,22,0.35)",
                  }}
                >
                  <Zap size={20} color="#fff" fill="#fff" />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 20,
                      fontWeight: 800,
                      color: "#ffffff",
                      lineHeight: 1,
                    }}
                  >
                    Sun
                    <span style={{ color: "#f97316" }}>Pulse</span>
                  </div>
                  <div
                    style={{
                      fontSize: 9,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.4)",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                    }}
                  >
                    Energy
                  </div>
                </div>
              </div>
            </Link>

            <p
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.8,
                marginBottom: 24,
                maxWidth: 260,
              }}
            >
              One of the largest independent power producers in the
              U.S., developing the next generation of clean energy
              infrastructure since 2001.
            </p>

            {/* Contact Info */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                marginBottom: 28,
              }}
            >
              {[
                {
                  Icon: MapPin,
                  text: "233 S Wacker Dr, Chicago, IL 60606",
                },
                { Icon: Phone, text: "+1 (312) 800-4400" },
                { Icon: Mail, text: "info@sunpulseenergy.com" },
              ].map(({ Icon, text }) => (
                <div
                  key={text}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 10,
                  }}
                >
                  <Icon
                    size={14}
                    color="#f97316"
                    style={{ marginTop: 2, flexShrink: 0 }}
                  />
                  <span
                    style={{
                      fontSize: 12,
                      color: "rgba(255,255,255,0.5)",
                    }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div style={{ display: "flex", gap: 10 }}>
              {socials.map(({ href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: "rgba(249,115,22,0.1)",
                    border: "1px solid rgba(249,115,22,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#f97316",
                    transition: "all 0.2s ease",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    (
                      e.currentTarget as HTMLAnchorElement
                    ).style.background = "rgba(249,115,22,0.2)";
                    (
                      e.currentTarget as HTMLAnchorElement
                    ).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (
                      e.currentTarget as HTMLAnchorElement
                    ).style.background = "rgba(249,115,22,0.1)";
                    (
                      e.currentTarget as HTMLAnchorElement
                    ).style.transform = "translateY(0)";
                  }}
                >
                  <ExternalLink size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#f97316",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  marginBottom: 20,
                }}
              >
                {section.title}
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      style={{
                        fontSize: 13,
                        color: "rgba(255,255,255,0.5)",
                        textDecoration: "none",
                        transition: "color 0.2s ease",
                        display: "inline-block",
                      }}
                      onMouseEnter={(e) => {
                        (
                          e.currentTarget as HTMLAnchorElement
                        ).style.color = "#f97316";
                      }}
                      onMouseLeave={(e) => {
                        (
                          e.currentTarget as HTMLAnchorElement
                        ).style.color = "rgba(255,255,255,0.5)";
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "24px 0",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <p
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.3)",
            }}
          >
            © 2026 SunPulse Energy Corporation. All rights reserved.
            Registered in Delaware, USA.
          </p>

          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    fontSize: 12,
                    color: "rgba(255,255,255,0.3)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (
                      e.currentTarget as HTMLAnchorElement
                    ).style.color = "#f97316";
                  }}
                  onMouseLeave={(e) => {
                    (
                      e.currentTarget as HTMLAnchorElement
                    ).style.color = "rgba(255,255,255,0.3)";
                  }}
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>

        {/* Certifications Strip */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.05)",
            padding: "20px 0",
            display: "flex",
            alignItems: "center",
            gap: 32,
            flexWrap: "wrap",
          }}
        >
          {[
            "🏅 ISO 50001 Certified",
            "🌿 RE100 Member",
            "⚡ FERC Regulated",
            "🔋 DOE Recognized",
            "🌍 CDP Climate Disclosure",
          ].map((badge) => (
            <span
              key={badge}
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.25)",
                fontWeight: 600,
                letterSpacing: "0.5px",
              }}
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}