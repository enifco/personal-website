import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BriefcaseBusiness, Cpu, LineChart } from "lucide-react";

const tracks = [
  {
    title: "Strategic Program Delivery",
    description:
      "Case studies around multi-workstream transformations, governance models, and delivery acceleration.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Marketplace & Operations Systems",
    description:
      "Frameworks and experiments focused on pricing logic, incentive structures, and resource optimization.",
    icon: LineChart,
  },
  {
    title: "Automation & AI Enablement",
    description:
      "Work that improves operating cadence through automation design, process simplification, and GenAI workflows.",
    icon: Cpu,
  },
];

export default function PortfolioPage() {
  return (
    <main className="portfolio-shell">
      <div className="portfolio-card">
        <Link href="/" className="back-link">
          <ArrowLeft size={16} />
          Back to Home
        </Link>
        <h1>Portfolio Hub</h1>
        <p>
          This section is intentionally structured for future expansion. Detailed
          case studies and selected work samples are being prepared.
        </p>

        <section className="portfolio-track-grid">
          {tracks.map((track) => (
            <article key={track.title} className="portfolio-track-card">
              <track.icon size={18} />
              <h2>{track.title}</h2>
              <p>{track.description}</p>
            </article>
          ))}
        </section>

        <a
          href="https://www.linkedin.com/in/eitan-nifco"
          target="_blank"
          rel="noreferrer"
          className="portfolio-cta"
        >
          See current professional highlights
          <ArrowUpRight size={16} />
        </a>
      </div>
    </main>
  );
}
