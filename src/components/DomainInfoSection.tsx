const DOMAIN_LINK = "https://porkbun.com/checkout/search?q=autonavigator.ai";

export default function DomainInfoSection() {
  return (
    <section id="domain" className="border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-24">
        <div className="text-center mb-12">
          <p className="text-text-dim text-sm font-mono uppercase tracking-widest mb-3">
            Domain Details
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            autonavigator.ai
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden border border-border">
          <div className="bg-bg-card p-6 md:p-8 text-center">
            <div className="text-3xl md:text-4xl font-bold text-text">.ai</div>
            <div className="text-text-muted text-sm mt-2">Premium AI TLD</div>
          </div>
          <div className="bg-bg-card p-6 md:p-8 text-center">
            <div className="text-3xl md:text-4xl font-bold text-text">17</div>
            <div className="text-text-muted text-sm mt-2">Characters</div>
          </div>
          <div className="bg-bg-card p-6 md:p-8 text-center">
            <div className="text-3xl md:text-4xl font-bold text-text">$2T+</div>
            <div className="text-text-muted text-sm mt-2">Target Market</div>
          </div>
          <div className="bg-bg-card p-6 md:p-8 text-center">
            <div className="text-3xl md:text-4xl font-bold text-text">1</div>
            <div className="text-text-muted text-sm mt-2">Available</div>
          </div>
        </div>

        <div className="text-center mt-10">
          <a
            href={DOMAIN_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-12 px-8 text-base font-medium rounded-full bg-text text-bg hover:bg-text/90 transition-colors"
          >
            Make an Offer on Porkbun
          </a>
        </div>
      </div>
    </section>
  );
}
