import GlowButton from "./GlowButton";
import PrismVisual from "./PrismVisual";

const DOMAIN_LINK = "https://dan.com/buy-domain/autonavigator.ai";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg" />
      {/* Top fade from navbar */}
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-bg to-transparent z-[1]" />

      {/* Content */}
      <div className="relative z-10 pt-24 md:pt-32 text-center px-6">
        <div className="max-w-[900px] mx-auto">
          <h1
            className="domain-title text-5xl sm:text-7xl md:text-[5.5rem] lg:text-[6.5rem] font-bold tracking-tighter leading-[1] opacity-0 animate-fade-in-up"
          >
            AutoNavigator.ai
          </h1>

          <p
            className="text-lg md:text-xl mt-6 max-w-[640px] mx-auto leading-relaxed opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.15s" }}
          >
            <span className="text-text-muted">The future of autonomous navigation starts here.</span>
            <br />
            <span className="text-text-dim">
              A premium .ai domain for self-driving technology
              and AI&#8209;powered routing.
            </span>
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <GlowButton href={DOMAIN_LINK}>
              Make an Offer
            </GlowButton>
            <GlowButton href="#features" variant="secondary">
              Learn More
            </GlowButton>
          </div>
        </div>

        {/* Prism / spectrum visual */}
        <div
          className="mt-12 md:mt-16 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.45s" }}
        >
          <PrismVisual />
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-bg to-transparent z-10" />
    </section>
  );
}
