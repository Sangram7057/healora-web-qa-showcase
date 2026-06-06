import Link from "next/link";

type SiteHeaderProps = {
  variant?: "surface" | "hero";
};

export function SiteHeader({ variant = "surface" }: SiteHeaderProps) {
  if (variant === "hero") {
    return (
      <header className="site-header site-header-hero">
        <Link href="/" className="hero-wordmark">
          Healora
        </Link>

        <Link href="/app/welcome" className="menu-toggle" aria-label="Open care paths">
          <span />
          <span />
          <span />
        </Link>
      </header>
    );
  }

  return (
    <header className="site-header site-header-surface">
      <Link href="/" className="brand">
        <span className="brand-mark">H</span>
        <span className="brand-copy">
          <strong>Healora</strong>
          <small>Care-led health journeys</small>
        </span>
      </Link>

      <nav className="global-nav" aria-label="Global navigation">
        <Link href="/">Home</Link>
        <Link href="/app/welcome">Patient</Link>
        <Link href="/clinic/queue">Clinician</Link>
        <Link href="/admin/users">Admin</Link>
      </nav>

      <Link href="/app/onboarding/goals" className="header-cta">
        Start assessment
      </Link>
    </header>
  );
}
