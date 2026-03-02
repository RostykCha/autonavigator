"use client";

import { useState } from "react";

const DOMAIN_LINK = "https://porkbun.com/checkout/search?q=autonavigator.ai";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#domain", label: "Domain" },
  { href: "#about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-bg/80 border-b border-border">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-semibold text-text text-base tracking-tight">
            AutoNavigator<span className="text-text-muted">.ai</span>
          </span>
          <div className="hidden sm:flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-text-muted hover:text-text transition-colors"
              >
                {link.label}
              </a>
            ))}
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
            className="inline-flex items-center justify-center h-11 px-4 text-sm font-medium rounded-full bg-text text-bg hover:bg-text/90 transition-colors"
          >
            Buy Domain
          </a>
          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="sm:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-border-light text-text-muted hover:text-text hover:border-text-dim transition-colors"
            aria-label="Toggle menu"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              {open ? (
                <path
                  d="M4 4l10 10M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2 5h14M2 9h14M2 13h14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {open && (
        <div className="sm:hidden border-t border-border bg-bg/95 backdrop-blur-md">
          <div className="px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm text-text-muted hover:text-text transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#about"
              onClick={() => setOpen(false)}
              className="py-3 text-sm text-text-muted hover:text-text transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
