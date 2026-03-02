interface GlowButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}

export default function GlowButton({
  href,
  children,
  variant = "primary",
}: GlowButtonProps) {
  const variantClasses =
    variant === "primary"
      ? "bg-text text-bg hover:bg-text/90"
      : "bg-transparent border border-border-light text-text hover:border-text-muted hover:bg-white/5";

  return (
    <a
      href={href}
      target={href.startsWith("#") ? undefined : "_blank"}
      rel={href.startsWith("#") ? undefined : "noopener noreferrer"}
      className={`inline-flex items-center justify-center gap-2 h-12 px-6 text-base font-medium rounded-full transition-all duration-200 ${variantClasses}`}
    >
      {variant === "primary" && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 1l7 7-7 7V9.5H1v-3h7V1z" />
        </svg>
      )}
      {children}
    </a>
  );
}
