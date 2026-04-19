/** Mirrors {@code com.smartcampus.catalogue.domain.ResourceType}. */
export type ResourceType =
  | "ROOM"
  | "LECTURE_HALL"
  | "LAB"
  | "MEETING_ROOM"
  | "EQUIPMENT";

export type ResourceStatus = "ACTIVE" | "OUT_OF_SERVICE";

export interface Resource {
  id: string;
  name: string;
  type: ResourceType;
  capacity: number;
  location: string;
  status: ResourceStatus;
  availableFrom: string;
  availableTo: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ResourcePayload {
  name: string;
  type: ResourceType;
  capacity: number;
  location: string;
  status: ResourceStatus;
  availableFrom: string;
  availableTo: string;
}
