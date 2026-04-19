import type { ApiResponse, ErrorBody } from "../types/api";
import type { Booking, BookingPayload, BookingReviewPayload, BookingStatus } from "../types/modules/booking";
import type { AppUser, UserRole } from "../types/modules/identity";
import type { AppNotification } from "../types/modules/notification";
import type { Ticket, TicketComment, TicketStatus } from "../types/modules/ticketing";
import { formatErrorMessage } from "./http";

async function readJson(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function unwrap<T>(res: Response): Promise<T> {
  const json = await readJson(res);
  if (!res.ok) throw new Error(formatErrorMessage(json as ErrorBody | null, `HTTP ${res.status}`));
  const body = json as ApiResponse<T> | null;
  if (!body) throw new Error("Unexpected response");
  return body.data;
}

// Booking (B)
export const bookingApi = {
  create: async (payload: BookingPayload): Promise<Booking> =>
    unwrap(
      await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
    ),
  listAll: async (status?: BookingStatus): Promise<Booking[]> =>
    unwrap(await fetch(status ? `/api/bookings?status=${status}` : "/api/bookings")),
  listMine: async (userId: string): Promise<Booking[]> =>
    unwrap(await fetch(`/api/bookings/my?userId=${encodeURIComponent(userId)}`)),
  approve: async (id: string, payload: BookingReviewPayload): Promise<Booking> =>
    unwrap(
      await fetch(`/api/bookings/${id}/approve`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
    ),
  reject: async (id: string, payload: BookingReviewPayload): Promise<Booking> =>
    unwrap(
      await fetch(`/api/bookings/${id}/reject`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
    ),
  cancel: async (id: string, cancelledByUserId: string): Promise<Booking> =>
    unwrap(
      await fetch(`/api/bookings/${id}/cancel?cancelledByUserId=${encodeURIComponent(cancelledByUserId)}`, {
        method: "PATCH",
      })
    ),
};

// Ticketing (C)
export const ticketApi = {
  create: async (payload: Partial<Ticket> & Pick<Ticket, "createdByUserId" | "location" | "category" | "description" | "priority" | "preferredContact">): Promise<Ticket> =>
    unwrap(
      await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
    ),
  listAll: async (status?: TicketStatus): Promise<Ticket[]> =>
    unwrap(await fetch(status ? `/api/tickets?status=${status}` : "/api/tickets")),
  listMine: async (userId: string): Promise<Ticket[]> =>
    unwrap(await fetch(`/api/tickets/my?userId=${encodeURIComponent(userId)}`)),
  update: async (
    id: string,
    payload: { updatedByUserId: string; status: TicketStatus; assignedTechnicianId?: string; resolutionNotes?: string; rejectionReason?: string }
  ): Promise<Ticket> =>
    unwrap(
      await fetch(`/api/tickets/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
    ),
  addComment: async (ticketId: string, authorUserId: string, content: string): Promise<TicketComment> =>
    unwrap(
      await fetch(`/api/tickets/${ticketId}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ authorUserId, content }),
      })
    ),
  listComments: async (ticketId: string): Promise<TicketComment[]> =>
    unwrap(await fetch(`/api/tickets/${ticketId}/comments`)),
  deleteComment: async (commentId: string, requesterUserId: string): Promise<void> => {
    await unwrap<void>(
      await fetch(`/api/tickets/comments/${commentId}?requesterUserId=${encodeURIComponent(requesterUserId)}`, {
        method: "DELETE",
      })
    );
  },
};

// Notifications (D)
export const notificationApi = {
  listByUser: async (userId: string): Promise<AppNotification[]> =>
    unwrap(await fetch(`/api/notifications?userId=${encodeURIComponent(userId)}`)),
  markAsRead: async (id: string, userId: string): Promise<AppNotification> =>
    unwrap(await fetch(`/api/notifications/${id}/read?userId=${encodeURIComponent(userId)}`, { method: "PATCH" })),
  markAllAsRead: async (userId: string): Promise<void> => {
    await unwrap<void>(await fetch(`/api/notifications/read-all?userId=${encodeURIComponent(userId)}`, { method: "PATCH" }));
  },
};

// Identity (E baseline)
export const identityApi = {
  listUsers: async (): Promise<AppUser[]> => unwrap(await fetch("/api/identity/users")),
  createUser: async (payload: { email: string; displayName: string; role: UserRole }): Promise<AppUser> =>
    unwrap(
      await fetch("/api/identity/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
    ),
  updateRole: async (userId: string, role: UserRole): Promise<AppUser> =>
    unwrap(
      await fetch(`/api/identity/users/${userId}/role`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      })
    ),
  deactivate: async (userId: string): Promise<AppUser> =>
    unwrap(await fetch(`/api/identity/users/${userId}/deactivate`, { method: "PATCH" })),
};
