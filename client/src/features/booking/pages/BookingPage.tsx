import { useEffect, useState } from "react";
import { bookingApi } from "../../../shared/api/modulesApi";
import type { Booking, BookingStatus } from "../../../shared/types/modules/booking";

const defaultUser = "user001";

export function BookingPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [status, setStatus] = useState<"" | BookingStatus>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    resourceId: "",
    requestedByUserId: defaultUser,
    bookingDate: "",
    startTime: "09:00",
    endTime: "10:00",
    purpose: "",
    expectedAttendees: 10,
  });

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await bookingApi.listAll(status || undefined);
      setBookings(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, [status]);

  const create = async () => {
    setError("");
    try {
      await bookingApi.create({
        ...form,
        expectedAttendees: Number(form.expectedAttendees),
      });
      setForm({ ...form, purpose: "", resourceId: "" });
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create booking");
    }
  };

  const approve = async (id: string) => {
    try {
      await bookingApi.approve(id, { reviewedByUserId: "admin001", reason: "Approved by admin" });
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to approve booking");
    }
  };

  const reject = async (id: string) => {
    try {
      await bookingApi.reject(id, { reviewedByUserId: "admin001", reason: "Slot no longer available" });
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to reject booking");
    }
  };

  const cancel = async (id: string, userId: string) => {
    try {
      await bookingApi.cancel(id, userId);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to cancel booking");
    }
  };

  return (
    <main className="main-section">
      <div className="section-head">
        <h2 className="section-head__title">Module B — Booking Management</h2>
        <p className="section-head__sub">Create booking requests and move workflow: PENDING -&gt; APPROVED/REJECTED -&gt; CANCELLED.</p>
      </div>

      <div className="search-panel">
        <div className="search-panel__fields">
          <div className="field">
            <label className="field__label">Resource ID</label>
            <input className="input" value={form.resourceId} onChange={(e) => setForm({ ...form, resourceId: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">User ID</label>
            <input className="input" value={form.requestedByUserId} onChange={(e) => setForm({ ...form, requestedByUserId: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Date</label>
            <input className="input" type="date" value={form.bookingDate} onChange={(e) => setForm({ ...form, bookingDate: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Start</label>
            <input className="input" type="time" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">End</label>
            <input className="input" type="time" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} />
          </div>
          <div className="field">
            <label className="field__label">Attendees</label>
            <input
              className="input"
              type="number"
              min={1}
              value={form.expectedAttendees}
              onChange={(e) => setForm({ ...form, expectedAttendees: Number(e.target.value) || 0 })}
            />
          </div>
          <div className="field field--grow">
            <label className="field__label">Purpose</label>
            <input className="input" value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} />
          </div>
          <div className="search-panel__actions">
            <button type="button" className="btn btn--accent" onClick={create}>
              Create booking
            </button>
          </div>
        </div>
      </div>

      <div className="search-panel">
        <div className="search-panel__fields">
          <div className="field">
            <label className="field__label">Filter status</label>
            <select className="input input--select" value={status} onChange={(e) => setStatus(e.target.value as "" | BookingStatus)}>
              <option value="">All</option>
              <option value="PENDING">PENDING</option>
              <option value="APPROVED">APPROVED</option>
              <option value="REJECTED">REJECTED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
          </div>
          <div className="search-panel__actions">
            <button type="button" className="btn btn--ghost" onClick={load}>
              Refresh
            </button>
          </div>
        </div>
      </div>

      {loading && <div className="loading-banner"><span className="spinner" aria-hidden />Loading bookings...</div>}
      {error && <div className="toast toast--err">{error}</div>}

      {!loading && bookings.length === 0 && (
        <div className="empty-state">
          <h3 className="empty-state__title">No bookings found</h3>
          <p className="empty-state__text">Create one above or adjust status filter.</p>
        </div>
      )}

      {!loading && bookings.length > 0 && (
        <div className="resource-grid">
          {bookings.map((b) => (
            <article className="resource-card resource-card--meet" key={b.id}>
              <div className="resource-card__top">
                <span className="badge badge--meet">{b.status}</span>
                <span className="mono">{b.bookingDate}</span>
              </div>
              <h3 className="resource-card__title">{b.purpose}</h3>
              <p className="resource-card__loc">
                <span>Resource: {b.resourceId}</span>
              </p>
              <div className="resource-card__meta">
                <span>User: {b.requestedByUserId}</span>
                <span>{b.startTime} - {b.endTime}</span>
                <span>Attendees: {b.expectedAttendees}</span>
              </div>
              <div className="resource-card__actions">
                {b.status === "PENDING" && (
                  <>
                    <button type="button" className="btn btn--sm btn--accent" onClick={() => approve(b.id)}>
                      Approve
                    </button>
                    <button type="button" className="btn btn--sm btn--danger" onClick={() => reject(b.id)}>
                      Reject
                    </button>
                  </>
                )}
                {b.status !== "CANCELLED" && b.status !== "REJECTED" && (
                  <button type="button" className="btn btn--sm btn--ghost" onClick={() => cancel(b.id, b.requestedByUserId)}>
                    Cancel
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
