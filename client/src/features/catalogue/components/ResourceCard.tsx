import type { Resource, ResourceType } from "../../../shared/types/resource";

function typeClass(t: ResourceType): string {
  switch (t) {
    case "ROOM":
    case "LECTURE_HALL":
      return "resource-card--room";
    case "LAB":
      return "resource-card--lab";
    case "MEETING_ROOM":
      return "resource-card--meet";
    case "EQUIPMENT":
      return "resource-card--equip";
    default:
      return "resource-card--lab";
  }
}

function badgeType(t: ResourceType): string {
  if (t === "ROOM" || t === "LECTURE_HALL") return "badge--room";
  if (t === "LAB") return "badge--lab";
  if (t === "MEETING_ROOM") return "badge--meet";
  return "badge--equipment";
}

const Pin = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M12 21s-8-4.5-8-11a8 8 0 0116 0c0 6.5-8 11-8 11z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const Users = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" />
  </svg>
);

const Clock = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

interface Props {
  resource: Resource;
  onEdit: (r: Resource) => void;
  onDelete: (r: Resource) => void;
}

export function ResourceCard({ resource: r, onEdit, onDelete }: Props) {
  const statusLabel = r.status === "ACTIVE" ? "Active" : "Out of service";
  return (
    <article className={`resource-card ${typeClass(r.type)}`} data-id={r.id}>
      <div className="resource-card__top">
        <span className={`badge ${badgeType(r.type)}`}>{r.type.replace(/_/g, " ")}</span>
        <span className={`badge ${r.status === "ACTIVE" ? "badge--active" : "badge--oos"}`}>{statusLabel}</span>
      </div>
      <h3 className="resource-card__title">{r.name}</h3>
      <p className="resource-card__loc">
        <Pin />
        <span>{r.location || "—"}</span>
      </p>
      <div className="resource-card__meta">
        <span>
          <Users /> Capacity <strong style={{ color: "var(--text)" }}>{r.capacity}</strong>
        </span>
        <span>
          <Clock /> {r.availableFrom} – {r.availableTo}
        </span>
      </div>
      <div className="resource-card__actions">
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => onEdit(r)}>
          Edit
        </button>
        <button type="button" className="btn btn--danger btn--sm" onClick={() => onDelete(r)}>
          Delete
        </button>
      </div>
    </article>
  );
}
