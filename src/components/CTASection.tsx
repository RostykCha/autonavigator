const DOMAIN_LINK = "https://porkbun.com/checkout/search?q=autonavigator.ai";

export default function CTASection() {
  return (
    <section id="about" className="border-t border-border relative overflow-hidden">
      {/* Subtle gradient background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(255,100,50,0.1), transparent 70%)",
        }}
      />

      <div className="relative max-w-[800px] mx-auto px-6 py-20 md:py-32 text-center">
        <p className="text-text-dim text-sm font-mono uppercase tracking-widest mb-4">
          Available Now
        </p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
          This domain won&apos;t be
          <br />
          <span className="text-text-muted">available forever.</span>
        </h2>
        <p className="text-text-muted text-base md:text-lg mt-6 max-w-[500px] mx-auto leading-relaxed">
          AutoNavigator.ai is listed exclusively on Porkbun. Secure this premium .ai domain before someone else does.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={DOMAIN_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-12 px-8 text-base font-medium rounded-full bg-text text-bg hover:bg-text/90 transition-colors"
          >
            Make an Offer
          </a>
          <a
            href={`mailto:info@autonavigator.ai`}
            className="inline-flex items-center justify-center h-12 px-8 text-base font-medium rounded-full border border-border-light text-text hover:border-text-muted hover:bg-white/5 transition-all"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
