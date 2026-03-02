const DOMAIN_LINK = "https://dan.com/buy-domain/autonavigator.ai";

const features = [
  {
    title: "Your brand,\ndelivered.",
    description:
      "A premium .ai domain that conveys trust, innovation, and authority in the autonomous space.",
    span: "col-span-1 row-span-1",
    large: true,
  },
  {
    title: "Self-Driving Tech",
    description:
      "Perfect for autonomous vehicle companies building the next generation of self-driving systems.",
    link: true,
  },
  {
    title: "AI Navigation",
    description:
      "Ideal for AI-powered routing, mapping, and real-time navigation platforms.",
    link: true,
  },
  {
    title: "Fleet Management",
    description:
      "Position your autonomous fleet management or logistics platform with a name that resonates.",
    link: true,
  },
  {
    title: "Robotaxi Services",
    description:
      "Brand your robotaxi or ride-hailing service with a domain built for the autonomous era.",
    link: true,
  },
  {
    title: "ADAS & Safety",
    description:
      "A strong name for advanced driver-assistance systems and autonomous safety solutions.",
    link: true,
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden border border-border">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`bg-bg-card p-8 md:p-10 flex flex-col justify-between ${
                feature.large ? "md:row-span-2" : ""
              }`}
            >
              <div>
                <h3
                  className={`font-bold tracking-tight leading-tight mb-3 ${
                    feature.large
                      ? "text-2xl md:text-3xl"
                      : "text-lg md:text-xl"
                  }`}
                  style={{ whiteSpace: "pre-line" }}
                >
                  {feature.title}
                </h3>
                <p className="text-text-muted text-sm md:text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
              {feature.link && (
                <a
                  href={DOMAIN_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 mt-6 rounded-full border border-border-light hover:border-text-muted hover:bg-white/5 transition-all group"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="group-hover:translate-x-0.5 transition-transform"
                  >
                    <path
                      d="M3 8h10m0 0L9 4m4 4L9 12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
