const DOMAIN_LINK = "https://porkbun.com/checkout/search?q=autonavigator.ai";

export default function Footer() {
  return (
    <footer className="border-t border-border py-6">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="text-text-dim text-sm">
          &copy; {new Date().getFullYear()} autonavigator.ai
        </span>
        <span className="text-text-dim text-sm">
          Listed on{" "}
          <a
            href={DOMAIN_LINK}
            className="text-text-muted hover:text-text transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Porkbun
          </a>
        </span>
      </div>
    </footer>
  );
}
