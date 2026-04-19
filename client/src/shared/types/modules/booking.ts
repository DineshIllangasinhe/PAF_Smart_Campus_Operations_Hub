export type BookingStatus = "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED";

export interface Booking {
  id: string;
  resourceId: string;
  requestedByUserId: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  purpose: string;
  expectedAttendees: number;
  status: BookingStatus;
  reviewReason?: string;
  reviewedByUserId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface BookingPayload {
  resourceId: string;
  requestedByUserId: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  purpose: string;
  expectedAttendees: number;
}

export interface BookingReviewPayload {
  reviewedByUserId: string;
  reason?: string;
}
