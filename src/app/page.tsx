"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Layers3,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import DigitalTwinWidget from "@/components/DigitalTwinWidget";

const strengths = [
  {
    title: "Operating Model Design",
    detail:
      "Designing scalable planning systems that align demand, capacity, and strategic priorities.",
    icon: Layers3,
  },
  {
    title: "Execution Under Ambiguity",
    detail:
      "Turning noisy signals into clear actions while coordinating complex, cross-functional workstreams.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Data-Driven Decisions",
    detail:
      "Converting analytics into executive narratives and practical plans that teams can execute quickly.",
    icon: ChartNoAxesCombined,
  },
];

const timeline = [
  {
    role: "Senior Consultant II",
    company: "Capgemini",
    period: "Jul 2025 - Present",
    summary:
      "Leading strategy and execution for a $1.3M multi-workstream transformation program with enterprise stakeholders.",
  },
  {
    role: "Senior Consultant I",
    company: "Capgemini",
    period: "Jul 2022 - Jun 2025",
    summary:
      "Built operating and planning models, led GTM initiatives, and served as Chief of Staff for a GenAI task force.",
  },
  {
    role: "Junior Consultant I",
    company: "Capgemini",
    period: "Jul 2021 - Jul 2022",
    summary:
      "Reframed delayed engagements and delivered analytics-driven forecasting and capacity planning solutions.",
  },
  {
    role: "WMS Systems Administrator",
    company: "ContainerWorld / Commercial Logistics",
    period: "Jul 2020 - May 2021",
    summary:
      "Led optimization initiatives in high-throughput operations, including a pick-path redesign improving efficiency by ~15%.",
  },
];

const certifications = [
  "AWS Certified Cloud Practitioner",
  "Professional Scrum Master I",
  "Microsoft Certified: Azure Fundamentals",
  "Certified Supply Chain Professional (CSCP)",
];

const quickStats = [
  { value: "4.5+", label: "Years in Strategy & Operations" },
  { value: "$10M+", label: "Downstream Program Bookings Influenced" },
  { value: "$1.3M", label: "Transformation Program Leadership" },
  { value: "~$25K", label: "Annual Savings from Workflow Automation" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function HomePage() {
  return (
    <main className="site-shell">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />

      <header className="topbar">
        <p className="brand">
          <Sparkles size={14} />
          Eitan Nifco
        </p>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#journey">Career Journey</a>
          <a href="#digital-twin">Digital Twin</a>
          <Link href="/portfolio">Portfolio</Link>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <motion.p
          className="eyebrow"
          variants={fadeInUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.5 }}
        >
          Strategy & Operations | Data-Driven Execution
        </motion.p>
        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          Enterprise Rigor. Edgy Velocity.
        </motion.h1>
        <motion.p
          className="hero-summary"
          variants={fadeInUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          I turn complex data, marketplace dynamics, and operating challenges
          into strategy that ships. Most of my work sits at the intersection of
          analytics, business operations, and execution.
        </motion.p>
        <motion.div
          className="cta-row"
          variants={fadeInUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <a
            href="mailto:eitan@nifco.ca"
            className="btn btn-primary"
            aria-label="Email Eitan"
          >
            <Mail size={16} />
            Let&apos;s Connect
          </a>
          <a
            href="https://www.linkedin.com/in/eitan-nifco"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
            aria-label="Open LinkedIn profile"
          >
            <Linkedin size={16} />
            LinkedIn
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </section>

      <section className="stats-grid">
        {quickStats.map((item) => (
          <article key={item.label} className="glass-card">
            <p className="stat-value">{item.value}</p>
            <p className="stat-label">{item.label}</p>
          </article>
        ))}
      </section>

      <motion.section
        id="about"
        className="section"
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
      >
        <h2>About Me</h2>
        <p>
          I specialize in building clarity where complexity is high. Across
          consulting and operations roles, I&apos;ve worked with product,
          engineering, analytics, legal, and executive stakeholders to drive
          coordinated outcomes under pressure.
        </p>
        <p>
          I&apos;m especially interested in marketplace dynamics, pricing and
          incentive logic, and designing systems that improve customer and
          operator behavior at scale.
        </p>
        <div className="strength-grid">
          {strengths.map((item, index) => (
            <motion.article
              key={item.title}
              className="strength-card"
              variants={fadeInUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
            >
              <item.icon className="strength-icon" size={18} />
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="journey"
        className="section"
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
      >
        <h2>Career Journey</h2>
        <div className="timeline">
          {timeline.map((step, index) => (
            <motion.article
              key={`${step.role}-${step.period}`}
              className="timeline-item"
              variants={fadeInUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <p className="timeline-period">{step.period}</p>
              <h3>
                {step.role} <span>@ {step.company}</span>
              </h3>
              <p>{step.summary}</p>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="section cert-section"
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
      >
        <h2>Certifications & Expertise</h2>
        <div className="cert-grid">
          {certifications.map((cert) => (
            <p className="cert-pill" key={cert}>
              <BadgeCheck size={14} />
              {cert}
            </p>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="digital-twin"
        className="section digital-twin-section"
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
      >
        <h2>Ask My Digital Twin</h2>
        <DigitalTwinWidget />
      </motion.section>

      <motion.section
        id="portfolio"
        className="section"
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
      >
        <h2>Portfolio (Building Next)</h2>
        <p>
          A curated portfolio of strategic programs, operating model builds, and
          analytics-led execution work is currently in progress.
        </p>
        <div className="portfolio-links">
          <Link className="portfolio-link" href="/portfolio">
            View Portfolio Hub
            <ArrowUpRight size={16} />
          </Link>
          <a
            className="portfolio-link"
            href="https://www.linkedin.com/in/eitan-nifco"
            target="_blank"
            rel="noreferrer"
          >
            Interim Work Highlights on LinkedIn
            <ArrowUpRight size={16} />
          </a>
        </div>
      </motion.section>

      <section id="contact" className="section contact-card">
        <h2>Open To Conversations</h2>
        <p>
          Strategy, operations, marketplace systems, and high-stakes execution.
          If that&apos;s the challenge, I&apos;m interested.
        </p>
        <div className="cta-row">
          <a href="mailto:eitan@nifco.ca" className="btn btn-primary">
            <Mail size={16} />
            Start a Conversation
          </a>
          <a
            href="https://www.linkedin.com/in/eitan-nifco"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
          >
            <Linkedin size={16} />
            Connect on LinkedIn
          </a>
        </div>
      </section>
    </main>
  );
}
