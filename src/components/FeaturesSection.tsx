const features = [
  {
    title: "Self-Driving Tech",
    description:
      "Launch your autonomous vehicle company with a name customers and investors remember. AutoNavigator.ai says exactly what you do.",
  },
  {
    title: "AI Navigation",
    description:
      "Build your AI-powered routing, mapping, or real-time navigation platform on a domain that owns the category.",
  },
  {
    title: "Fleet Management",
    description:
      "Give your autonomous fleet or logistics platform a name that commands attention and drives inbound traffic.",
  },
  {
    title: "Robotaxi Services",
    description:
      "Brand your robotaxi or autonomous ride-hailing service with a domain built for the $2T self-driving market.",
  },
  {
    title: "ADAS & Safety",
    description:
      "Establish authority in advanced driver-assistance systems with a domain that signals cutting-edge AI capability.",
  },
  {
    title: "Smart Mobility",
    description:
      "Position your connected vehicle or intelligent transport platform with a domain built for the future of movement.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-24">
        <div className="mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Your brand, delivered.
          </h2>
          <p className="text-text-muted mt-3 max-w-[520px] text-sm md:text-base leading-relaxed">
            A premium .ai domain that instantly communicates trust, innovation,
            and market leadership in autonomous technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden border border-border">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-bg-card p-8 md:p-10"
            >
              <h3 className="text-lg md:text-xl font-bold tracking-tight leading-tight mb-3">
                {feature.title}
              </h3>
              <p className="text-text-muted text-sm md:text-base leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
