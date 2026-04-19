export type TicketStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED" | "REJECTED";
export type TicketPriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
export type TicketCategory = "ELECTRICAL" | "NETWORK" | "HARDWARE" | "FACILITY" | "OTHER";

export interface Ticket {
  id: string;
  createdByUserId: string;
  resourceId?: string;
  location: string;
  category: TicketCategory;
  description: string;
  priority: TicketPriority;
  preferredContact: string;
  attachments?: string[];
  status: TicketStatus;
  assignedTechnicianId?: string;
  resolutionNotes?: string;
  rejectionReason?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TicketComment {
  id: string;
  ticketId: string;
  authorUserId: string;
  content: string;
  createdAt?: string;
  updatedAt?: string;
}
