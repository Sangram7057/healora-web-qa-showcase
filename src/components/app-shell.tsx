import Link from "next/link";
import { type CSSProperties, PropsWithChildren } from "react";

import { SiteHeader } from "@/components/site-header";
import { navigation, surfaceMeta, type Surface } from "@/lib/navigation";

type AppShellProps = PropsWithChildren<{
  surface: Surface;
  title: string;
  subtitle: string;
}>;

export function AppShell({ children, surface, title, subtitle }: AppShellProps) {
  const meta = surfaceMeta[surface];
  const surfaceStyle = {
    "--surface-accent": meta.accent
  } as CSSProperties;

  return (
    <div
      className={`page-frame surface-page surface-page-${surface}`}
      style={surfaceStyle}
    >
      <SiteHeader />

      <header className="surface-hero-shell">
        <div className="surface-hero-main">
          <div className="surface-hero-meta">
            <span className="surface-eyebrow">{meta.label} surface</span>
            <span className="surface-stance-pill">{meta.stance}</span>
          </div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>

        <div className="surface-hero-side">
          <span className="surface-side-label">Why this view matters</span>
          <strong>{meta.description}</strong>

          <div className="surface-signal-row">
            {meta.signals.map((signal) => (
              <span key={signal} className="surface-signal-pill">
                {signal}
              </span>
            ))}
          </div>
        </div>
      </header>

      <nav className="surface-nav-strip" aria-label={`${meta.label} navigation`}>
        {navigation[surface].map((item) => (
          <Link key={item.href} href={item.href} className="surface-nav-pill">
            {item.label}
          </Link>
        ))}
      </nav>

      <main className="surface-content-grid">{children}</main>
    </div>
  );
}
