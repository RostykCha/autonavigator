const DOMAIN_LINK = "https://dan.com/buy-domain/autonavigator.ai";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-bg/80 border-b border-border">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-semibold text-text text-base tracking-tight">
            AutoNavigator<span className="text-text-muted">.ai</span>
          </span>
          <div className="hidden sm:flex items-center gap-5">
            <a href="#features" className="text-sm text-text-muted hover:text-text transition-colors">
              Features
            </a>
            <a href="#domain" className="text-sm text-text-muted hover:text-text transition-colors">
              Domain
            </a>
            <a href="#about" className="text-sm text-text-muted hover:text-text transition-colors">
              About
            </a>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="#about"
            className="hidden sm:inline-flex text-sm text-text-muted hover:text-text transition-colors"
          >
            Contact
          </a>
          <a
            href={DOMAIN_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-9 px-4 text-sm font-medium rounded-full bg-text text-bg hover:bg-text/90 transition-colors"
          >
            Buy Domain
          </a>
        </div>
      </div>
    </nav>
  );
}
