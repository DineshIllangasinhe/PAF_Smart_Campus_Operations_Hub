import { useEffect, useState } from "react";
import { notificationApi } from "../../../shared/api/modulesApi";
import type { AppNotification } from "../../../shared/types/modules/notification";

export function NotificationPage() {
  const [userId, setUserId] = useState("user001");
  const [items, setItems] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      setItems(await notificationApi.listByUser(userId));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load notifications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const mark = async (id: string) => {
    try {
      await notificationApi.markAsRead(id, userId);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to mark read");
    }
  };

  const markAll = async () => {
    try {
      await notificationApi.markAllAsRead(userId);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to mark all read");
    }
  };

  return (
    <main className="main-section">
      <div className="section-head">
        <h2 className="section-head__title">Module D — Notifications</h2>
        <p className="section-head__sub">User notification panel for booking/ticket events.</p>
      </div>

      <div className="search-panel">
        <div className="search-panel__fields">
          <div className="field">
            <label className="field__label">User ID</label>
            <input className="input" value={userId} onChange={(e) => setUserId(e.target.value)} />
          </div>
          <div className="search-panel__actions">
            <button type="button" className="btn btn--accent" onClick={load}>
              Load
            </button>
            <button type="button" className="btn btn--ghost" onClick={markAll}>
              Mark all as read
            </button>
          </div>
        </div>
      </div>

      {loading && <div className="loading-banner"><span className="spinner" aria-hidden />Loading notifications...</div>}
      {error && <div className="toast toast--err">{error}</div>}

      {!loading && items.length === 0 && (
        <div className="empty-state">
          <h3 className="empty-state__title">No notifications</h3>
          <p className="empty-state__text">No events for this user yet.</p>
        </div>
      )}

      {!loading && items.length > 0 && (
        <div className="resource-grid">
          {items.map((n) => (
            <article key={n.id} className={`resource-card ${n.read ? "resource-card--room" : "resource-card--lab"}`}>
              <div className="resource-card__top">
                <span className={`badge ${n.read ? "badge--room" : "badge--lab"}`}>{n.type}</span>
                <span className="mono">{n.createdAt?.replace("T", " ").slice(0, 19) ?? ""}</span>
              </div>
              <h3 className="resource-card__title">{n.title}</h3>
              <p className="resource-card__loc"><span>{n.message}</span></p>
              <div className="resource-card__meta">
                <span>Ref: {n.referenceType ?? "-"} / {n.referenceId ?? "-"}</span>
                <span>Status: {n.read ? "READ" : "UNREAD"}</span>
              </div>
              {!n.read && (
                <div className="resource-card__actions">
                  <button type="button" className="btn btn--sm btn--accent" onClick={() => mark(n.id)}>
                    Mark read
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
