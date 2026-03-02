const DOMAIN_LINK = "https://dan.com/buy-domain/autonavigator.ai";

const metrics = [
  { label: "Autonomous Vehicle", value: "$2T+", suffix: "market by 2030" },
  { label: "Self-Driving AI", value: "40%", suffix: "CAGR growth rate" },
  { label: "Premium .AI Domains", value: "3x", suffix: "value increase YoY" },
];

const tags = ["Self-Driving", "Autonomous Vehicles", "AI Navigation", "Robotaxi", "ADAS"];

export default function SocialProofSection() {
  return (
    <section className="border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* Left: animated metrics */}
          <div>
            <div className="space-y-2 text-xl sm:text-2xl md:text-[1.7rem] leading-snug tracking-tight">
              {metrics.map((m) => (
                <p key={m.label}>
                  <span className="font-bold text-text">{m.label}</span>{" "}
                  <span className="text-text-muted">
                    {m.suffix} of{" "}
                    <span className="text-text font-semibold">{m.value}</span>.
                  </span>
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-8">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center h-8 px-3 text-sm rounded-full border border-border-light text-text-muted hover:text-text hover:border-text-dim transition-colors cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: description + CTA */}
          <div className="flex flex-col justify-center">
            <p className="text-text-muted text-base md:text-lg leading-relaxed">
              AutoNavigator.ai is the perfect brand name for the booming
              autonomous vehicle and AI navigation industry. A single, memorable
              domain that positions your company at the forefront of self-driving
              technology.
            </p>
            <div className="mt-6">
              <a
                href={DOMAIN_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-text hover:text-text-muted transition-colors group"
              >
                Acquire this domain
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="group-hover:translate-x-0.5 transition-transform"
                >
                  <path
                    d="M6 3l5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
