export type NotificationType =
  | "BOOKING_STATUS_CHANGED"
  | "TICKET_STATUS_CHANGED"
  | "TICKET_COMMENT_ADDED"
  | "SYSTEM";

export interface AppNotification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  referenceType?: string;
  referenceId?: string;
  read: boolean;
  readAt?: string;
  createdAt?: string;
}
