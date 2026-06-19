"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  CheckCircle,
  Building2,
  Users,
  TrendingUp,
  Globe,
  Send,
  ChevronDown,
} from "lucide-react";

const enquiryTypes = [
  "Power Purchase Agreement (PPA)",
  "Project Development Partnership",
  "Investor Relations",
  "Media & Press Enquiries",
  "Community Relations",
  "Careers & Employment",
  "General Enquiry",
];

const offices = [
  {
    city: "Chicago",
    country: "USA — Headquarters",
    flag: "🇺🇸",
    address: "233 S Wacker Drive, Suite 4400",
    city2: "Chicago, IL 60606",
    phone: "+1 (312) 800-4400",
    email: "chicago@sunpulseenergy.com",
    hours: "Mon–Fri, 8:00 AM – 6:00 PM CST",
    primary: true,
  },
  {
    city: "Houston",
    country: "USA — Energy Operations",
    flag: "🇺🇸",
    address: "1000 Louisiana Street, Suite 2800",
    city2: "Houston, TX 77002",
    phone: "+1 (713) 900-2200",
    email: "houston@sunpulseenergy.com",
    hours: "Mon–Fri, 8:00 AM – 6:00 PM CST",
    primary: false,
  },
  {
    city: "London",
    country: "UK — European HQ",
    flag: "🇬🇧",
    address: "30 St Mary Axe, 12th Floor",
    city2: "London EC3A 8BF",
    phone: "+44 20 7946 0400",
    email: "london@sunpulseenergy.com",
    hours: "Mon–Fri, 9:00 AM – 6:00 PM GMT",
    primary: false,
  },
  {
    city: "Singapore",
    country: "Asia Pacific Hub",
    flag: "🇸🇬",
    address: "1 Raffles Place, OUB Centre, #40-01",
    city2: "Singapore 048616",
    phone: "+65 6800 4400",
    email: "apac@sunpulseenergy.com",
    hours: "Mon–Fri, 9:00 AM – 6:00 PM SGT",
    primary: false,
  },
];

const contactCards = [
  {
    icon: TrendingUp,
    color: "#f97316",
    title: "Power Purchase Agreements",
    description:
      "Explore long-term clean energy contracts for utilities, governments, and large corporations.",
    cta: "Discuss a PPA",
    value: "PPA",
  },
  {
    icon: Building2,
    color: "#0ea5e9",
    title: "Development Partnerships",
    description:
      "Partner with us on new project development, land agreements, or co-investment opportunities.",
    cta: "Explore Partnership",
    value: "Project Development Partnership",
  },
  {
    icon: Users,
    color: "#8b5cf6",
    title: "Investor Relations",
    description:
      "For institutional investors, financial analysts, and media seeking financial information.",
    cta: "Investor Enquiry",
    value: "Investor Relations",
  },
  {
    icon: Globe,
    color: "#22c55e",
    title: "Community Relations",
    description:
      "Local community groups, landowners, and government agencies with project-related questions.",
    cta: "Community Contact",
    value: "Community Relations",
  },
];

const faqs = [
  {
    q: "How does SunPulse sell its energy?",
    a: "We sell electricity through long-term Power Purchase Agreements (PPAs) directly with utilities, state governments, and large corporations such as tech companies. These agreements typically run for 15–25 years and provide price certainty for both parties.",
  },
  {
    q: "Can my company buy renewable energy directly from SunPulse?",
    a: "Yes. We offer corporate PPAs to large commercial and industrial energy consumers. If your organization uses significant electricity and has sustainability goals, we'd be delighted to discuss a tailored clean energy agreement.",
  },
  {
    q: "How do I report a safety or environmental concern near a SunPulse project?",
    a: "Safety and environmental concerns can be reported 24/7 via our dedicated line at +1 (312) 800-4499, or by emailing safety@sunpulseenergy.com. All reports are investigated promptly.",
  },
  {
    q: "Does SunPulse accept unsolicited investment proposals?",
    a: "We engage with established institutional investors and financial partners through our Investor Relations team. Please contact ir@sunpulseenergy.com with your organization's details and we will respond within 5 business days.",
  },
  {
    q: "How can local landowners get involved in SunPulse projects?",
    a: "Landowners interested in hosting wind turbines, solar panels, or transmission infrastructure on their property can contact our Development team at development@sunpulseenergy.com. We offer competitive lease agreements and community benefit packages.",
  },
  {
    q: "Where can I find SunPulse's latest ESG reports?",
    a: "Our annual ESG Report, CDP Climate Disclosure, and TCFD Report are available on our Sustainability page. For earlier reports or specific data requests, please contact esg@sunpulseenergy.com.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phone: "",
    enquiryType: "",
    country: "",
    message: "",
    consent: false,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim())
      newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.company.trim())
      newErrors.company = "Company name is required";
    if (!formData.enquiryType)
      newErrors.enquiryType = "Please select an enquiry type";
    if (!formData.message.trim())
      newErrors.message = "Please provide a message";
    if (!formData.consent)
      newErrors.consent =
        "You must agree to our privacy policy to continue";
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    await new Promise((res) => setTimeout(res, 2000));
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    const checked =
      type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : undefined;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const inputStyle = (hasError: boolean) => ({
    width: "100%",
    padding: "14px 16px",
    borderRadius: 10,
    border: `2px solid ${hasError ? "#ef4444" : "#e7e5e4"}`,
    fontSize: 14,
    fontWeight: 500,
    color: "#1c1917",
    background: "#fff",
    outline: "none",
    transition: "all 0.25s ease",
    fontFamily: "inherit",
    boxSizing: "border-box" as const,
  });

  const labelStyle = {
    fontSize: 13,
    fontWeight: 700,
    color: "#1c1917",
    marginBottom: 8,
    display: "block",
  };

  return (
    <>
      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          minHeight: "55vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background:
            "linear-gradient(180deg, #0f0804 0%, #1c0e08 100%)",
          marginTop: 72,
        }}
      >
        {/* Background Image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.18,
          }}
        />

        {/* Gradient Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(124,45,18,0.9) 0%, rgba(28,14,8,0.93) 100%)",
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
              <Mail size={14} color="#f97316" />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#f97316",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                Contact SunPulse
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(38px, 5vw, 58px)",
                fontWeight: 900,
                lineHeight: 1.15,
                color: "#ffffff",
                marginBottom: 20,
                maxWidth: 860,
                margin: "0 auto 20px",
              }}
            >
              Let's{" "}
              <span className="gradient-text">Build Something</span>{" "}
              Great Together
            </h1>

            <p
              style={{
                fontSize: 18,
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.75)",
                maxWidth: 720,
                margin: "0 auto",
              }}
            >
              Whether you're looking to purchase clean energy, partner
              on a project, explore investment opportunities, or simply
              learn more about SunPulse — our team is ready to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Type Cards */}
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
              marginBottom: 48,
            }}
          >
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 800,
                color: "#1c1917",
                marginBottom: 12,
              }}
            >
              How Can We Help?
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
              Select the area that best matches your enquiry and we'll
              connect you with the right team.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
              marginBottom: 16,
            }}
          >
            {contactCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onClick={() => {
                  setActiveCard(card.value);
                  setFormData((prev) => ({
                    ...prev,
                    enquiryType: card.value,
                  }));
                  const formEl = document.getElementById("contact-form");
                  if (formEl) {
                    formEl.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                whileHover={{ y: -4 }}
                style={{
                  position: "relative",
                  background:
                    activeCard === card.value
                      ? "#fff"
                      : "#ffffff",
                  borderRadius: 20,
                  padding: 28,
                  border:
                    activeCard === card.value
                      ? `2px solid ${card.color}`
                      : "1px solid #e7e5e4",
                  boxShadow:
                    activeCard === card.value
                      ? `0 8px 32px ${card.color}25`
                      : "0 4px 20px rgba(0,0,0,0.05)",
                  cursor: "pointer",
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
                    background: card.color,
                  }}
                />

                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: `linear-gradient(135deg, ${card.color}, ${card.color}bb)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 16,
                    boxShadow: `0 6px 20px ${card.color}30`,
                  }}
                >
                  <card.icon size={24} color="#fff" />
                </div>

                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: "#1c1917",
                    marginBottom: 8,
                    lineHeight: 1.3,
                  }}
                >
                  {card.title}
                </h3>

                <p
                  style={{
                    fontSize: 14,
                    color: "#57534e",
                    lineHeight: 1.6,
                    marginBottom: 16,
                  }}
                >
                  {card.description}
                </p>

                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 13,
                    fontWeight: 700,
                    color: card.color,
                  }}
                >
                  {card.cta}
                  <ArrowRight size={14} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section
        id="contact-form"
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
              gridTemplateColumns:
                "repeat(auto-fit, minmax(340px, 1fr))",
              gap: 64,
              alignItems: "flex-start",
            }}
          >
            {/* Left — Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2
                style={{
                  fontSize: "clamp(28px, 4vw, 38px)",
                  fontWeight: 800,
                  color: "#ffffff",
                  marginBottom: 8,
                }}
              >
                Send Us a Message
              </h2>
              <p
                style={{
                  fontSize: 15,
                  color: "rgba(255,255,255,0.6)",
                  marginBottom: 36,
                  lineHeight: 1.6,
                }}
              >
                Our team typically responds within 1–2 business days.
                For urgent matters, please call our main office.
              </p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    style={{
                      background: "rgba(34,197,94,0.08)",
                      border: "1px solid rgba(34,197,94,0.3)",
                      borderRadius: 20,
                      padding: 40,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: "50%",
                        background:
                          "linear-gradient(135deg, #059669, #22c55e)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 20px",
                        boxShadow:
                          "0 8px 30px rgba(34,197,94,0.3)",
                      }}
                    >
                      <CheckCircle size={36} color="#fff" />
                    </div>

                    <h3
                      style={{
                        fontSize: 24,
                        fontWeight: 800,
                        color: "#ffffff",
                        marginBottom: 12,
                      }}
                    >
                      Message Received!
                    </h3>

                    <p
                      style={{
                        fontSize: 15,
                        color: "rgba(255,255,255,0.7)",
                        lineHeight: 1.7,
                        marginBottom: 24,
                      }}
                    >
                      Thank you for reaching out to SunPulse Energy.
                      A member of our team will review your enquiry
                      and respond within 1–2 business days.
                    </p>

                    <div
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        borderRadius: 12,
                        padding: "16px 20px",
                        fontSize: 13,
                        color: "rgba(255,255,255,0.5)",
                        textAlign: "left",
                      }}
                    >
                      <strong
                        style={{ color: "rgba(255,255,255,0.8)" }}
                      >
                        Reference:
                      </strong>{" "}
                      SP-
                      {Math.random()
                        .toString(36)
                        .substring(2, 10)
                        .toUpperCase()}
                      <br />
                      <strong
                        style={{ color: "rgba(255,255,255,0.8)" }}
                      >
                        Sent to:
                      </strong>{" "}
                      {formData.email}
                    </div>

                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          firstName: "",
                          lastName: "",
                          email: "",
                          company: "",
                          phone: "",
                          enquiryType: "",
                          country: "",
                          message: "",
                          consent: false,
                        });
                      }}
                      style={{
                        marginTop: 20,
                        background: "rgba(249,115,22,0.15)",
                        color: "#f97316",
                        border: "1px solid rgba(249,115,22,0.3)",
                        borderRadius: 10,
                        padding: "12px 24px",
                        fontSize: 14,
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 20,
                    }}
                  >
                    {/* Name Row */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fit, minmax(200px, 1fr))",
                        gap: 16,
                      }}
                    >
                      <div>
                        <label style={labelStyle}>
                          First Name *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          placeholder="Michael"
                          style={inputStyle(!!errors.firstName)}
                          onFocus={(e) => {
                            e.target.style.borderColor =
                              "#f97316";
                            e.target.style.boxShadow =
                              "0 0 0 4px rgba(249,115,22,0.08)";
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor =
                              errors.firstName
                                ? "#ef4444"
                                : "#e7e5e4";
                            e.target.style.boxShadow = "none";
                          }}
                        />
                        {errors.firstName && (
                          <p
                            style={{
                              fontSize: 12,
                              color: "#ef4444",
                              marginTop: 6,
                              fontWeight: 600,
                            }}
                          >
                            {errors.firstName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label style={labelStyle}>
                          Last Name *
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          placeholder="Chen"
                          style={inputStyle(!!errors.lastName)}
                          onFocus={(e) => {
                            e.target.style.borderColor =
                              "#f97316";
                            e.target.style.boxShadow =
                              "0 0 0 4px rgba(249,115,22,0.08)";
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor =
                              errors.lastName
                                ? "#ef4444"
                                : "#e7e5e4";
                            e.target.style.boxShadow = "none";
                          }}
                        />
                        {errors.lastName && (
                          <p
                            style={{
                              fontSize: 12,
                              color: "#ef4444",
                              marginTop: 6,
                              fontWeight: 600,
                            }}
                          >
                            {errors.lastName}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label style={labelStyle}>
                        Business Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="m.chen@company.com"
                        style={inputStyle(!!errors.email)}
                        onFocus={(e) => {
                          e.target.style.borderColor = "#f97316";
                          e.target.style.boxShadow =
                            "0 0 0 4px rgba(249,115,22,0.08)";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = errors.email
                            ? "#ef4444"
                            : "#e7e5e4";
                          e.target.style.boxShadow = "none";
                        }}
                      />
                      {errors.email && (
                        <p
                          style={{
                            fontSize: 12,
                            color: "#ef4444",
                            marginTop: 6,
                            fontWeight: 600,
                          }}
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Company + Phone Row */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fit, minmax(200px, 1fr))",
                        gap: 16,
                      }}
                    >
                      <div>
                        <label style={labelStyle}>
                          Company / Organization *
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Acme Energy Corp"
                          style={inputStyle(!!errors.company)}
                          onFocus={(e) => {
                            e.target.style.borderColor =
                              "#f97316";
                            e.target.style.boxShadow =
                              "0 0 0 4px rgba(249,115,22,0.08)";
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor =
                              errors.company
                                ? "#ef4444"
                                : "#e7e5e4";
                            e.target.style.boxShadow = "none";
                          }}
                        />
                        {errors.company && (
                          <p
                            style={{
                              fontSize: 12,
                              color: "#ef4444",
                              marginTop: 6,
                              fontWeight: 600,
                            }}
                          >
                            {errors.company}
                          </p>
                        )}
                      </div>

                      <div>
                        <label style={labelStyle}>
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (312) 000-0000"
                          style={inputStyle(false)}
                          onFocus={(e) => {
                            e.target.style.borderColor =
                              "#f97316";
                            e.target.style.boxShadow =
                              "0 0 0 4px rgba(249,115,22,0.08)";
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor =
                              "#e7e5e4";
                            e.target.style.boxShadow = "none";
                          }}
                        />
                      </div>
                    </div>

                    {/* Enquiry Type */}
                    <div>
                      <label style={labelStyle}>
                        Enquiry Type *
                      </label>
                      <div style={{ position: "relative" }}>
                        <select
                          name="enquiryType"
                          value={formData.enquiryType}
                          onChange={handleChange}
                          style={{
                            ...inputStyle(!!errors.enquiryType),
                            appearance: "none",
                            paddingRight: 40,
                            cursor: "pointer",
                          }}
                          onFocus={(e) => {
                            e.target.style.borderColor =
                              "#f97316";
                            e.target.style.boxShadow =
                              "0 0 0 4px rgba(249,115,22,0.08)";
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor =
                              errors.enquiryType
                                ? "#ef4444"
                                : "#e7e5e4";
                            e.target.style.boxShadow = "none";
                          }}
                        >
                          <option value="">
                            Select enquiry type...
                          </option>
                          {enquiryTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={16}
                          style={{
                            position: "absolute",
                            right: 14,
                            top: "50%",
                            transform: "translateY(-50%)",
                            color: "#78716c",
                            pointerEvents: "none",
                          }}
                        />
                      </div>
                      {errors.enquiryType && (
                        <p
                          style={{
                            fontSize: 12,
                            color: "#ef4444",
                            marginTop: 6,
                            fontWeight: 600,
                          }}
                        >
                          {errors.enquiryType}
                        </p>
                      )}
                    </div>

                    {/* Country */}
                    <div>
                      <label style={labelStyle}>Country</label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        placeholder="United States"
                        style={inputStyle(false)}
                        onFocus={(e) => {
                          e.target.style.borderColor = "#f97316";
                          e.target.style.boxShadow =
                            "0 0 0 4px rgba(249,115,22,0.08)";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = "#e7e5e4";
                          e.target.style.boxShadow = "none";
                        }}
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label style={labelStyle}>Message *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your energy needs, project idea, or question..."
                        rows={5}
                        style={{
                          ...inputStyle(!!errors.message),
                          resize: "vertical",
                          minHeight: 140,
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = "#f97316";
                          e.target.style.boxShadow =
                            "0 0 0 4px rgba(249,115,22,0.08)";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor =
                            errors.message ? "#ef4444" : "#e7e5e4";
                          e.target.style.boxShadow = "none";
                        }}
                      />
                      {errors.message && (
                        <p
                          style={{
                            fontSize: 12,
                            color: "#ef4444",
                            marginTop: 6,
                            fontWeight: 600,
                          }}
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Consent */}
                    <div>
                      <label
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 12,
                          cursor: "pointer",
                        }}
                      >
                        <input
                          type="checkbox"
                          name="consent"
                          checked={formData.consent}
                          onChange={handleChange}
                          style={{
                            width: 18,
                            height: 18,
                            marginTop: 2,
                            accentColor: "#f97316",
                            cursor: "pointer",
                            flexShrink: 0,
                          }}
                        />
                        <span
                          style={{
                            fontSize: 13,
                            color: "rgba(255,255,255,0.6)",
                            lineHeight: 1.5,
                          }}
                        >
                          I agree to SunPulse Energy's Privacy Policy
                          and consent to being contacted regarding my
                          enquiry. My data will be handled in
                          accordance with applicable data protection
                          laws.
                        </span>
                      </label>
                      {errors.consent && (
                        <p
                          style={{
                            fontSize: 12,
                            color: "#ef4444",
                            marginTop: 8,
                            fontWeight: 600,
                          }}
                        >
                          {errors.consent}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={
                        !submitting
                          ? { scale: 1.02, y: -2 }
                          : {}
                      }
                      whileTap={
                        !submitting ? { scale: 0.98 } : {}
                      }
                      style={{
                        background: submitting
                          ? "rgba(249,115,22,0.5)"
                          : "linear-gradient(135deg, #c2410c, #f97316)",
                        color: "#fff",
                        border: "none",
                        borderRadius: 12,
                        padding: "16px 28px",
                        fontSize: 16,
                        fontWeight: 700,
                        cursor: submitting
                          ? "not-allowed"
                          : "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 10,
                        boxShadow: submitting
                          ? "none"
                          : "0 8px 30px rgba(249,115,22,0.35)",
                        transition: "all 0.2s ease",
                        width: "100%",
                      }}
                    >
                      {submitting ? (
                        <>
                          <div
                            style={{
                              width: 18,
                              height: 18,
                              border:
                                "2px solid rgba(255,255,255,0.3)",
                              borderTop: "2px solid #fff",
                              borderRadius: "50%",
                              animation: "spin 0.8s linear infinite",
                            }}
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send size={18} />
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Right — Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 32,
              }}
            >
              {/* Response time */}
              <div
                style={{
                  background: "rgba(249,115,22,0.08)",
                  border: "1px solid rgba(249,115,22,0.2)",
                  borderRadius: 16,
                  padding: 24,
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    background:
                      "linear-gradient(135deg, #c2410c, #f97316)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Clock size={22} color="#fff" />
                </div>
                <div>
                  <h4
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: "#ffffff",
                      marginBottom: 6,
                    }}
                  >
                    Response Time
                  </h4>
                  <p
                    style={{
                      fontSize: 13,
                      color: "rgba(255,255,255,0.6)",
                      lineHeight: 1.6,
                    }}
                  >
                    General enquiries: 1–2 business days
                    <br />
                    PPA & partnerships: 3–5 business days
                    <br />
                    Media: Same-day response (urgent)
                  </p>
                </div>
              </div>

              {/* Direct contacts */}
              <div
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(249,115,22,0.15)",
                  borderRadius: 16,
                  padding: 24,
                }}
              >
                <h4
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#f97316",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    marginBottom: 20,
                  }}
                >
                  Direct Contacts
                </h4>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                  }}
                >
                  {[
                    {
                      label: "General Enquiries",
                      value: "info@sunpulseenergy.com",
                      icon: Mail,
                    },
                    {
                      label: "Investor Relations",
                      value: "ir@sunpulseenergy.com",
                      icon: Mail,
                    },
                    {
                      label: "Media & Press",
                      value: "press@sunpulseenergy.com",
                      icon: Mail,
                    },
                    {
                      label: "Main Switchboard",
                      value: "+1 (312) 800-4400",
                      icon: Phone,
                    },
                    {
                      label: "Safety Hotline (24/7)",
                      value: "+1 (312) 800-4499",
                      icon: Phone,
                    },
                  ].map((contact) => (
                    <div
                      key={contact.label}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 12,
                      }}
                    >
                      <contact.icon
                        size={16}
                        color="#f97316"
                        style={{ marginTop: 2, flexShrink: 0 }}
                      />
                      <div>
                        <div
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: "rgba(255,255,255,0.4)",
                            textTransform: "uppercase",
                            letterSpacing: "0.8px",
                            marginBottom: 2,
                          }}
                        >
                          {contact.label}
                        </div>
                        <div
                          style={{
                            fontSize: 14,
                            fontWeight: 600,
                            color: "rgba(255,255,255,0.85)",
                          }}
                        >
                          {contact.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust Badges */}
              <div
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(249,115,22,0.15)",
                  borderRadius: 16,
                  padding: 24,
                }}
              >
                <h4
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#f97316",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    marginBottom: 16,
                  }}
                >
                  Why Partner With SunPulse
                </h4>
                {[
                  "35+ GW of developed capacity",
                  "25+ years operating experience",
                  "AAA financial stability rating",
                  "ISO 50001 energy management",
                  "Active in 12 countries globally",
                  "Fortune 500 client base",
                ].map((badge) => (
                  <div
                    key={badge}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: 12,
                    }}
                  >
                    <CheckCircle
                      size={16}
                      color="#22c55e"
                      style={{ flexShrink: 0 }}
                    />
                    <span
                      style={{
                        fontSize: 14,
                        color: "rgba(255,255,255,0.7)",
                        fontWeight: 600,
                      }}
                    >
                      {badge}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section
        id="investors"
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
              Our Global Offices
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
              SunPulse operates across four regional offices supporting
              our global project portfolio.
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
            {offices.map((office, i) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                style={{
                  position: "relative",
                  background: "#ffffff",
                  borderRadius: 20,
                  padding: 28,
                  border: office.primary
                    ? "2px solid #f97316"
                    : "1px solid #e7e5e4",
                  boxShadow: office.primary
                    ? "0 10px 40px rgba(249,115,22,0.15)"
                    : "0 6px 30px rgba(0,0,0,0.06)",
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
                    background:
                      "linear-gradient(90deg, #c2410c, #f97316)",
                  }}
                />

                {office.primary && (
                  <div
                    style={{
                      position: "absolute",
                      top: 16,
                      right: 16,
                      background: "#f97316",
                      color: "#fff",
                      fontSize: 10,
                      fontWeight: 700,
                      padding: "4px 10px",
                      borderRadius: 50,
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    HQ
                  </div>
                )}

                <div
                  style={{
                    fontSize: 40,
                    marginBottom: 12,
                  }}
                >
                  {office.flag}
                </div>

                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#1c1917",
                    marginBottom: 4,
                  }}
                >
                  {office.city}
                </h3>

                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#f97316",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    marginBottom: 20,
                  }}
                >
                  {office.country}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  {[
                    { icon: MapPin, text: `${office.address}, ${office.city2}` },
                    { icon: Phone, text: office.phone },
                    { icon: Mail, text: office.email },
                    { icon: Clock, text: office.hours },
                  ].map(({ icon: Icon, text }) => (
                    <div
                      key={text}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 10,
                      }}
                    >
                      <Icon
                        size={15}
                        color="#f97316"
                        style={{
                          marginTop: 2,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontSize: 13,
                          color: "#57534e",
                          lineHeight: 1.5,
                          fontWeight: 500,
                        }}
                      >
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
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
            <h2
              style={{
                fontSize: "clamp(32px, 4vw, 46px)",
                fontWeight: 800,
                color: "#ffffff",
                marginBottom: 16,
              }}
            >
              Frequently Asked Questions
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
              Answers to the most common questions we receive from
              partners, customers, and community members.
            </p>
          </motion.div>

          <div
            style={{
              maxWidth: 840,
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: `1px solid ${openFaq === i ? "rgba(249,115,22,0.4)" : "rgba(255,255,255,0.08)"}`,
                  borderRadius: 14,
                  overflow: "hidden",
                  transition: "border-color 0.3s ease",
                }}
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === i ? null : i)
                  }
                  style={{
                    width: "100%",
                    padding: "20px 24px",
                    background: "transparent",
                    border: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 16,
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color:
                        openFaq === i
                          ? "#f97316"
                          : "#ffffff",
                      lineHeight: 1.4,
                      transition: "color 0.2s",
                    }}
                  >
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{
                      rotate: openFaq === i ? 180 : 0,
                    }}
                    transition={{ duration: 0.25 }}
                    style={{ flexShrink: 0 }}
                  >
                    <ChevronDown
                      size={20}
                      color={
                        openFaq === i
                          ? "#f97316"
                          : "rgba(255,255,255,0.5)"
                      }
                    />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <div
                        style={{
                          padding: "0 24px 24px",
                          borderTop:
                            "1px solid rgba(249,115,22,0.15)",
                          paddingTop: 16,
                        }}
                      >
                        <p
                          style={{
                            fontSize: 15,
                            color: "rgba(255,255,255,0.65)",
                            lineHeight: 1.8,
                          }}
                        >
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        id="media"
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
              Ready to Power the Future?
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
              SunPulse is actively seeking new power purchase partners,
              development opportunities, and co-investment relationships
              across North America, Europe, and Asia.
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                alignItems: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                {[
                  "✅ No obligation consultation",
                  "✅ Dedicated account manager",
                  "✅ Response within 2 business days",
                ].map((item) => (
                  <span
                    key={item}
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: "rgba(255,255,255,0.9)",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <motion.button
                onClick={() => {
                  const formEl =
                    document.getElementById("contact-form");
                  if (formEl)
                    formEl.scrollIntoView({ behavior: "smooth" });
                }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  marginTop: 12,
                  background: "#ffffff",
                  color: "#c2410c",
                  border: "none",
                  borderRadius: 12,
                  padding: "16px 40px",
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
                Get In Touch Now
                <ArrowRight size={18} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}