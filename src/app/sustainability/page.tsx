"use client";

import { motion } from "framer-motion";
import {
  Leaf,
  Wind,
  Sun,
  Droplets,
  TrendingUp,
  Shield,
  Globe,
  Users,
  ArrowRight,
  CheckCircle,
  Target,
  BarChart3,
  TreePine,
  Recycle,
  Heart,
  Award,
  Zap,
} from "lucide-react";
import Link from "next/link";

const heroStats = [
  { value: "95%", label: "Renewable Energy Mix", icon: "🌿" },
  { value: "25M", label: "Tons CO₂ Avoided/Year", icon: "🌍" },
  { value: "8M+", label: "Homes Powered Clean", icon: "🏡" },
  { value: "2040", label: "Net Zero Target", icon: "🎯" },
];

const esgPillars = [
  {
    icon: Leaf,
    color: "#22c55e",
    letter: "E",
    title: "Environmental",
    subtitle: "Planet-first energy development",
    items: [
      "95% renewable energy portfolio",
      "25M tons CO₂ avoided annually",
      "Biodiversity impact assessments on every project",
      "Zero-waste construction standards",
      "Full lifecycle environmental monitoring",
      "Water stewardship across all facilities",
    ],
  },
  {
    icon: Users,
    color: "#3b82f6",
    letter: "S",
    title: "Social",
    subtitle: "People and communities first",
    items: [
      "1,800+ high-quality jobs created",
      "Community benefit agreements on all projects",
      "$48M invested in local communities (2025)",
      "Indigenous land consultation protocols",
      "Workforce diversity and inclusion programs",
      "STEM education partnerships in 6 states",
    ],
  },
  {
    icon: Shield,
    color: "#f59e0b",
    letter: "G",
    title: "Governance",
    subtitle: "Transparent, accountable leadership",
    items: [
      "Annual ESG disclosure report",
      "CDP Climate Disclosure participant",
      "Independent board sustainability committee",
      "Supplier ESG due diligence program",
      "ISO 50001 energy management certified",
      "Anti-corruption and ethics compliance",
    ],
  },
];

const climateTargets = [
  {
    icon: Target,
    color: "#22c55e",
    title: "Net Zero by 2040",
    description:
      "Achieving net-zero greenhouse gas emissions across all operations and value chain activities by 2040 — 10 years ahead of the Paris Agreement timeline.",
    progress: 68,
    metric: "68% toward net zero pathway",
  },
  {
    icon: Wind,
    color: "#0ea5e9",
    title: "100% Renewable Operations",
    description:
      "Powering all SunPulse offices, data centers, and facilities with 100% renewable electricity by 2028.",
    progress: 84,
    metric: "84% renewable operations today",
  },
  {
    icon: Recycle,
    color: "#8b5cf6",
    title: "Zero Waste Construction",
    description:
      "Achieving zero construction waste to landfill across all new project builds by 2027.",
    progress: 71,
    metric: "71% waste diversion achieved",
  },
  {
    icon: Droplets,
    color: "#06b6d4",
    title: "Water Neutral by 2035",
    description:
      "Offsetting all operational water use through conservation programs and watershed restoration.",
    progress: 45,
    metric: "45% toward water neutrality",
  },
];

const biodiversityActions = [
  {
    icon: "🦅",
    title: "Wildlife Protection",
    description:
      "Comprehensive pre-construction bird and bat surveys. Curtailment protocols on wind turbines during migration. Full wildlife corridor preservation.",
  },
  {
    icon: "🌾",
    title: "Pollinator Habitats",
    description:
      "Solar sites converted to native wildflower meadows beneath panels. Partnering with local farmers to restore 12,000 acres of pollinator habitat.",
  },
  {
    icon: "🌊",
    title: "Marine Ecosystems",
    description:
      "Offshore wind foundations designed as artificial reef structures. Monitoring sea floor biodiversity before, during, and after installation.",
  },
  {
    icon: "🌳",
    title: "Forest Conservation",
    description:
      "3-for-1 reforestation policy for any land cleared during construction. 2.4 million trees planted across project sites since 2018.",
  },
];

const communityPrograms = [
  {
    icon: Heart,
    color: "#ef4444",
    title: "Community Benefit Agreements",
    description:
      "Every project includes a legally binding Community Benefit Agreement ensuring local hiring, education investment, and revenue sharing.",
    stat: "100%",
    statLabel: "of projects have CBAs",
  },
  {
    icon: TrendingUp,
    color: "#22c55e",
    title: "Local Economic Investment",
    description:
      "We prioritize local suppliers, contractors, and workforce. In 2025, 72% of construction spend went to businesses within 50 miles of project sites.",
    stat: "$48M",
    statLabel: "invested locally in 2025",
  },
  {
    icon: Globe,
    color: "#0ea5e9",
    title: "Indigenous Partnerships",
    description:
      "Formal consultation and partnership protocols with Indigenous nations. Revenue-sharing agreements in place across 14 projects.",
    stat: "14",
    statLabel: "Indigenous partnerships",
  },
  {
    icon: Award,
    color: "#f59e0b",
    title: "STEM Education",
    description:
      "SunPulse Foundation scholarships, school programs, and workforce training pipelines in renewable energy across 6 states.",
    stat: "2,400+",
    statLabel: "students supported",
  },
];

const disclosures = [
  {
    name: "Annual ESG Report",
    year: "2025",
    desc: "Full sustainability performance disclosure",
    icon: "📋",
  },
  {
    name: "CDP Climate Response",
    year: "2025",
    desc: "Carbon Disclosure Project submission — A- rating",
    icon: "🌍",
  },
  {
    name: "TCFD Report",
    year: "2025",
    desc: "Task Force on Climate-related Financial Disclosures",
    icon: "📊",
  },
  {
    name: "GRI Standards Report",
    year: "2025",
    desc: "Global Reporting Initiative sustainability metrics",
    icon: "📁",
  },
  {
    name: "Science Based Targets",
    year: "2024",
    desc: "SBTi-validated emissions reduction pathway",
    icon: "🎯",
  },
  {
    name: "ISO 50001 Certificate",
    year: "2024",
    desc: "Energy management system certification",
    icon: "🏅",
  },
];

const impactTimeline = [
  {
    year: "2022",
    co2: "18M",
    homes: "5.2M",
    jobs: "8,400",
  },
  {
    year: "2023",
    co2: "21M",
    homes: "6.8M",
    jobs: "10,200",
  },
  {
    year: "2024",
    co2: "23M",
    homes: "7.4M",
    jobs: "13,600",
  },
  {
    year: "2025",
    co2: "25M",
    homes: "8.1M",
    jobs: "16,800",
  },
];

export default function SustainabilityPage() {
  return (
    <>
      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          minHeight: "65vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background:
            "linear-gradient(180deg, #052e16 0%, #065f46 50%, #059669 100%)",
          marginTop: 72,
        }}
      >
        {/* Background Image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1920&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.15,
          }}
        />

        {/* Gradient Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(5,46,22,0.92) 0%, rgba(6,95,70,0.88) 50%, rgba(5,150,105,0.85) 100%)",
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
                background: "rgba(34,197,94,0.15)",
                border: "1px solid rgba(34,197,94,0.4)",
                borderRadius: 50,
                padding: "8px 20px",
                marginBottom: 24,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#22c55e",
                  animation: "pulse 2s ease-in-out infinite",
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#4ade80",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                Sustainability & ESG
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontSize: "clamp(38px, 5vw, 62px)",
                fontWeight: 900,
                lineHeight: 1.1,
                color: "#ffffff",
                marginBottom: 20,
                maxWidth: 900,
                margin: "0 auto 20px",
              }}
            >
              Leading the{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #4ade80, #22c55e)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Energy Transition
              </span>{" "}
              Responsibly
            </h1>

            {/* Subheadline */}
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.8)",
                maxWidth: 760,
                margin: "0 auto 48px",
              }}
            >
              Sustainability isn't a checkbox for us — it's the reason we
              exist. From net-zero commitments to biodiversity protection
              and community investment, we're building a cleaner world one
              project at a time.
            </p>

            {/* Stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(160px, 1fr))",
                gap: 20,
                maxWidth: 800,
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
                    background: "rgba(255,255,255,0.1)",
                    border: "1px solid rgba(34,197,94,0.3)",
                    borderRadius: 16,
                    padding: "24px 16px",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div style={{ fontSize: 32, marginBottom: 8 }}>
                    {stat.icon}
                  </div>
                  <div
                    style={{
                      fontSize: 36,
                      fontWeight: 900,
                      color: "#4ade80",
                      lineHeight: 1,
                      marginBottom: 8,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.75)",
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

      {/* ESG Pillars */}
      <section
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
              Our ESG Framework
            </h2>
            <p
              style={{
                fontSize: 17,
                color: "#57534e",
                maxWidth: 680,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              Environmental, Social, and Governance principles are
              embedded into every decision — from project development to
              long-term operations.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 32,
            }}
          >
            {esgPillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -4 }}
                style={{
                  position: "relative",
                  background: "#ffffff",
                  borderRadius: 24,
                  padding: "36px 32px",
                  border: "1px solid #e7e5e4",
                  boxShadow: "0 6px 30px rgba(0,0,0,0.06)",
                  overflow: "hidden",
                  transition: "all 0.3s ease",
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
                    background: pillar.color,
                  }}
                />

                {/* Big Letter */}
                <div
                  style={{
                    position: "absolute",
                    top: 20,
                    right: 24,
                    fontSize: 80,
                    fontWeight: 900,
                    color: pillar.color,
                    opacity: 0.06,
                    lineHeight: 1,
                    userSelect: "none",
                  }}
                >
                  {pillar.letter}
                </div>

                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 14,
                    background: `linear-gradient(135deg, ${pillar.color}, ${pillar.color}cc)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                    boxShadow: `0 8px 24px ${pillar.color}30`,
                  }}
                >
                  <pillar.icon size={28} color="#fff" />
                </div>

                <h3
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: "#1c1917",
                    marginBottom: 6,
                  }}
                >
                  {pillar.title}
                </h3>

                <p
                  style={{
                    fontSize: 14,
                    color: "#78716c",
                    marginBottom: 24,
                    fontWeight: 600,
                  }}
                >
                  {pillar.subtitle}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  {pillar.items.map((item) => (
                    <div
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 10,
                      }}
                    >
                      <CheckCircle
                        size={16}
                        color={pillar.color}
                        style={{ flexShrink: 0, marginTop: 2 }}
                      />
                      <span
                        style={{
                          fontSize: 14,
                          color: "#57534e",
                          lineHeight: 1.5,
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Climate Targets */}
      <section
        className="section-padding"
        style={{
          background:
            "linear-gradient(180deg, #052e16 0%, #065f46 100%)",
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
              Climate Commitments
            </h2>
            <p
              style={{
                fontSize: 17,
                color: "rgba(255,255,255,0.7)",
                maxWidth: 680,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              Science-based, time-bound, and publicly accountable
              climate targets across all our operations.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 28,
            }}
          >
            {climateTargets.map((target, i) => (
              <motion.div
                key={target.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: 20,
                  padding: 32,
                  border: "1px solid rgba(34,197,94,0.2)",
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 12,
                    background: `linear-gradient(135deg, ${target.color}, ${target.color}bb)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                    boxShadow: `0 8px 24px ${target.color}30`,
                  }}
                >
                  <target.icon size={26} color="#fff" />
                </div>

                <h3
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: "#ffffff",
                    marginBottom: 10,
                  }}
                >
                  {target.title}
                </h3>

                <p
                  style={{
                    fontSize: 14,
                    color: "rgba(255,255,255,0.65)",
                    lineHeight: 1.7,
                    marginBottom: 24,
                  }}
                >
                  {target.description}
                </p>

                {/* Progress bar */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: "rgba(255,255,255,0.6)",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      Progress
                    </span>
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 800,
                        color: target.color,
                      }}
                    >
                      {target.progress}%
                    </span>
                  </div>

                  <div
                    style={{
                      height: 8,
                      background: "rgba(255,255,255,0.1)",
                      borderRadius: 50,
                      overflow: "hidden",
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{
                        width: `${target.progress}%`,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.2,
                        delay: i * 0.1,
                        ease: "easeOut",
                      }}
                      style={{
                        height: "100%",
                        background: `linear-gradient(90deg, ${target.color}, ${target.color}bb)`,
                        borderRadius: 50,
                      }}
                    />
                  </div>

                  <div
                    style={{
                      fontSize: 12,
                      color: target.color,
                      fontWeight: 600,
                      marginTop: 8,
                    }}
                  >
                    {target.metric}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Biodiversity */}
      <section
        className="section-padding"
        style={{ background: "#fafaf9" }}
      >
        <div className="container-wide">
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(340px, 1fr))",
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
              }}
            >
              <div
                style={{
                  height: 520,
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop')",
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
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background:
                      "linear-gradient(135deg, #059669, #22c55e)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 16px rgba(34,197,94,0.3)",
                  }}
                >
                  <TreePine size={18} color="#fff" />
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#059669",
                    textTransform: "uppercase",
                    letterSpacing: "1.2px",
                  }}
                >
                  Biodiversity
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
                Nature-Positive Energy Development
              </h2>

              <p
                style={{
                  fontSize: 16,
                  color: "#57534e",
                  lineHeight: 1.8,
                  marginBottom: 32,
                }}
              >
                We believe clean energy and healthy ecosystems go hand in
                hand. Every SunPulse project undergoes comprehensive
                biodiversity assessment, and we actively work to leave
                nature better than we found it.
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                {biodiversityActions.map((action, i) => (
                  <motion.div
                    key={action.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    style={{
                      display: "flex",
                      gap: 16,
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        background: "rgba(34,197,94,0.1)",
                        border: "1px solid rgba(34,197,94,0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 24,
                        flexShrink: 0,
                      }}
                    >
                      {action.icon}
                    </div>
                    <div>
                      <h4
                        style={{
                          fontSize: 16,
                          fontWeight: 700,
                          color: "#1c1917",
                          marginBottom: 6,
                        }}
                      >
                        {action.title}
                      </h4>
                      <p
                        style={{
                          fontSize: 14,
                          color: "#57534e",
                          lineHeight: 1.6,
                        }}
                      >
                        {action.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Over Time */}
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
              Impact Over Time
            </h2>
            <p
              style={{
                fontSize: 17,
                color: "rgba(255,255,255,0.6)",
                maxWidth: 680,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              Year-over-year growth in our environmental and social
              impact metrics.
            </p>
          </motion.div>

          {/* Timeline table */}
          <div
            style={{
              overflowX: "auto",
            }}
          >
            <div
              style={{
                minWidth: 640,
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "120px repeat(4, 1fr)",
                  gap: 16,
                  marginBottom: 16,
                  padding: "0 16px",
                }}
              >
                <div />
                {impactTimeline.map((row) => (
                  <div
                    key={row.year}
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      color: "#f97316",
                      textAlign: "center",
                    }}
                  >
                    {row.year}
                  </div>
                ))}
              </div>

              {/* Rows */}
              {[
                {
                  label: "CO₂ Avoided",
                  icon: "🌍",
                  key: "co2" as const,
                  unit: "tons",
                },
                {
                  label: "Homes Powered",
                  icon: "🏡",
                  key: "homes" as const,
                  unit: "homes",
                },
                {
                  label: "Jobs Created",
                  icon: "👷",
                  key: "jobs" as const,
                  unit: "jobs",
                },
              ].map((metric, mi) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: mi * 0.1 }}
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "120px repeat(4, 1fr)",
                    gap: 16,
                    marginBottom: 12,
                    background: "rgba(255,255,255,0.03)",
                    borderRadius: 14,
                    padding: 16,
                    border: "1px solid rgba(249,115,22,0.1)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span style={{ fontSize: 18 }}>
                      {metric.icon}
                    </span>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "rgba(255,255,255,0.7)",
                      }}
                    >
                      {metric.label}
                    </span>
                  </div>
                  {impactTimeline.map((row) => (
                    <div
                      key={`${metric.key}-${row.year}`}
                      style={{ textAlign: "center" }}
                    >
                      <div
                        style={{
                          fontSize: 20,
                          fontWeight: 900,
                          color: "#22c55e",
                          lineHeight: 1,
                          marginBottom: 4,
                        }}
                      >
                        {row[metric.key]}
                      </div>
                      <div
                        style={{
                          fontSize: 10,
                          color: "rgba(255,255,255,0.35)",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                        }}
                      >
                        {metric.unit}
                      </div>
                    </div>
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community Programs */}
      <section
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
              Community Investment
            </h2>
            <p
              style={{
                fontSize: 17,
                color: "#57534e",
                maxWidth: 680,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              We build more than energy infrastructure — we invest in the
              communities that host our projects.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 28,
            }}
          >
            {communityPrograms.map((program, i) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                style={{
                  position: "relative",
                  background: "#ffffff",
                  borderRadius: 20,
                  padding: 32,
                  border: "1px solid #e7e5e4",
                  boxShadow: "0 6px 30px rgba(0,0,0,0.06)",
                  overflow: "hidden",
                  transition: "all 0.3s ease",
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
                    background: program.color,
                  }}
                />

                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 12,
                    background: `linear-gradient(135deg, ${program.color}, ${program.color}bb)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                    boxShadow: `0 8px 24px ${program.color}25`,
                  }}
                >
                  <program.icon size={26} color="#fff" />
                </div>

                <h3
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: "#1c1917",
                    marginBottom: 12,
                  }}
                >
                  {program.title}
                </h3>

                <p
                  style={{
                    fontSize: 14,
                    color: "#57534e",
                    lineHeight: 1.7,
                    marginBottom: 20,
                  }}
                >
                  {program.description}
                </p>

                <div
                  style={{
                    background: `rgba(${program.color === "#ef4444" ? "239,68,68" : program.color === "#22c55e" ? "34,197,94" : program.color === "#0ea5e9" ? "14,165,233" : "245,158,11"},0.08)`,
                    borderRadius: 10,
                    padding: "12px 16px",
                    display: "inline-block",
                  }}
                >
                  <div
                    style={{
                      fontSize: 28,
                      fontWeight: 900,
                      color: program.color,
                      lineHeight: 1,
                      marginBottom: 4,
                    }}
                  >
                    {program.stat}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#78716c",
                    }}
                  >
                    {program.statLabel}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclosures & Reports */}
      <section
        className="section-padding"
        style={{
          background:
            "linear-gradient(180deg, #052e16 0%, #065f46 100%)",
        }}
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
                color: "#ffffff",
                marginBottom: 16,
              }}
            >
              Disclosures & Reports
            </h2>
            <p
              style={{
                fontSize: 17,
                color: "rgba(255,255,255,0.7)",
                maxWidth: 680,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              We hold ourselves accountable through transparent,
              third-party verified sustainability reporting.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {disclosures.map((doc, i) => (
              <motion.div
                key={doc.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -4, scale: 1.01 }}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: 16,
                  padding: 24,
                  border: "1px solid rgba(34,197,94,0.2)",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 10,
                    background:
                      "linear-gradient(135deg, #059669, #22c55e)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    flexShrink: 0,
                  }}
                >
                  {doc.icon}
                </div>

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 6,
                    }}
                  >
                    <h4
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        color: "#ffffff",
                        lineHeight: 1.3,
                      }}
                    >
                      {doc.name}
                    </h4>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#4ade80",
                        background: "rgba(34,197,94,0.1)",
                        padding: "3px 10px",
                        borderRadius: 50,
                      }}
                    >
                      {doc.year}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: 13,
                      color: "rgba(255,255,255,0.5)",
                      lineHeight: 1.5,
                    }}
                  >
                    {doc.desc}
                  </p>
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
            "linear-gradient(135deg, #065f46 0%, #059669 50%, #10b981 100%)",
          padding: "80px 0",
        }}
      >
        <div className="container-wide" style={{ textAlign: "center" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div style={{ fontSize: 48, marginBottom: 20 }}>🌱</div>

            <h2
              style={{
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 900,
                color: "#ffffff",
                marginBottom: 16,
                lineHeight: 1.2,
              }}
            >
              Join Us in Building a Cleaner World
            </h2>

            <p
              style={{
                fontSize: 18,
                color: "rgba(255,255,255,0.88)",
                maxWidth: 680,
                margin: "0 auto 36px",
                lineHeight: 1.7,
              }}
            >
              Partner with SunPulse to meet your renewable energy goals,
              ESG commitments, or sustainability targets through long-term
              clean energy agreements.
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
                    color: "#065f46",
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
                  Talk to Our ESG Team
                  <ArrowRight size={18} />
                </motion.button>
              </Link>

              <Link href="/energy-solutions" style={{ textDecoration: "none" }}>
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    color: "#ffffff",
                    border: "2px solid rgba(255,255,255,0.35)",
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
                  View Our Solutions
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}