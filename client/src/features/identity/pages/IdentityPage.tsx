import { useEffect, useState } from "react";
import { identityApi } from "../../../shared/api/modulesApi";
import type { AppUser, UserRole } from "../../../shared/types/modules/identity";

export function IdentityPage() {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ email: "", displayName: "", role: "USER" as UserRole });

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      setUsers(await identityApi.listUsers());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const create = async () => {
    try {
      await identityApi.createUser(form);
      setForm({ email: "", displayName: "", role: "USER" });
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create user");
    }
  };

  const changeRole = async (userId: string, role: UserRole) => {
    try {
      await identityApi.updateRole(userId, role);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update role");
    }
  };

  const deactivate = async (userId: string) => {
    try {
      await identityApi.deactivate(userId);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to deactivate");
    }
  };

  return (
    <main className="main-section">
      <div className="section-head">
        <h2 className="section-head__title">Module E — Identity / Roles</h2>
        <p className="section-head__sub">Baseline role administration (USER / ADMIN / TECHNICIAN).</p>
      </div>

      <div className="search-panel">
        <div className="search-panel__fields">
          <div className="field">
            <label className="field__label">Email</label>
            <input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Display name</label>
            <input className="input" value={form.displayName} onChange={(e) => setForm({ ...form, displayName: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Role</label>
            <select className="input input--select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}>
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
              <option value="TECHNICIAN">TECHNICIAN</option>
            </select>
          </div>
          <div className="search-panel__actions">
            <button type="button" className="btn btn--accent" onClick={create}>
              Create user
            </button>
            <button type="button" className="btn btn--ghost" onClick={load}>
              Refresh
            </button>
          </div>
        </div>
      </div>

      {loading && <div className="loading-banner"><span className="spinner" aria-hidden />Loading users...</div>}
      {error && <div className="toast toast--err">{error}</div>}

      {!loading && users.length === 0 && (
        <div className="empty-state">
          <h3 className="empty-state__title">No users</h3>
          <p className="empty-state__text">Create the first user to start role management.</p>
        </div>
      )}

      {!loading && users.length > 0 && (
        <div className="resource-grid">
          {users.map((u) => (
            <article key={u.id} className="resource-card resource-card--room">
              <div className="resource-card__top">
                <span className="badge badge--room">{u.role}</span>
                <span className={`badge ${u.active ? "badge--active" : "badge--oos"}`}>{u.active ? "ACTIVE" : "INACTIVE"}</span>
              </div>
              <h3 className="resource-card__title">{u.displayName}</h3>
              <p className="resource-card__loc"><span>{u.email}</span></p>
              <div className="resource-card__actions">
                <button type="button" className="btn btn--sm btn--ghost" onClick={() => changeRole(u.id, "USER")}>
                  USER
                </button>
                <button type="button" className="btn btn--sm btn--ghost" onClick={() => changeRole(u.id, "ADMIN")}>
                  ADMIN
                </button>
                <button type="button" className="btn btn--sm btn--ghost" onClick={() => changeRole(u.id, "TECHNICIAN")}>
                  TECH
                </button>
                {u.active && (
                  <button type="button" className="btn btn--sm btn--danger" onClick={() => deactivate(u.id)}>
                    Deactivate
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
