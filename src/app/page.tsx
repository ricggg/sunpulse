"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Wind,
  Sun,
  Zap,
  Droplets,
  Radio,
  TrendingUp,
  Users,
  Globe,
  Building2,
  CheckCircle,
  Calendar,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const stats = [
  { value: "35+", label: "Gigawatts Developed", icon: "⚡" },
  { value: "12", label: "Countries Operating", icon: "🌍" },
  { value: "23", label: "Years of Excellence", icon: "📅" },
  { value: "150+", label: "Active Projects", icon: "🏗️" },
];

const steps = [
  {
    icon: "🔍",
    title: "Develop",
    description:
      "Identify optimal locations, secure permits, and arrange financing for large-scale energy infrastructure.",
  },
  {
    icon: "🏗️",
    title: "Build",
    description:
      "Engineer and construct world-class wind farms, solar arrays, storage facilities, and transmission lines.",
  },
  {
    icon: "⚙️",
    title: "Operate",
    description:
      "Maintain and manage facilities long-term, delivering reliable clean energy to millions.",
  },
];

const segments = [
  {
    icon: Wind,
    color: "#0ea5e9",
    title: "Wind Energy",
    description: "Our largest segment — utility-scale wind farms across North America and Europe.",
    capacity: "18 GW",
  },
  {
    icon: Sun,
    color: "#f59e0b",
    title: "Solar + Storage",
    description: "Rapidly growing solar arrays paired with battery storage for 24/7 clean power.",
    capacity: "12 GW",
  },
  {
    icon: Zap,
    color: "#8b5cf6",
    title: "Natural Gas",
    description: "Flexible, reliable generation to support the energy transition and grid stability.",
    capacity: "3 GW",
  },
  {
    icon: Droplets,
    color: "#06b6d4",
    title: "Clean Hydrogen",
    description: "Early-stage investments in green hydrogen production for industrial decarbonization.",
    capacity: "Pilot Stage",
  },
  {
    icon: Radio,
    color: "#f97316",
    title: "Transmission",
    description: "High-voltage infrastructure moving renewable energy from source to demand centers.",
    capacity: "2,400 km",
  },
];

const buyers = [
  { name: "Google", type: "Tech" },
  { name: "Amazon", type: "Tech" },
  { name: "Microsoft", type: "Tech" },
  { name: "Utility Partners", type: "Utilities" },
  { name: "State Governments", type: "Public" },
  { name: "Corporate PPAs", type: "Enterprise" },
];

const news = [
  {
    tag: "Wind",
    title: "SunPulse Completes 850 MW Texas Wind Farm Expansion",
    date: "March 12, 2026",
    image:
      "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800&auto=format&fit=crop",
  },
  {
    tag: "Solar",
    title: "1.2 GW Solar + Storage Project Breaks Ground in California",
    date: "February 28, 2026",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&auto=format&fit=crop",
  },
  {
    tag: "Hydrogen",
    title: "SunPulse Announces Strategic Green Hydrogen Partnership",
    date: "February 15, 2026",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&auto=format&fit=crop",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background: "linear-gradient(180deg, #0f0804 0%, #1c0e08 100%)",
        }}
      >
        {/* Background Image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1920&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.25,
          }}
        />

        {/* Gradient Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(124,45,18,0.8) 0%, rgba(28,14,8,0.9) 50%, rgba(15,8,4,0.95) 100%)",
          }}
        />

        {/* Content */}
        <div
          className="container-wide"
          style={{
            position: "relative",
            zIndex: 10,
            textAlign: "center",
            paddingTop: 80,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Tag */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(249,115,22,0.1)",
                border: "1px solid rgba(249,115,22,0.3)",
                borderRadius: 50,
                padding: "8px 20px",
                marginBottom: 28,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#f97316",
                  animation: "pulse 2s ease-in-out infinite",
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#f97316",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                Powering the Energy Transition Since 2001
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontSize: "clamp(42px, 6vw, 68px)",
                fontWeight: 900,
                lineHeight: 1.1,
                color: "#ffffff",
                marginBottom: 24,
                maxWidth: 920,
                margin: "0 auto 24px",
              }}
            >
              Building the Future of{" "}
              <span className="gradient-text">Clean Energy</span>{" "}
              Infrastructure
            </h1>

            {/* Subheadline */}
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.7)",
                maxWidth: 680,
                margin: "0 auto 40px",
              }}
            >
              One of the largest independent power producers in the
              U.S., developing, building, and operating utility-scale
              wind, solar, storage, and hydrogen projects across North
              America, Europe, and Asia.
            </p>

            {/* CTAs */}
            <div
              style={{
                display: "flex",
                gap: 16,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <Link href="/projects" style={{ textDecoration: "none" }}>
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    background:
                      "linear-gradient(135deg, #c2410c, #f97316)",
                    color: "#fff",
                    border: "none",
                    borderRadius: 12,
                    padding: "16px 32px",
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    boxShadow: "0 8px 30px rgba(249,115,22,0.35)",
                    transition: "all 0.2s ease",
                  }}
                >
                  Explore Our Projects
                  <ArrowRight size={18} />
                </motion.button>
              </Link>

              <Link href="/contact" style={{ textDecoration: "none" }}>
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    color: "#fff",
                    border: "2px solid rgba(249,115,22,0.4)",
                    borderRadius: 12,
                    padding: "14px 32px",
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    transition: "all 0.2s ease",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  Partner With Us
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            style={{
              position: "absolute",
              bottom: 40,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.4)",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                fontWeight: 600,
              }}
            >
              Scroll to Explore
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut",
              }}
              style={{
                width: 20,
                height: 32,
                border: "2px solid rgba(249,115,22,0.5)",
                borderRadius: 12,
                display: "flex",
                justifyContent: "center",
                paddingTop: 6,
              }}
            >
              <div
                style={{
                  width: 3,
                  height: 6,
                  background: "#f97316",
                  borderRadius: 3,
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section
        style={{
          background:
            "linear-gradient(135deg, #7c2d12 0%, #c2410c 50%, #f97316 100%)",
          padding: "48px 0",
        }}
      >
        <div className="container-wide">
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 32,
            }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: 32,
                    marginBottom: 8,
                  }}
                >
                  {stat.icon}
                </div>
                <div
                  style={{
                    fontSize: 42,
                    fontWeight: 900,
                    color: "#ffffff",
                    lineHeight: 1,
                    marginBottom: 8,
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.8)",
                    letterSpacing: "0.5px",
                  }}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="section-padding" style={{ background: "#fafaf9" }}>
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              textAlign: "center",
              marginBottom: 64,
            }}
          >
            <h2
              style={{
                fontSize: "clamp(32px, 4vw, 46px)",
                fontWeight: 800,
                color: "#1c1917",
                marginBottom: 16,
              }}
            >
              What We Do
            </h2>
            <p
              style={{
                fontSize: 17,
                color: "#57534e",
                maxWidth: 640,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              We manage the entire lifecycle of clean energy
              infrastructure — from initial site selection to decades
              of reliable operation.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 32,
            }}
          >
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -4 }}
                style={{
                  background: "#ffffff",
                  borderRadius: 20,
                  border: "1px solid #e7e5e4",
                  padding: 36,
                  textAlign: "center",
                  boxShadow: "0 6px 30px rgba(0,0,0,0.06)",
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  style={{
                    fontSize: 56,
                    marginBottom: 20,
                  }}
                >
                  {step.icon}
                </div>
                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#1c1917",
                    marginBottom: 12,
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    color: "#57534e",
                    lineHeight: 1.7,
                  }}
                >
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Energy Segments */}
      <section
        className="section-padding"
        style={{
          background:
            "linear-gradient(180deg, #1c0e08 0%, #0f0804 100%)",
        }}
      >
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              textAlign: "center",
              marginBottom: 64,
            }}
          >
            <h2
              style={{
                fontSize: "clamp(32px, 4vw, 46px)",
                fontWeight: 800,
                color: "#ffffff",
                marginBottom: 16,
              }}
            >
              Energy Solutions
            </h2>
            <p
              style={{
                fontSize: 17,
                color: "rgba(255,255,255,0.6)",
                maxWidth: 640,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              A diversified portfolio spanning wind, solar, storage,
              hydrogen, and transmission infrastructure.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
            }}
          >
            {segments.map((segment, i) => (
              <motion.div
                key={segment.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                style={{
                  position: "relative",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(249,115,22,0.2)",
                  borderRadius: 20,
                  padding: 28,
                  overflow: "hidden",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
              >
                {/* Top accent */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: `linear-gradient(90deg, ${segment.color}, #f97316)`,
                  }}
                />

                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: `linear-gradient(135deg, ${segment.color}, #f97316)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                    boxShadow: `0 8px 24px ${segment.color}40`,
                  }}
                >
                  <segment.icon size={24} color="#fff" />
                </div>

                <h3
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: "#ffffff",
                    marginBottom: 8,
                  }}
                >
                  {segment.title}
                </h3>

                <p
                  style={{
                    fontSize: 14,
                    color: "rgba(255,255,255,0.5)",
                    lineHeight: 1.6,
                    marginBottom: 16,
                  }}
                >
                  {segment.description}
                </p>

                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    background: "rgba(249,115,22,0.1)",
                    border: "1px solid rgba(249,115,22,0.3)",
                    borderRadius: 8,
                    padding: "6px 12px",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#f97316",
                  }}
                >
                  <TrendingUp size={14} />
                  {segment.capacity}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            style={{
              marginTop: 48,
              textAlign: "center",
            }}
          >
            <Link
              href="/energy-solutions"
              style={{ textDecoration: "none" }}
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  background: "rgba(249,115,22,0.1)",
                  color: "#f97316",
                  border: "2px solid rgba(249,115,22,0.3)",
                  borderRadius: 12,
                  padding: "14px 28px",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  transition: "all 0.2s ease",
                }}
              >
                Explore All Solutions
                <ArrowRight size={18} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Power Buyers */}
      <section className="section-padding" style={{ background: "#fafaf9" }}>
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              textAlign: "center",
              marginBottom: 48,
            }}
          >
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 38px)",
                fontWeight: 800,
                color: "#1c1917",
                marginBottom: 12,
              }}
            >
              Trusted by Industry Leaders
            </h2>
            <p
              style={{
                fontSize: 16,
                color: "#57534e",
                maxWidth: 580,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              We deliver clean energy through long-term power purchase
              agreements with utilities, governments, and Fortune 500
              companies.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 20,
            }}
          >
            {buyers.map((buyer, i) => (
              <motion.div
                key={buyer.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                style={{
                  background: "#ffffff",
                  border: "1px solid #e7e5e4",
                  borderRadius: 16,
                  padding: "24px 20px",
                  textAlign: "center",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                }}
              >
                <div
                  style={{
                    fontSize: 32,
                    marginBottom: 12,
                  }}
                >
                  {buyer.type === "Tech"
                    ? "💻"
                    : buyer.type === "Utilities"
                    ? "⚡"
                    : buyer.type === "Public"
                    ? "🏛️"
                    : "🏢"}
                </div>
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#1c1917",
                    marginBottom: 4,
                  }}
                >
                  {buyer.name}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: "#a8a29e",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    fontWeight: 600,
                  }}
                >
                  {buyer.type}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Strip */}
      <section
        style={{
          background:
            "linear-gradient(135deg, #065f46 0%, #059669 50%, #10b981 100%)",
          padding: "64px 0",
        }}
      >
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 32,
              flexWrap: "wrap",
            }}
          >
            <div style={{ flex: 1, minWidth: 280 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                  }}
                >
                  🌱
                </div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.8)",
                    textTransform: "uppercase",
                    letterSpacing: "1.2px",
                  }}
                >
                  Sustainability Commitment
                </span>
              </div>

              <h2
                style={{
                  fontSize: "clamp(28px, 4vw, 42px)",
                  fontWeight: 900,
                  color: "#ffffff",
                  marginBottom: 12,
                  lineHeight: 1.2,
                }}
              >
                Leading the Energy Transition
              </h2>

              <p
                style={{
                  fontSize: 16,
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.7,
                  marginBottom: 24,
                  maxWidth: 560,
                }}
              >
                We're committed to decarbonizing the power sector and
                enabling a net-zero future through renewable energy,
                storage, and clean hydrogen infrastructure.
              </p>

              <Link
                href="/sustainability"
                style={{ textDecoration: "none" }}
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    background: "#ffffff",
                    color: "#065f46",
                    border: "none",
                    borderRadius: 12,
                    padding: "14px 28px",
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
                    transition: "all 0.2s ease",
                  }}
                >
                  Our Sustainability Mission
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 20,
              }}
            >
              {[
                { value: "95%", label: "Renewable Portfolio" },
                { value: "25M", label: "Tons CO₂ Avoided/Year" },
                { value: "8M", label: "Homes Powered" },
                { value: "Net Zero", label: "By 2040 Goal" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    borderRadius: 16,
                    padding: "20px 24px",
                    textAlign: "center",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}
                >
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 900,
                      color: "#ffffff",
                      lineHeight: 1,
                      marginBottom: 6,
                    }}
                  >
                    {item.value}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.75)",
                    }}
                  >
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* News & Insights */}
      <section
        id="news"
        className="section-padding"
        style={{ background: "#fafaf9" }}
      >
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              textAlign: "center",
              marginBottom: 56,
            }}
          >
            <h2
              style={{
                fontSize: "clamp(32px, 4vw, 46px)",
                fontWeight: 800,
                color: "#1c1917",
                marginBottom: 16,
              }}
            >
              Latest News & Insights
            </h2>
            <p
              style={{
                fontSize: 17,
                color: "#57534e",
                maxWidth: 640,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              Stay updated on our latest project milestones,
              partnerships, and industry insights.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 28,
            }}
          >
            {news.map((article, i) => (
              <motion.div
                key={article.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                style={{
                  background: "#ffffff",
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "1px solid #e7e5e4",
                  boxShadow: "0 6px 30px rgba(0,0,0,0.06)",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    height: 200,
                    backgroundImage: `url('${article.image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 16,
                      left: 16,
                      background: "#f97316",
                      color: "#fff",
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "6px 12px",
                      borderRadius: 8,
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {article.tag}
                  </div>
                </div>

                <div style={{ padding: 24 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 12,
                    }}
                  >
                    <Calendar size={14} color="#a8a29e" />
                    <span
                      style={{
                        fontSize: 12,
                        color: "#a8a29e",
                        fontWeight: 600,
                      }}
                    >
                      {article.date}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: "#1c1917",
                      lineHeight: 1.4,
                      marginBottom: 16,
                    }}
                  >
                    {article.title}
                  </h3>

                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      color: "#f97316",
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    Read More
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        style={{
          background:
            "linear-gradient(135deg, #7c2d12 0%, #c2410c 50%, #f97316 100%)",
          padding: "80px 0",
        }}
      >
        <div className="container-wide" style={{ textAlign: "center" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div
              style={{
                fontSize: 48,
                marginBottom: 20,
              }}
            >
              ⚡
            </div>

            <h2
              style={{
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 900,
                color: "#ffffff",
                marginBottom: 16,
                lineHeight: 1.2,
              }}
            >
              Ready to Power Your Business with Clean Energy?
            </h2>

            <p
              style={{
                fontSize: 18,
                color: "rgba(255,255,255,0.85)",
                maxWidth: 680,
                margin: "0 auto 36px",
                lineHeight: 1.7,
              }}
            >
              Partner with SunPulse for long-term power purchase
              agreements, project development opportunities, or
              investment in the energy transition.
            </p>

            <div
              style={{
                display: "flex",
                gap: 16,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    background: "#ffffff",
                    color: "#c2410c",
                    border: "none",
                    borderRadius: 12,
                    padding: "16px 36px",
                    fontSize: 16,
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
                    transition: "all 0.2s ease",
                  }}
                >
                  Get In Touch
                  <ArrowRight size={18} />
                </motion.button>
              </Link>

              <Link href="/projects" style={{ textDecoration: "none" }}>
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    color: "#ffffff",
                    border: "2px solid rgba(255,255,255,0.3)",
                    borderRadius: 12,
                    padding: "14px 36px",
                    fontSize: 16,
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    backdropFilter: "blur(10px)",
                    transition: "all 0.2s ease",
                  }}
                >
                  View All Projects
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}