import GlowButton from "./GlowButton";
import AutonomousVisual from "./AutonomousVisual";
import NeuralBackground from "./NeuralBackground";

const DOMAIN_LINK = "https://porkbun.com/checkout/search?q=autonavigator.ai";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Neural network particle animation */}
      <div className="absolute inset-0 z-[0]">
        <NeuralBackground />
      </div>
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg z-[1]" />
      {/* Top fade from navbar */}
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-bg to-transparent z-[2]" />

      {/* Content */}
      <div className="relative z-10 pt-2 md:pt-3 text-center px-6">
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
            <span className="text-text-muted">The premium domain for autonomous navigation is available.</span>
            <br />
            <span className="text-text-dim">
              Own the brand that defines self-driving technology,
              AI&#8209;powered routing, and intelligent mobility.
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

        {/* Autonomous driving schematic */}
        <div
          className="mt-12 md:mt-16 w-full max-w-[900px] mx-auto h-[300px] sm:h-[400px] md:h-[450px] opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.45s" }}
        >
          <AutonomousVisual />
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-bg to-transparent z-10" />
    </section>
  );
}
