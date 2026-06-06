import { AppShell } from "@/components/app-shell";
import { surfaceMeta, type Surface } from "@/lib/navigation";

type Section = {
  title: string;
  items: string[];
};

type PageScaffoldProps = {
  surface: Surface;
  title: string;
  route: string;
  summary: string;
  actions?: string[];
  sections: Section[];
};

export function PageScaffold({
  surface,
  title,
  route,
  summary,
  actions = [],
  sections
}: PageScaffoldProps) {
  const meta = surfaceMeta[surface];

  return (
    <AppShell surface={surface} title={title} subtitle={summary}>
      <section className="scaffold-story-card scaffold-story-card-wide">
        <div className="scaffold-story-topline">
          <span className="route-chip">{route}</span>
          <span className="scaffold-mode-pill">{meta.stance}</span>
        </div>
        <h2>{title} at a glance</h2>
        <p className="scaffold-story-copy">
          This view should feel operationally clear and product-led, with quick actions
          front and center instead of buried in dense tables or generic scaffolding.
        </p>

        <div className="scaffold-action-row">
          {actions.map((action) => (
            <span key={action} className="scaffold-action-pill">
              {action}
            </span>
          ))}
        </div>
      </section>

      {sections.map((section, index) => (
        <section key={section.title} className="scaffold-story-card">
          <span className="scaffold-section-kicker">
            {index === 0 ? "Primary block" : "Supporting block"}
          </span>
          <h3>{section.title}</h3>
          <ul className="scaffold-detail-list">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </AppShell>
  );
}
