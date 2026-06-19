"use client";

import { motion } from "framer-motion";
import {
  Wind,
  Sun,
  Zap,
  Droplets,
  Radio,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Gauge,
  Battery,
  Repeat,
  Target,
  Globe,
  Shield,
} from "lucide-react";
import Link from "next/link";

const heroStats = [
  { value: "35+ GW", label: "Total Capacity" },
  { value: "5", label: "Energy Solutions" },
  { value: "95%", label: "Renewable Mix" },
  { value: "12", label: "Markets" },
];

const windFeatures = [
  {
    icon: Gauge,
    title: "Utility-Scale",
    description: "Projects ranging from 100 MW to 1+ GW capacity",
  },
  {
    icon: TrendingUp,
    title: "18 GW Portfolio",
    description: "Our largest and most mature energy segment",
  },
  {
    icon: Globe,
    title: "Multi-Market",
    description: "Operating across North America, Europe, and Asia",
  },
  {
    icon: Shield,
    title: "Long-Term PPAs",
    description: "20-25 year contracts with utilities and corporations",
  },
];

const solarFeatures = [
  {
    icon: Battery,
    title: "Integrated Storage",
    description: "Solar + battery systems for 24/7 clean power delivery",
  },
  {
    icon: TrendingUp,
    title: "12 GW Capacity",
    description: "Fastest-growing segment in our portfolio",
  },
  {
    icon: Sun,
    title: "Advanced Tech",
    description: "Bifacial panels, single-axis trackers, AI optimization",
  },
  {
    icon: Repeat,
    title: "Grid Flexibility",
    description: "Storage enables peak shifting and grid stabilization",
  },
];

const gasFeatures = [
  {
    icon: Zap,
    title: "Flexible Generation",
    description: "Quick-start capacity to support renewable integration",
  },
  {
    icon: Gauge,
    title: "3 GW Capacity",
    description: "Strategic assets for grid reliability and peak demand",
  },
  {
    icon: Shield,
    title: "High Efficiency",
    description: "Combined-cycle plants with 60%+ efficiency ratings",
  },
  {
    icon: Target,
    title: "Transition Role",
    description: "Bridging to 100% renewable grid with reliable backup",
  },
];

const hydrogenFeatures = [
  {
    icon: Droplets,
    title: "Green Hydrogen",
    description: "Produced using 100% renewable electricity via electrolysis",
  },
  {
    icon: TrendingUp,
    title: "$2B Investment",
    description: "Multi-year commitment to hydrogen infrastructure",
  },
  {
    icon: Target,
    title: "Industrial Focus",
    description: "Steel, cement, chemicals — hard-to-decarbonize sectors",
  },
  {
    icon: Globe,
    title: "Pilot Projects",
    description: "Early-stage facilities in Texas, California, and Europe",
  },
];

const transmissionFeatures = [
  {
    icon: Radio,
    title: "High-Voltage Lines",
    description: "Moving renewable energy from generation to demand centers",
  },
  {
    icon: Gauge,
    title: "2,400 km Built",
    description: "Critical infrastructure connecting wind/solar to grid",
  },
  {
    icon: Globe,
    title: "Multi-State",
    description: "Cross-border transmission enabling regional markets",
  },
  {
    icon: Shield,
    title: "Grid Modernization",
    description: "Supporting resilience, reliability, and renewable integration",
  },
];

const impactStats = [
  { value: "8M+", label: "Homes Powered Annually", icon: "🏡" },
  { value: "25M", label: "Tons CO₂ Avoided/Year", icon: "🌍" },
  { value: "150+", label: "Active Energy Projects", icon: "⚡" },
  { value: "99.7%", label: "Uptime Reliability", icon: "✅" },
];

export default function EnergySolutionsPage() {
  return (
    <>
      {/* Hero Section */}
      <section
        id="hero"
        style={{
          position: "relative",
          minHeight: "65vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background: "linear-gradient(180deg, #0f0804 0%, #1c0e08 100%)",
          marginTop: 72,
        }}
      >
        {/* Background Image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1920&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.22,
          }}
        />

        {/* Gradient Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(124,45,18,0.88) 0%, rgba(28,14,8,0.92) 100%)",
          }}
        />

        {/* Content */}
        <div
          className="container-wide"
          style={{
            position: "relative",
            zIndex: 10,
            textAlign: "center",
            padding: "120px 24px 80px",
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
                background: "rgba(249,115,22,0.15)",
                border: "1px solid rgba(249,115,22,0.3)",
                borderRadius: 50,
                padding: "8px 20px",
                marginBottom: 24,
              }}
            >
              <Zap size={14} color="#f97316" />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#f97316",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                Energy Solutions
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontSize: "clamp(38px, 5vw, 60px)",
                fontWeight: 900,
                lineHeight: 1.15,
                color: "#ffffff",
                marginBottom: 20,
                maxWidth: 920,
                margin: "0 auto 20px",
              }}
            >
              Diversified Energy{" "}
              <span className="gradient-text">Portfolio</span>
            </h1>

            {/* Subheadline */}
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.75)",
                maxWidth: 760,
                margin: "0 auto 40px",
              }}
            >
              From utility-scale wind and solar to energy storage, clean
              hydrogen, and transmission infrastructure — we develop,
              build, and operate the full spectrum of clean energy
              solutions.
            </p>

            {/* Stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(140px, 1fr))",
                gap: 24,
                maxWidth: 700,
                margin: "0 auto",
              }}
            >
              {heroStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(249,115,22,0.3)",
                    borderRadius: 14,
                    padding: "20px 16px",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 900,
                      color: "#f97316",
                      lineHeight: 1,
                      marginBottom: 6,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.7)",
                      letterSpacing: "0.3px",
                    }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Wind Energy */}
      <section
        id="wind"
        className="section-padding"
        style={{ background: "#fafaf9" }}
      >
        <div className="container-wide">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: 64,
              alignItems: "center",
            }}
          >
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                borderRadius: 24,
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                order: 1,
              }}
            >
              <div
                style={{
                  height: 480,
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800&auto=format&fit=crop')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ order: 2 }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background:
                      "linear-gradient(135deg, #0284c7, #0ea5e9)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 8px 24px rgba(14,165,233,0.3)",
                  }}
                >
                  <Wind size={24} color="#fff" />
                </div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#0ea5e9",
                    textTransform: "uppercase",
                    letterSpacing: "1.2px",
                  }}
                >
                  Wind Energy
                </span>
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 44px)",
                  fontWeight: 800,
                  color: "#1c1917",
                  marginBottom: 16,
                  lineHeight: 1.2,
                }}
              >
                Utility-Scale Wind Power
              </h2>

              <p
                style={{
                  fontSize: 16,
                  color: "#57534e",
                  lineHeight: 1.8,
                  marginBottom: 28,
                }}
              >
                Wind energy is our largest and most mature segment. We've
                developed over 18 gigawatts of utility-scale wind capacity
                across North America, Europe, and Asia — powering millions
                of homes with clean, reliable electricity.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: 20,
                  marginBottom: 32,
                }}
              >
                {windFeatures.map((feature, i) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    style={{
                      display: "flex",
                      gap: 12,
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        background: "rgba(14,165,233,0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <feature.icon size={18} color="#0ea5e9" />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 15,
                          fontWeight: 700,
                          color: "#1c1917",
                          marginBottom: 4,
                        }}
                      >
                        {feature.title}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: "#78716c",
                          lineHeight: 1.5,
                        }}
                      >
                        {feature.description}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(14,165,233,0.08)",
                  border: "1px solid rgba(14,165,233,0.2)",
                  borderRadius: 10,
                  padding: "12px 20px",
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#0ea5e9",
                }}
              >
                <CheckCircle size={18} />
                18 GW Installed Capacity
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solar + Storage */}
      <section
        id="solar"
        className="section-padding"
        style={{
          background:
            "linear-gradient(180deg, #1c0e08 0%, #0f0804 100%)",
        }}
      >
        <div className="container-wide">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: 64,
              alignItems: "center",
            }}
          >
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ order: 2 }}
              className="order-desktop-1"
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background:
                      "linear-gradient(135deg, #d97706, #f59e0b)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 8px 24px rgba(245,158,11,0.3)",
                  }}
                >
                  <Sun size={24} color="#fff" />
                </div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#f59e0b",
                    textTransform: "uppercase",
                    letterSpacing: "1.2px",
                  }}
                >
                  Solar + Storage
                </span>
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 44px)",
                  fontWeight: 800,
                  color: "#ffffff",
                  marginBottom: 16,
                  lineHeight: 1.2,
                }}
              >
                Solar Arrays with Integrated Storage
              </h2>

              <p
                style={{
                  fontSize: 16,
                  color: "rgba(255,255,255,0.7)",
                  lineHeight: 1.8,
                  marginBottom: 28,
                }}
              >
                Our fastest-growing segment combines utility-scale solar
                farms with grid-scale battery storage — delivering clean
                power around the clock. With 12 GW of capacity, we're
                enabling the 24/7 renewable grid of the future.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: 20,
                  marginBottom: 32,
                }}
              >
                {solarFeatures.map((feature, i) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    style={{
                      display: "flex",
                      gap: 12,
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        background: "rgba(245,158,11,0.15)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <feature.icon size={18} color="#f59e0b" />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 15,
                          fontWeight: 700,
                          color: "#ffffff",
                          marginBottom: 4,
                        }}
                      >
                        {feature.title}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: "rgba(255,255,255,0.5)",
                          lineHeight: 1.5,
                        }}
                      >
                        {feature.description}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(245,158,11,0.12)",
                  border: "1px solid rgba(245,158,11,0.3)",
                  borderRadius: 10,
                  padding: "12px 20px",
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#f59e0b",
                }}
              >
                <CheckCircle size={18} />
                12 GW Solar + 4 GWh Storage
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                borderRadius: 24,
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
                order: 1,
              }}
              className="order-desktop-2"
            >
              <div
                style={{
                  height: 480,
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&auto=format&fit=crop')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Natural Gas */}
      <section
        id="gas"
        className="section-padding"
        style={{ background: "#fafaf9" }}
      >
        <div className="container-wide">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: 64,
              alignItems: "center",
            }}
          >
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                borderRadius: 24,
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                order: 1,
              }}
            >
              <div
                style={{
                  height: 480,
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=800&auto=format&fit=crop')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ order: 2 }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background:
                      "linear-gradient(135deg, #7c3aed, #8b5cf6)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 8px 24px rgba(139,92,246,0.3)",
                  }}
                >
                  <Zap size={24} color="#fff" />
                </div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#8b5cf6",
                    textTransform: "uppercase",
                    letterSpacing: "1.2px",
                  }}
                >
                  Natural Gas
                </span>
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 44px)",
                  fontWeight: 800,
                  color: "#1c1917",
                  marginBottom: 16,
                  lineHeight: 1.2,
                }}
              >
                Flexible, Reliable Generation
              </h2>

              <p
                style={{
                  fontSize: 16,
                  color: "#57534e",
                  lineHeight: 1.8,
                  marginBottom: 28,
                }}
              >
                Our 3 GW natural gas portfolio provides fast-ramping,
                flexible generation that supports renewable integration and
                grid reliability. These highly efficient combined-cycle
                plants play a critical transition role as we build toward a
                100% renewable grid.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: 20,
                  marginBottom: 32,
                }}
              >
                {gasFeatures.map((feature, i) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    style={{
                      display: "flex",
                      gap: 12,
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        background: "rgba(139,92,246,0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <feature.icon size={18} color="#8b5cf6" />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 15,
                          fontWeight: 700,
                          color: "#1c1917",
                          marginBottom: 4,
                        }}
                      >
                        {feature.title}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: "#78716c",
                          lineHeight: 1.5,
                        }}
                      >
                        {feature.description}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(139,92,246,0.08)",
                  border: "1px solid rgba(139,92,246,0.2)",
                  borderRadius: 10,
                  padding: "12px 20px",
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#8b5cf6",
                }}
              >
                <CheckCircle size={18} />
                3 GW Gas Capacity
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Clean Hydrogen */}
      <section
        id="hydrogen"
        className="section-padding"
        style={{
          background:
            "linear-gradient(180deg, #1c0e08 0%, #0f0804 100%)",
        }}
      >
        <div className="container-wide">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: 64,
              alignItems: "center",
            }}
          >
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ order: 2 }}
              className="order-desktop-1"
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background:
                      "linear-gradient(135deg, #0891b2, #06b6d4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 8px 24px rgba(6,182,212,0.3)",
                  }}
                >
                  <Droplets size={24} color="#fff" />
                </div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#06b6d4",
                    textTransform: "uppercase",
                    letterSpacing: "1.2px",
                  }}
                >
                  Clean Hydrogen
                </span>
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 44px)",
                  fontWeight: 800,
                  color: "#ffffff",
                  marginBottom: 16,
                  lineHeight: 1.2,
                }}
              >
                Green Hydrogen Infrastructure
              </h2>

              <p
                style={{
                  fontSize: 16,
                  color: "rgba(255,255,255,0.7)",
                  lineHeight: 1.8,
                  marginBottom: 28,
                }}
              >
                We're investing $2 billion in green hydrogen production —
                using 100% renewable electricity to produce zero-carbon fuel
                for industrial decarbonization. Early-stage pilot projects
                are underway in Texas, California, and Europe.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: 20,
                  marginBottom: 32,
                }}
              >
                {hydrogenFeatures.map((feature, i) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    style={{
                      display: "flex",
                      gap: 12,
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        background: "rgba(6,182,212,0.15)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <feature.icon size={18} color="#06b6d4" />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 15,
                          fontWeight: 700,
                          color: "#ffffff",
                          marginBottom: 4,
                        }}
                      >
                        {feature.title}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: "rgba(255,255,255,0.5)",
                          lineHeight: 1.5,
                        }}
                      >
                        {feature.description}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(6,182,212,0.12)",
                  border: "1px solid rgba(6,182,212,0.3)",
                  borderRadius: 10,
                  padding: "12px 20px",
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#06b6d4",
                }}
              >
                <CheckCircle size={18} />
                $2B Investment Pipeline
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                borderRadius: 24,
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
                order: 1,
              }}
              className="order-desktop-2"
            >
              <div
                style={{
                  height: 480,
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&auto=format&fit=crop')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Transmission Infrastructure */}
      <section
        id="transmission"
        className="section-padding"
        style={{ background: "#fafaf9" }}
      >
        <div className="container-wide">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: 64,
              alignItems: "center",
            }}
          >
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                borderRadius: 24,
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                order: 1,
              }}
            >
              <div
                style={{
                  height: 480,
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1509390144510-36834e1af1a1?w=800&auto=format&fit=crop')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ order: 2 }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background:
                      "linear-gradient(135deg, #c2410c, #f97316)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 8px 24px rgba(249,115,22,0.3)",
                  }}
                >
                  <Radio size={24} color="#fff" />
                </div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#f97316",
                    textTransform: "uppercase",
                    letterSpacing: "1.2px",
                  }}
                >
                  Transmission
                </span>
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 44px)",
                  fontWeight: 800,
                  color: "#1c1917",
                  marginBottom: 16,
                  lineHeight: 1.2,
                }}
              >
                High-Voltage Transmission Lines
              </h2>

              <p
                style={{
                  fontSize: 16,
                  color: "#57534e",
                  lineHeight: 1.8,
                  marginBottom: 28,
                }}
              >
                Renewable energy is only useful if it can reach demand
                centers. We've built 2,400 km of high-voltage transmission
                infrastructure connecting wind farms and solar arrays to the
                grid — enabling the energy transition at scale.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: 20,
                  marginBottom: 32,
                }}
              >
                {transmissionFeatures.map((feature, i) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    style={{
                      display: "flex",
                      gap: 12,
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        background: "rgba(249,115,22,0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <feature.icon size={18} color="#f97316" />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 15,
                          fontWeight: 700,
                          color: "#1c1917",
                          marginBottom: 4,
                        }}
                      >
                        {feature.title}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: "#78716c",
                          lineHeight: 1.5,
                        }}
                      >
                        {feature.description}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(249,115,22,0.08)",
                  border: "1px solid rgba(249,115,22,0.2)",
                  borderRadius: 10,
                  padding: "12px 20px",
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#f97316",
                }}
              >
                <CheckCircle size={18} />
                2,400 km Transmission Built
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section
        style={{
          background:
            "linear-gradient(135deg, #065f46 0%, #059669 50%, #10b981 100%)",
          padding: "80px 0",
        }}
      >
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
                fontSize: "clamp(32px, 4vw, 46px)",
                fontWeight: 900,
                color: "#ffffff",
                marginBottom: 16,
                lineHeight: 1.2,
              }}
            >
              Real-World Impact
            </h2>
            <p
              style={{
                fontSize: 17,
                color: "rgba(255,255,255,0.85)",
                maxWidth: 640,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              Our diversified energy portfolio delivers measurable impact
              every single day.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 32,
            }}
          >
            {impactStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  background: "rgba(255,255,255,0.12)",
                  borderRadius: 20,
                  padding: "32px 24px",
                  textAlign: "center",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <div
                  style={{
                    fontSize: 40,
                    marginBottom: 12,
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
                    marginBottom: 10,
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.8)",
                    letterSpacing: "0.3px",
                  }}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
            <div style={{ fontSize: 48, marginBottom: 20 }}>⚡</div>

            <h2
              style={{
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 900,
                color: "#ffffff",
                marginBottom: 16,
                lineHeight: 1.2,
              }}
            >
              Ready to Power Your Future?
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
              Whether you're a utility, corporation, or government —
              explore how SunPulse can deliver reliable clean energy for
              your long-term needs.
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
                  Request a Consultation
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
                  View Our Projects
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Responsive CSS */}
      <style jsx global>{`
        @media (max-width: 768px) {
          .order-desktop-1 {
            order: 1 !important;
          }
          .order-desktop-2 {
            order: 2 !important;
          }
        }
      `}</style>
    </>
  );
}