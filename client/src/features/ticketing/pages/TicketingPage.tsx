import { useEffect, useState } from "react";
import { ticketApi } from "../../../shared/api/modulesApi";
import type { Ticket, TicketCategory, TicketComment, TicketPriority, TicketStatus } from "../../../shared/types/modules/ticketing";

const defaultUser = "user001";

export function TicketingPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selected, setSelected] = useState<Ticket | null>(null);
  const [comments, setComments] = useState<TicketComment[]>([]);
  const [status, setStatus] = useState<"" | TicketStatus>("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [commentText, setCommentText] = useState("");

  const [form, setForm] = useState({
    createdByUserId: defaultUser,
    resourceId: "",
    location: "",
    category: "FACILITY" as TicketCategory,
    description: "",
    priority: "MEDIUM" as TicketPriority,
    preferredContact: "",
  });

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      setTickets(await ticketApi.listAll(status || undefined));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load tickets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, [status]);

  const create = async () => {
    try {
      await ticketApi.create(form);
      setForm({ ...form, location: "", description: "", resourceId: "" });
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create ticket");
    }
  };

  const updateStatus = async (ticket: Ticket, next: TicketStatus) => {
    try {
      await ticketApi.update(ticket.id, {
        updatedByUserId: "admin001",
        status: next,
        assignedTechnicianId: next === "IN_PROGRESS" ? "tech001" : ticket.assignedTechnicianId,
        resolutionNotes: next === "RESOLVED" ? "Issue resolved by technician." : ticket.resolutionNotes,
        rejectionReason: next === "REJECTED" ? "Invalid/duplicate incident." : ticket.rejectionReason,
      });
      await load();
      if (selected?.id === ticket.id) {
        const refreshed = (await ticketApi.listAll()).find((t) => t.id === ticket.id) || null;
        setSelected(refreshed);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update ticket");
    }
  };

  const openComments = async (ticket: Ticket) => {
    setSelected(ticket);
    try {
      setComments(await ticketApi.listComments(ticket.id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load comments");
    }
  };

  const addComment = async () => {
    if (!selected || !commentText.trim()) return;
    try {
      await ticketApi.addComment(selected.id, defaultUser, commentText.trim());
      setCommentText("");
      setComments(await ticketApi.listComments(selected.id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to add comment");
    }
  };

  return (
    <main className="main-section">
      <div className="section-head">
        <h2 className="section-head__title">Module C — Maintenance & Incident Ticketing</h2>
        <p className="section-head__sub">Create incidents, update workflow, assign technicians, and collaborate via comments.</p>
      </div>

      <div className="search-panel">
        <div className="search-panel__fields">
          <div className="field">
            <label className="field__label">User ID</label>
            <input className="input" value={form.createdByUserId} onChange={(e) => setForm({ ...form, createdByUserId: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Resource ID (optional)</label>
            <input className="input" value={form.resourceId} onChange={(e) => setForm({ ...form, resourceId: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Location</label>
            <input className="input" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Category</label>
            <select className="input input--select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as TicketCategory })}>
              <option value="ELECTRICAL">ELECTRICAL</option>
              <option value="NETWORK">NETWORK</option>
              <option value="HARDWARE">HARDWARE</option>
              <option value="FACILITY">FACILITY</option>
              <option value="OTHER">OTHER</option>
            </select>
          </div>
          <div className="field">
            <label className="field__label">Priority</label>
            <select className="input input--select" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as TicketPriority })}>
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
              <option value="CRITICAL">CRITICAL</option>
            </select>
          </div>
          <div className="field field--grow">
            <label className="field__label">Description</label>
            <input className="input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="field field--grow">
            <label className="field__label">Preferred contact</label>
            <input className="input" value={form.preferredContact} onChange={(e) => setForm({ ...form, preferredContact: e.target.value })} />
          </div>
          <div className="search-panel__actions">
            <button type="button" className="btn btn--accent" onClick={create}>
              Create ticket
            </button>
          </div>
        </div>
      </div>

      <div className="search-panel">
        <div className="search-panel__fields">
          <div className="field">
            <label className="field__label">Filter status</label>
            <select className="input input--select" value={status} onChange={(e) => setStatus(e.target.value as "" | TicketStatus)}>
              <option value="">All</option>
              <option value="OPEN">OPEN</option>
              <option value="IN_PROGRESS">IN_PROGRESS</option>
              <option value="RESOLVED">RESOLVED</option>
              <option value="CLOSED">CLOSED</option>
              <option value="REJECTED">REJECTED</option>
            </select>
          </div>
          <div className="search-panel__actions">
            <button type="button" className="btn btn--ghost" onClick={load}>
              Refresh
            </button>
          </div>
        </div>
      </div>

      {loading && <div className="loading-banner"><span className="spinner" aria-hidden />Loading tickets...</div>}
      {error && <div className="toast toast--err">{error}</div>}

      {!loading && (
        <div className="resource-grid">
          {tickets.map((t) => (
            <article className="resource-card resource-card--equip" key={t.id}>
              <div className="resource-card__top">
                <span className="badge badge--equipment">{t.priority}</span>
                <span className="badge badge--meet">{t.status}</span>
              </div>
              <h3 className="resource-card__title">{t.category} — {t.location}</h3>
              <p className="resource-card__loc"><span>{t.description}</span></p>
              <div className="resource-card__meta">
                <span>By: {t.createdByUserId}</span>
                <span>Contact: {t.preferredContact}</span>
              </div>
              <div className="resource-card__actions">
                <button type="button" className="btn btn--sm btn--ghost" onClick={() => openComments(t)}>
                  Comments
                </button>
                <button type="button" className="btn btn--sm btn--accent" onClick={() => updateStatus(t, "IN_PROGRESS")}>
                  In progress
                </button>
                <button type="button" className="btn btn--sm btn--accent" onClick={() => updateStatus(t, "RESOLVED")}>
                  Resolve
                </button>
                <button type="button" className="btn btn--sm btn--danger" onClick={() => updateStatus(t, "REJECTED")}>
                  Reject
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {selected && (
        <div className="search-panel" style={{ marginTop: "1rem" }}>
          <div className="section-head">
            <h3 className="section-head__title" style={{ fontSize: "1.15rem" }}>Comments for ticket {selected.id}</h3>
          </div>
          <div className="search-panel__fields">
            <div className="field field--grow">
              <label className="field__label">New comment</label>
              <input className="input" value={commentText} onChange={(e) => setCommentText(e.target.value)} />
            </div>
            <div className="search-panel__actions">
              <button type="button" className="btn btn--accent" onClick={addComment}>
                Add comment
              </button>
            </div>
          </div>
          <div style={{ marginTop: "1rem", display: "grid", gap: "0.5rem" }}>
            {comments.map((c) => (
              <div key={c.id} className="resource-card resource-card--lab" style={{ padding: "0.8rem 1rem" }}>
                <div className="mono">{c.authorUserId}</div>
                <div>{c.content}</div>
              </div>
            ))}
            {comments.length === 0 && <div className="mono">No comments yet.</div>}
          </div>
        </div>
      )}
    </main>
  );
}
