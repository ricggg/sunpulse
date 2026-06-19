"use client";

import { motion } from "framer-motion";
import {
  Wind,
  Sun,
  Radio,
  MapPin,
  Calendar,
  Zap,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Users,
  Gauge,
  Globe2,
} from "lucide-react";
import Link from "next/link";

const portfolioStats = [
  { value: "35+ GW", label: "Total Developed", icon: "⚡" },
  { value: "150+", label: "Active Projects", icon: "🏗️" },
  { value: "12", label: "Countries", icon: "🌍" },
  { value: "8M+", label: "Homes Powered", icon: "🏡" },
];

const featuredProjects = [
  {
    name: "Lone Star Wind Complex",
    location: "West Texas, USA",
    type: "Wind",
    capacity: "1,200 MW",
    status: "Operational",
    year: "2024",
    description:
      "One of the largest onshore wind farms in the United States, powering over 400,000 homes.",
    image:
      "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800&auto=format&fit=crop",
    color: "#0ea5e9",
    icon: Wind,
    highlights: [
      "400+ wind turbines",
      "25-year PPA with major utilities",
      "$1.8B total investment",
      "1,200 jobs during construction",
    ],
  },
  {
    name: "Desert Sun Solar + Storage",
    location: "California, USA",
    type: "Solar + Storage",
    capacity: "850 MW / 3.4 GWh",
    status: "Under Construction",
    year: "2026",
    description:
      "Massive solar array paired with grid-scale battery storage for 24/7 clean power delivery.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&auto=format&fit=crop",
    color: "#f59e0b",
    icon: Sun,
    highlights: [
      "2 million solar panels",
      "4-hour battery duration",
      "Powers 250,000 homes",
      "PPA with tech giants",
    ],
  },
  {
    name: "Atlantic Wind Farm",
    location: "North Sea, UK",
    type: "Offshore Wind",
    capacity: "900 MW",
    status: "Operational",
    year: "2023",
    description:
      "Offshore wind farm delivering clean energy to the UK grid with 80 state-of-the-art turbines.",
    image:
      "https://images.unsplash.com/photo-1548337138-e87d889cc369?w=800&auto=format&fit=crop",
    color: "#06b6d4",
    icon: Wind,
    highlights: [
      "80 offshore turbines",
      "12 MW per turbine",
      "Powers 600,000 homes",
      "UK government contract",
    ],
  },
];

const northAmericaProjects = [
  {
    name: "Prairie Wind Phase III",
    location: "Oklahoma, USA",
    capacity: "450 MW",
    type: "Wind",
    status: "Operational",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&auto=format&fit=crop",
  },
  {
    name: "Mojave Solar Array",
    location: "Nevada, USA",
    capacity: "320 MW",
    type: "Solar",
    status: "Operational",
    image:
      "https://images.unsplash.com/photo-1509390144510-36834e1af1a1?w=600&auto=format&fit=crop",
  },
  {
    name: "Great Lakes Transmission",
    location: "Michigan-Illinois, USA",
    capacity: "345 kV / 280 km",
    type: "Transmission",
    status: "Operational",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&auto=format&fit=crop",
  },
  {
    name: "Rocky Mountain Wind",
    location: "Wyoming, USA",
    capacity: "680 MW",
    type: "Wind",
    status: "Under Construction",
    image:
      "https://images.unsplash.com/photo-1421789497144-f50500b5fcf0?w=600&auto=format&fit=crop",
  },
  {
    name: "Pacific Solar + Storage",
    location: "Oregon, USA",
    capacity: "275 MW / 1.1 GWh",
    type: "Solar + Storage",
    status: "Development",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&auto=format&fit=crop",
  },
  {
    name: "Alberta Wind Cluster",
    location: "Alberta, Canada",
    capacity: "520 MW",
    type: "Wind",
    status: "Operational",
    image:
      "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=600&auto=format&fit=crop",
  },
];

const europeProjects = [
  {
    name: "Iberian Solar Corridor",
    location: "Spain",
    capacity: "640 MW",
    type: "Solar",
    status: "Operational",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&auto=format&fit=crop",
  },
  {
    name: "Baltic Wind Complex",
    location: "Germany",
    capacity: "780 MW",
    type: "Wind",
    status: "Operational",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&auto=format&fit=crop",
  },
  {
    name: "Rhine Transmission Link",
    location: "Germany-Netherlands",
    capacity: "400 kV / 180 km",
    type: "Transmission",
    status: "Under Construction",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&auto=format&fit=crop",
  },
  {
    name: "Nordic Solar Park",
    location: "Sweden",
    capacity: "210 MW",
    type: "Solar",
    status: "Operational",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&auto=format&fit=crop",
  },
  {
    name: "Adriatic Wind Farm",
    location: "Italy",
    capacity: "380 MW",
    type: "Wind",
    status: "Development",
    image:
      "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=600&auto=format&fit=crop",
  },
  {
    name: "French Solar Network",
    location: "Southern France",
    capacity: "425 MW",
    type: "Solar + Storage",
    status: "Operational",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&auto=format&fit=crop",
  },
];

const asiaProjects = [
  {
    name: "Gobi Solar Mega Project",
    location: "Inner Mongolia, China",
    capacity: "1,100 MW",
    type: "Solar",
    status: "Operational",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&auto=format&fit=crop",
  },
  {
    name: "Taiwan Offshore Wind",
    location: "Taiwan Strait",
    capacity: "640 MW",
    type: "Offshore Wind",
    status: "Under Construction",
    image:
      "https://images.unsplash.com/photo-1548337138-e87d889cc369?w=600&auto=format&fit=crop",
  },
  {
    name: "Rajasthan Solar Park",
    location: "India",
    capacity: "750 MW",
    type: "Solar",
    status: "Operational",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&auto=format&fit=crop",
  },
  {
    name: "Hokkaido Wind Complex",
    location: "Japan",
    capacity: "280 MW",
    type: "Wind",
    status: "Operational",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&auto=format&fit=crop",
  },
];

const statusColors: { [key: string]: string } = {
  Operational: "#22c55e",
  "Under Construction": "#f59e0b",
  Development: "#06b6d4",
};

export default function ProjectsPage() {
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
              "url('https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1920&auto=format&fit=crop')",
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
              <Globe2 size={14} color="#f97316" />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#f97316",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                Project Portfolio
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
              Powering the World with{" "}
              <span className="gradient-text">Clean Energy</span>
            </h1>

            {/* Subheadline */}
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.75)",
                maxWidth: 760,
                margin: "0 auto 48px",
              }}
            >
              From Texas wind farms to European solar arrays — explore our
              global portfolio of renewable energy infrastructure across 12
              countries and 3 continents.
            </p>

            {/* Stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(160px, 1fr))",
                gap: 24,
                maxWidth: 800,
                margin: "0 auto",
              }}
            >
              {portfolioStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(249,115,22,0.3)",
                    borderRadius: 16,
                    padding: "24px 20px",
                    backdropFilter: "blur(10px)",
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
                      fontSize: 36,
                      fontWeight: 900,
                      color: "#f97316",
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

      {/* Featured Projects */}
      <section className="section-padding" style={{ background: "#fafaf9" }}>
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
              Featured Projects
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
              Flagship developments showcasing the scale and impact of our
              renewable energy infrastructure.
            </p>
          </motion.div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 48,
            }}
          >
            {featuredProjects.map((project, i) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(340px, 1fr))",
                  gap: 40,
                  alignItems: "center",
                  background: "#ffffff",
                  borderRadius: 24,
                  overflow: "hidden",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
                  border: "1px solid #e7e5e4",
                }}
              >
                {/* Image */}
                <div
                  style={{
                    height: 400,
                    backgroundImage: `url('${project.image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                    order: i % 2 === 0 ? 1 : 2,
                  }}
                  className={`featured-image-${i}`}
                >
                  {/* Status badge */}
                  <div
                    style={{
                      position: "absolute",
                      top: 20,
                      left: 20,
                      background:
                        statusColors[project.status] || "#22c55e",
                      color: "#fff",
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "8px 16px",
                      borderRadius: 50,
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <div
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "#fff",
                        animation: "pulse 2s ease-in-out infinite",
                      }}
                    />
                    {project.status}
                  </div>
                </div>

                {/* Content */}
                <div
                  style={{
                    padding: 40,
                    order: i % 2 === 0 ? 2 : 1,
                  }}
                >
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 10,
                        background: `linear-gradient(135deg, ${project.color}, #f97316)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: `0 6px 20px ${project.color}40`,
                      }}
                    >
                      <project.icon size={22} color="#fff" />
                    </div>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: project.color,
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                      }}
                    >
                      {project.type}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      color: "#1c1917",
                      marginBottom: 12,
                      lineHeight: 1.2,
                    }}
                  >
                    {project.name}
                  </h3>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 16,
                      marginBottom: 16,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 14,
                        color: "#57534e",
                        fontWeight: 600,
                      }}
                    >
                      <MapPin size={16} color="#f97316" />
                      {project.location}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 14,
                        color: "#57534e",
                        fontWeight: 600,
                      }}
                    >
                      <Zap size={16} color="#f97316" />
                      {project.capacity}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 14,
                        color: "#57534e",
                        fontWeight: 600,
                      }}
                    >
                      <Calendar size={16} color="#f97316" />
                      {project.year}
                    </div>
                  </div>

                  <p
                    style={{
                      fontSize: 15,
                      color: "#57534e",
                      lineHeight: 1.7,
                      marginBottom: 24,
                    }}
                  >
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(180px, 1fr))",
                      gap: 12,
                    }}
                  >
                    {project.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <CheckCircle size={16} color="#22c55e" />
                        <span
                          style={{
                            fontSize: 13,
                            color: "#1c1917",
                            fontWeight: 600,
                          }}
                        >
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* North America Projects */}
      <section
        id="north-america"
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
                gap: 10,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontSize: 32,
                }}
              >
                🇺🇸
              </div>
              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 46px)",
                  fontWeight: 800,
                  color: "#ffffff",
                }}
              >
                North America
              </h2>
            </div>
            <p
              style={{
                fontSize: 17,
                color: "rgba(255,255,255,0.6)",
                maxWidth: 680,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              Our largest market — wind, solar, storage, and transmission
              across the U.S. and Canada.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            {northAmericaProjects.map((project, i) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -6 }}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "1px solid rgba(249,115,22,0.2)",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    height: 220,
                    backgroundImage: `url('${project.image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      background:
                        statusColors[project.status] || "#22c55e",
                      color: "#fff",
                      fontSize: 10,
                      fontWeight: 700,
                      padding: "6px 12px",
                      borderRadius: 50,
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {project.status}
                  </div>
                </div>

                <div style={{ padding: 24 }}>
                  <div
                    style={{
                      display: "inline-block",
                      background: "rgba(249,115,22,0.1)",
                      border: "1px solid rgba(249,115,22,0.3)",
                      borderRadius: 6,
                      padding: "4px 10px",
                      fontSize: 11,
                      fontWeight: 700,
                      color: "#f97316",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                      marginBottom: 12,
                    }}
                  >
                    {project.type}
                  </div>

                  <h4
                    style={{
                      fontSize: 18,
                      fontWeight: 800,
                      color: "#ffffff",
                      marginBottom: 10,
                      lineHeight: 1.3,
                    }}
                  >
                    {project.name}
                  </h4>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      marginBottom: 8,
                    }}
                  >
                    <MapPin size={14} color="rgba(255,255,255,0.5)" />
                    <span
                      style={{
                        fontSize: 13,
                        color: "rgba(255,255,255,0.5)",
                        fontWeight: 600,
                      }}
                    >
                      {project.location}
                    </span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <Gauge size={14} color="#f97316" />
                    <span
                      style={{
                        fontSize: 14,
                        color: "#f97316",
                        fontWeight: 700,
                      }}
                    >
                      {project.capacity}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Europe Projects */}
      <section
        id="europe"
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
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontSize: 32,
                }}
              >
                🇪🇺
              </div>
              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 46px)",
                  fontWeight: 800,
                  color: "#1c1917",
                }}
              >
                Europe
              </h2>
            </div>
            <p
              style={{
                fontSize: 17,
                color: "#57534e",
                maxWidth: 680,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              Supporting Europe's energy transition with wind, solar, and
              cross-border transmission.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            {europeProjects.map((project, i) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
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
                    height: 220,
                    backgroundImage: `url('${project.image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      background:
                        statusColors[project.status] || "#22c55e",
                      color: "#fff",
                      fontSize: 10,
                      fontWeight: 700,
                      padding: "6px 12px",
                      borderRadius: 50,
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {project.status}
                  </div>
                </div>

                <div style={{ padding: 24 }}>
                  <div
                    style={{
                      display: "inline-block",
                      background: "rgba(249,115,22,0.1)",
                      border: "1px solid rgba(249,115,22,0.3)",
                      borderRadius: 6,
                      padding: "4px 10px",
                      fontSize: 11,
                      fontWeight: 700,
                      color: "#f97316",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                      marginBottom: 12,
                    }}
                  >
                    {project.type}
                  </div>

                  <h4
                    style={{
                      fontSize: 18,
                      fontWeight: 800,
                      color: "#1c1917",
                      marginBottom: 10,
                      lineHeight: 1.3,
                    }}
                  >
                    {project.name}
                  </h4>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      marginBottom: 8,
                    }}
                  >
                    <MapPin size={14} color="#78716c" />
                    <span
                      style={{
                        fontSize: 13,
                        color: "#78716c",
                        fontWeight: 600,
                      }}
                    >
                      {project.location}
                    </span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <Gauge size={14} color="#f97316" />
                    <span
                      style={{
                        fontSize: 14,
                        color: "#f97316",
                        fontWeight: 700,
                      }}
                    >
                      {project.capacity}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Asia Pacific Projects */}
      <section
        id="asia"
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
                gap: 10,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontSize: 32,
                }}
              >
                🌏
              </div>
              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 46px)",
                  fontWeight: 800,
                  color: "#ffffff",
                }}
              >
                Asia Pacific
              </h2>
            </div>
            <p
              style={{
                fontSize: 17,
                color: "rgba(255,255,255,0.6)",
                maxWidth: 680,
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              Rapidly growing portfolio across China, India, Taiwan, and
              Japan.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            {asiaProjects.map((project, i) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -6 }}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "1px solid rgba(249,115,22,0.2)",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    height: 220,
                    backgroundImage: `url('${project.image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      background:
                        statusColors[project.status] || "#22c55e",
                      color: "#fff",
                      fontSize: 10,
                      fontWeight: 700,
                      padding: "6px 12px",
                      borderRadius: 50,
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {project.status}
                  </div>
                </div>

                <div style={{ padding: 24 }}>
                  <div
                    style={{
                      display: "inline-block",
                      background: "rgba(249,115,22,0.1)",
                      border: "1px solid rgba(249,115,22,0.3)",
                      borderRadius: 6,
                      padding: "4px 10px",
                      fontSize: 11,
                      fontWeight: 700,
                      color: "#f97316",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                      marginBottom: 12,
                    }}
                  >
                    {project.type}
                  </div>

                  <h4
                    style={{
                      fontSize: 18,
                      fontWeight: 800,
                      color: "#ffffff",
                      marginBottom: 10,
                      lineHeight: 1.3,
                    }}
                  >
                    {project.name}
                  </h4>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      marginBottom: 8,
                    }}
                  >
                    <MapPin size={14} color="rgba(255,255,255,0.5)" />
                    <span
                      style={{
                        fontSize: 13,
                        color: "rgba(255,255,255,0.5)",
                        fontWeight: 600,
                      }}
                    >
                      {project.location}
                    </span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <Gauge size={14} color="#f97316" />
                    <span
                      style={{
                        fontSize: 14,
                        color: "#f97316",
                        fontWeight: 700,
                      }}
                    >
                      {project.capacity}
                    </span>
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
            <div style={{ fontSize: 48, marginBottom: 20 }}>🤝</div>

            <h2
              style={{
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 900,
                color: "#ffffff",
                marginBottom: 16,
                lineHeight: 1.2,
              }}
            >
              Let's Build Your Next Project Together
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
              Whether you're a utility seeking renewable capacity, a
              corporation pursuing sustainability goals, or a government
              planning energy infrastructure — we're ready to partner.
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
                  Start a Conversation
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
                  View Energy Solutions
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Responsive CSS */}
      <style jsx global>{`
        @media (max-width: 768px) {
          .featured-image-0,
          .featured-image-1,
          .featured-image-2 {
            order: 1 !important;
          }
        }
      `}</style>
    </>
  );
}