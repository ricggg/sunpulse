"use client";

import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Award,
  Users,
  Zap,
  Globe,
  TrendingUp,
  Shield,
  Heart,
  Lightbulb,
  ArrowRight,
  Building2,
  MapPin,
  Calendar,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

const values = [
  {
    icon: Shield,
    color: "#0ea5e9",
    title: "Safety First",
    description:
      "Every project begins and ends with an unwavering commitment to the safety of our people and communities.",
  },
  {
    icon: Lightbulb,
    color: "#f59e0b",
    title: "Innovation",
    description:
      "We continuously push the boundaries of what's possible in clean energy technology and infrastructure.",
  },
  {
    icon: Heart,
    color: "#ef4444",
    title: "Community Partnership",
    description:
      "We build lasting relationships with the communities where we operate, creating shared value and opportunity.",
  },
  {
    icon: TrendingUp,
    color: "#22c55e",
    title: "Operational Excellence",
    description:
      "From development to decades of operation, we deliver reliability, performance, and long-term value.",
  },
  {
    icon: Globe,
    color: "#8b5cf6",
    title: "Sustainability",
    description:
      "Our mission is to accelerate the global energy transition and enable a net-zero future.",
  },
  {
    icon: Users,
    color: "#06b6d4",
    title: "Diversity & Inclusion",
    description:
      "Our strength comes from diverse perspectives, backgrounds, and experiences working together.",
  },
];

const leadership = [
  {
    name: "Michael Chen",
    role: "Chief Executive Officer",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop",
    bio: "Leading SunPulse's strategic vision with 25+ years in energy infrastructure and finance.",
  },
  {
    name: "Sarah Mitchell",
    role: "Chief Operating Officer",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop",
    bio: "Overseeing global operations, project delivery, and asset management across 12 countries.",
  },
  {
    name: "David Rodriguez",
    role: "Chief Financial Officer",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop",
    bio: "Managing capital allocation, investor relations, and financial strategy for $18B in assets.",
  },
  {
    name: "Dr. Emily Watson",
    role: "Chief Technology Officer",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop",
    bio: "Driving innovation in renewable energy, storage systems, and grid integration technology.",
  },
  {
    name: "James Patterson",
    role: "Chief Development Officer",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop",
    bio: "Leading project origination, site acquisition, and development pipeline across North America.",
  },
  {
    name: "Maria Gonzalez",
    role: "Chief Sustainability Officer",
    image:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&auto=format&fit=crop",
    bio: "Championing ESG initiatives, biodiversity protection, and our Net Zero 2040 commitment.",
  },
];

const milestones = [
  {
    year: "2001",
    title: "Company Founded",
    description:
      "SunPulse established in Chicago with a vision to lead the renewable energy revolution.",
  },
  {
    year: "2005",
    title: "First Wind Farm",
    description:
      "Completed our first utility-scale wind project in Iowa — 150 MW capacity.",
  },
  {
    year: "2010",
    title: "1 GW Milestone",
    description:
      "Surpassed 1 gigawatt of installed renewable capacity across North America.",
  },
  {
    year: "2014",
    title: "European Expansion",
    description:
      "Entered European markets with major wind and solar developments in Spain and Germany.",
  },
  {
    year: "2018",
    title: "Storage Integration",
    description:
      "Launched battery storage division, pairing solar and wind with grid-scale batteries.",
  },
  {
    year: "2021",
    title: "10 GW Portfolio",
    description:
      "Operating portfolio reached 10 GW, powering over 3 million homes annually.",
  },
  {
    year: "2023",
    title: "Hydrogen Initiative",
    description:
      "Announced $2B investment in green hydrogen production and infrastructure.",
  },
  {
    year: "2026",
    title: "35+ GW Developed",
    description:
      "Reached 35+ GW of developed capacity, cementing position as a top-5 U.S. IPP.",
  },
];

const recognition = [
  {
    award: "Top 10 U.S. Wind Developer",
    org: "American Clean Power Association",
    year: "2025",
  },
  {
    award: "ESG Excellence Award",
    org: "Global Energy Council",
    year: "2025",
  },
  {
    award: "Best Renewable IPP",
    org: "Energy Intelligence",
    year: "2024",
  },
  {
    award: "Workplace Diversity Leader",
    org: "Forbes",
    year: "2024",
  },
  {
    award: "Innovation in Energy Storage",
    org: "BNEF Summit",
    year: "2023",
  },
  {
    award: "Top Employer - Energy Sector",
    org: "Glassdoor",
    year: "2023",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          minHeight: "60vh",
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
              "url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1920&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.2,
          }}
        />

        {/* Gradient Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(124,45,18,0.85) 0%, rgba(28,14,8,0.9) 100%)",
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
              <Building2 size={14} color="#f97316" />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#f97316",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                About SunPulse Energy
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontSize: "clamp(38px, 5vw, 58px)",
                fontWeight: 900,
                lineHeight: 1.15,
                color: "#ffffff",
                marginBottom: 20,
                maxWidth: 880,
                margin: "0 auto 20px",
              }}
            >
              Powering Progress Since{" "}
              <span className="gradient-text">2001</span>
            </h1>

            {/* Subheadline */}
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.75)",
                maxWidth: 720,
                margin: "0 auto",
              }}
            >
              From a bold vision in Chicago to one of the largest
              independent power producers in the U.S., we're building
              the infrastructure that powers the clean energy future.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding" style={{ background: "#fafaf9" }}>
        <div className="container-wide">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 64,
              alignItems: "center",
            }}
          >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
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
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background:
                      "linear-gradient(135deg, #c2410c, #f97316)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 16px rgba(249,115,22,0.3)",
                  }}
                >
                  <Zap size={18} color="#fff" />
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#f97316",
                    textTransform: "uppercase",
                    letterSpacing: "1.2px",
                  }}
                >
                  Our Story
                </span>
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 44px)",
                  fontWeight: 800,
                  color: "#1c1917",
                  marginBottom: 20,
                  lineHeight: 1.2,
                }}
              >
                Built on Vision, Driven by Impact
              </h2>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                <p
                  style={{
                    fontSize: 16,
                    color: "#57534e",
                    lineHeight: 1.8,
                  }}
                >
                  Founded in 2001 and headquartered in Chicago,
                  SunPulse was born from a simple but powerful
                  belief: clean energy isn't just the future — it's
                  the foundation of a thriving, sustainable economy.
                </p>

                <p
                  style={{
                    fontSize: 16,
                    color: "#57534e",
                    lineHeight: 1.8,
                  }}
                >
                  Over two decades, we've grown from a small team
                  with big ambitions into one of the largest
                  independent power producers in the United States.
                  We've developed over 35 gigawatts of renewable
                  capacity, powering millions of homes and
                  businesses while avoiding tens of millions of tons
                  of CO₂ emissions annually.
                </p>

                <p
                  style={{
                    fontSize: 16,
                    color: "#57534e",
                    lineHeight: 1.8,
                  }}
                >
                  Today, we operate wind farms, solar arrays, energy
                  storage facilities, and transmission
                  infrastructure across North America, Europe, and
                  Asia — and we're just getting started.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 20,
              }}
            >
              {[
                { icon: "📍", label: "HQ: Chicago, IL" },
                { icon: "👥", label: "1,800+ Employees" },
                { icon: "🌍", label: "12 Countries" },
                { icon: "⚡", label: "35+ GW Developed" },
                { icon: "🏭", label: "150+ Active Projects" },
                { icon: "💼", label: "Privately Held" },
                { icon: "🏆", label: "Top 5 U.S. IPP" },
                { icon: "🌱", label: "95% Renewable" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  style={{
                    background: "#ffffff",
                    border: "1px solid #e7e5e4",
                    borderRadius: 16,
                    padding: "24px 20px",
                    textAlign: "center",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                  }}
                >
                  <div
                    style={{
                      fontSize: 32,
                      marginBottom: 10,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#1c1917",
                    }}
                  >
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section
        className="section-padding"
        style={{
          background:
            "linear-gradient(135deg, #7c2d12 0%, #c2410c 50%, #f97316 100%)",
        }}
      >
        <div className="container-wide">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 40,
            }}
          >
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{
                background: "rgba(255,255,255,0.1)",
                borderRadius: 24,
                padding: 40,
                border: "1px solid rgba(255,255,255,0.2)",
                backdropFilter: "blur(20px)",
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  background: "rgba(255,255,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 24,
                }}
              >
                <Target size={28} color="#fff" />
              </div>

              <h3
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: "#ffffff",
                  marginBottom: 16,
                }}
              >
                Our Mission
              </h3>

              <p
                style={{
                  fontSize: 16,
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.8,
                }}
              >
                To accelerate the global energy transition by
                developing, building, and operating world-class
                renewable energy infrastructure that powers
                communities, supports economic growth, and protects
                the planet for future generations.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              style={{
                background: "rgba(255,255,255,0.1)",
                borderRadius: 24,
                padding: 40,
                border: "1px solid rgba(255,255,255,0.2)",
                backdropFilter: "blur(20px)",
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  background: "rgba(255,255,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 24,
                }}
              >
                <Eye size={28} color="#fff" />
              </div>

              <h3
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: "#ffffff",
                  marginBottom: 16,
                }}
              >
                Our Vision
              </h3>

              <p
                style={{
                  fontSize: 16,
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.8,
                }}
              >
                A world powered entirely by clean, reliable,
                affordable energy — where economic prosperity and
                environmental stewardship go hand in hand, and every
                community has access to the energy that fuels
                opportunity.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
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
              Our Core Values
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
              These principles guide every decision we make and every
              project we build.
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
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                style={{
                  position: "relative",
                  background: "#ffffff",
                  borderRadius: 20,
                  padding: 32,
                  border: "1px solid #e7e5e4",
                  boxShadow: "0 6px 30px rgba(0,0,0,0.06)",
                  transition: "all 0.3s ease",
                  overflow: "hidden",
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
                    background: value.color,
                  }}
                />

                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: `linear-gradient(135deg, ${value.color}, #f97316)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                    boxShadow: `0 8px 24px ${value.color}30`,
                  }}
                >
                  <value.icon size={24} color="#fff" />
                </div>

                <h3
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: "#1c1917",
                    marginBottom: 10,
                  }}
                >
                  {value.title}
                </h3>

                <p
                  style={{
                    fontSize: 15,
                    color: "#57534e",
                    lineHeight: 1.7,
                  }}
                >
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section
        id="leadership"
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
              Leadership Team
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
              Experienced leaders driving innovation, operational
              excellence, and sustainable growth.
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
            {leadership.map((leader, i) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "1px solid rgba(249,115,22,0.2)",
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  style={{
                    height: 320,
                    backgroundImage: `url('${leader.image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />

                <div style={{ padding: 24 }}>
                  <h3
                    style={{
                      fontSize: 20,
                      fontWeight: 800,
                      color: "#ffffff",
                      marginBottom: 4,
                    }}
                  >
                    {leader.name}
                  </h3>

                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#f97316",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                      marginBottom: 14,
                    }}
                  >
                    {leader.role}
                  </div>

                  <p
                    style={{
                      fontSize: 14,
                      color: "rgba(255,255,255,0.6)",
                      lineHeight: 1.6,
                    }}
                  >
                    {leader.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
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
              Our Journey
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
              From startup to industry leader — key milestones that
              shaped SunPulse Energy.
            </p>
          </motion.div>

          <div
            style={{
              maxWidth: 900,
              margin: "0 auto",
              position: "relative",
            }}
          >
            {/* Timeline line */}
            <div
              style={{
                position: "absolute",
                left: 31,
                top: 0,
                bottom: 0,
                width: 2,
                background:
                  "linear-gradient(180deg, #f97316 0%, #c2410c 100%)",
              }}
            />

            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {milestones.map((milestone, i) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  style={{
                    display: "flex",
                    gap: 24,
                    position: "relative",
                  }}
                >
                  {/* Year badge */}
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 14,
                      background:
                        "linear-gradient(135deg, #c2410c, #f97316)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      boxShadow: "0 6px 24px rgba(249,115,22,0.35)",
                      zIndex: 2,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: 900,
                        color: "#fff",
                      }}
                    >
                      {milestone.year}
                    </span>
                  </div>

                  {/* Content */}
                  <div
                    style={{
                      flex: 1,
                      background: "#ffffff",
                      borderRadius: 16,
                      padding: 24,
                      border: "1px solid #e7e5e4",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                    }}
                  >
                    <h4
                      style={{
                        fontSize: 18,
                        fontWeight: 800,
                        color: "#1c1917",
                        marginBottom: 8,
                      }}
                    >
                      {milestone.title}
                    </h4>
                    <p
                      style={{
                        fontSize: 15,
                        color: "#57534e",
                        lineHeight: 1.6,
                      }}
                    >
                      {milestone.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recognition & Awards */}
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
              marginBottom: 56,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 16,
              }}
            >
              <Award size={20} color="#f97316" />
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#f97316",
                  textTransform: "uppercase",
                  letterSpacing: "1.2px",
                }}
              >
                Recognition
              </span>
            </div>

            <h2
              style={{
                fontSize: "clamp(32px, 4vw, 46px)",
                fontWeight: 800,
                color: "#ffffff",
                marginBottom: 16,
              }}
            >
              Industry Recognition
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
              Honored for excellence in renewable energy development,
              sustainability, and workplace culture.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {recognition.map((item, i) => (
              <motion.div
                key={`${item.award}-${item.year}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(249,115,22,0.2)",
                  borderRadius: 16,
                  padding: "28px 24px",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    background:
                      "linear-gradient(135deg, #f59e0b, #f97316)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontSize: 20,
                  }}
                >
                  🏆
                </div>

                <div style={{ flex: 1 }}>
                  <h4
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: "#ffffff",
                      marginBottom: 6,
                      lineHeight: 1.4,
                    }}
                  >
                    {item.award}
                  </h4>
                  <p
                    style={{
                      fontSize: 13,
                      color: "rgba(255,255,255,0.5)",
                      marginBottom: 4,
                    }}
                  >
                    {item.org}
                  </p>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#f97316",
                    }}
                  >
                    {item.year}
                  </div>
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
            <div style={{ fontSize: 48, marginBottom: 20 }}>🚀</div>

            <h2
              style={{
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 900,
                color: "#ffffff",
                marginBottom: 16,
                lineHeight: 1.2,
              }}
            >
              Join Us in Building the Future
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
              Whether you're a potential partner, investor, or future
              team member — we'd love to connect.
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
                  Contact Us
                  <ArrowRight size={18} />
                </motion.button>
              </Link>

              <Link href="#" style={{ textDecoration: "none" }}>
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
                  View Open Positions
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}