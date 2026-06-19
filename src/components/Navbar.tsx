"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Zap, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Company",
    href: "/about",
    children: [
      { label: "About SunPulse", href: "/about" },
      { label: "Sustainability", href: "/sustainability" },
    ],
  },
  { label: "Energy Solutions", href: "/energy-solutions" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  const isHomePage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const navSolid = scrolled || !isHomePage || mobileOpen;

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          transition: "all 0.35s ease",
          background: navSolid
            ? "rgba(28, 14, 8, 0.97)"
            : "transparent",
          backdropFilter: navSolid ? "blur(20px)" : "none",
          borderBottom: navSolid
            ? "1px solid rgba(249,115,22,0.15)"
            : "1px solid transparent",
          boxShadow: navSolid
            ? "0 4px 30px rgba(0,0,0,0.3)"
            : "none",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 72,
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none" }}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              style={{ display: "flex", alignItems: "center", gap: 10 }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background:
                    "linear-gradient(135deg, #c2410c, #f97316)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 16px rgba(249,115,22,0.4)",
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
                    letterSpacing: "-0.3px",
                  }}
                >
                  Sun<span style={{ color: "#f97316" }}>Pulse</span>
                </div>
                <div
                  style={{
                    fontSize: 9,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.5)",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    marginTop: 1,
                  }}
                >
                  Energy
                </div>
              </div>
            </motion.div>
          </Link>

          {/* Desktop Nav */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
            className="hidden-mobile"
          >
            {navLinks.map((link) => (
              <div
                key={link.label}
                style={{ position: "relative" }}
                onMouseEnter={() =>
                  link.children
                    ? setActiveDropdown(link.label)
                    : setActiveDropdown(null)
                }
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  style={{ textDecoration: "none" }}
                >
                  <motion.div
                    whileHover={{ color: "#f97316" }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      padding: "8px 14px",
                      borderRadius: 8,
                      fontSize: 14,
                      fontWeight: 600,
                      color:
                        pathname === link.href
                          ? "#f97316"
                          : "rgba(255,255,255,0.85)",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      background:
                        pathname === link.href
                          ? "rgba(249,115,22,0.1)"
                          : "transparent",
                    }}
                  >
                    {link.label}
                    {link.children && (
                      <ChevronDown
                        size={13}
                        style={{
                          transition: "transform 0.2s",
                          transform:
                            activeDropdown === link.label
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                        }}
                      />
                    )}
                  </motion.div>
                </Link>

                {/* Dropdown */}
                <AnimatePresence>
                  {link.children &&
                    activeDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        style={{
                          position: "absolute",
                          top: "calc(100% + 8px)",
                          left: 0,
                          background: "rgba(28,14,8,0.98)",
                          border: "1px solid rgba(249,115,22,0.2)",
                          borderRadius: 12,
                          padding: "8px",
                          minWidth: 200,
                          boxShadow:
                            "0 20px 60px rgba(0,0,0,0.4)",
                          backdropFilter: "blur(20px)",
                        }}
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            style={{ textDecoration: "none" }}
                          >
                            <motion.div
                              whileHover={{
                                background:
                                  "rgba(249,115,22,0.1)",
                                x: 4,
                              }}
                              style={{
                                padding: "10px 14px",
                                borderRadius: 8,
                                fontSize: 13,
                                fontWeight: 600,
                                color:
                                  pathname === child.href
                                    ? "#f97316"
                                    : "rgba(255,255,255,0.8)",
                                transition: "all 0.2s",
                              }}
                            >
                              {child.label}
                            </motion.div>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Desktop CTA */}
          <div
            style={{ display: "flex", alignItems: "center", gap: 12 }}
            className="hidden-mobile"
          >
            <Link href="/contact" style={{ textDecoration: "none" }}>
              <motion.button
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 6px 24px rgba(249,115,22,0.45)",
                }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background:
                    "linear-gradient(135deg, #c2410c, #f97316)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "10px 22px",
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 4px 16px rgba(249,115,22,0.3)",
                  transition: "all 0.2s ease",
                }}
              >
                Partner With Us
              </motion.button>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="show-mobile"
            style={{
              background: "rgba(249,115,22,0.1)",
              border: "1px solid rgba(249,115,22,0.3)",
              borderRadius: 8,
              padding: 8,
              cursor: "pointer",
              color: "#f97316",
              display: "none",
            }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background:
                "linear-gradient(180deg, #1c0e08 0%, #2d1508 100%)",
              zIndex: 999,
              overflowY: "auto",
              paddingTop: 90,
              paddingBottom: 40,
              paddingLeft: 24,
              paddingRight: 24,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              {navLinks.map((link, i) => (
                <div key={link.label}>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <Link
                      href={link.href}
                      style={{ textDecoration: "none" }}
                    >
                      <div
                        style={{
                          padding: "16px 20px",
                          borderRadius: 12,
                          fontSize: 18,
                          fontWeight: 700,
                          color:
                            pathname === link.href
                              ? "#f97316"
                              : "rgba(255,255,255,0.9)",
                          background:
                            pathname === link.href
                              ? "rgba(249,115,22,0.1)"
                              : "transparent",
                          borderLeft:
                            pathname === link.href
                              ? "3px solid #f97316"
                              : "3px solid transparent",
                        }}
                      >
                        {link.label}
                      </div>
                    </Link>
                  </motion.div>

                  {link.children &&
                    link.children.map((child, ci) => (
                      <motion.div
                        key={child.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: i * 0.07 + ci * 0.05 + 0.1,
                        }}
                      >
                        <Link
                          href={child.href}
                          style={{ textDecoration: "none" }}
                        >
                          <div
                            style={{
                              padding: "12px 36px",
                              fontSize: 15,
                              fontWeight: 600,
                              color: "rgba(255,255,255,0.6)",
                            }}
                          >
                            — {child.label}
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                </div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                style={{ marginTop: 32 }}
              >
                <Link
                  href="/contact"
                  style={{ textDecoration: "none" }}
                >
                  <button
                    style={{
                      width: "100%",
                      background:
                        "linear-gradient(135deg, #c2410c, #f97316)",
                      color: "#fff",
                      border: "none",
                      borderRadius: 14,
                      padding: "18px 24px",
                      fontSize: 16,
                      fontWeight: 700,
                      cursor: "pointer",
                      boxShadow:
                        "0 6px 24px rgba(249,115,22,0.35)",
                    }}
                  >
                    Partner With Us
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive style injection */}
      <style jsx global>{`
        @media (max-width: 768px) {
          .hidden-mobile {
            display: none !important;
          }
          .show-mobile {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
}