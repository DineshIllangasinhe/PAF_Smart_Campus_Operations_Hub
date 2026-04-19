import type { Resource } from "../../../shared/types/resource";

interface Props {
  resources: Resource[];
}

export function StatStrip({ resources }: Props) {
  const total = resources.length;
  const active = resources.filter((r) => r.status === "ACTIVE").length;
  const locations = new Set(resources.map((r) => r.location?.trim()).filter(Boolean)).size;

  return (
    <section className="stats" aria-label="Overview">
      <div className="stats__inner">
        <article className="stat-card">
          <span className="stat-card__label">Total resources</span>
          <strong className="stat-card__value">{total}</strong>
          <span className="stat-card__hint">in current view</span>
        </article>
        <article className="stat-card stat-card--highlight">
          <span className="stat-card__label">Active</span>
          <strong className="stat-card__value">{active}</strong>
          <span className="stat-card__hint">ready to use</span>
        </article>
        <article className="stat-card">
          <span className="stat-card__label">Locations</span>
          <strong className="stat-card__value">{locations}</strong>
          <span className="stat-card__hint">unique sites</span>
        </article>
      </div>
    </section>
  );
}
