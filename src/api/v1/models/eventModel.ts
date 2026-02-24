export type EventStatus = "active" | "inactive";
export type EventCategory = "conference" | "workshop" | "meetup" | "seminar" | "general";

export interface CreateEventRequest {
    name: string;
    date: string;
    capacity: number;
    registrationCount?: number;
    status: EventStatus;
    category: EventCategory;
}

export interface UpdateEventRequest {
    name?: string;
    date?: string;
    capacity?: number;
    registrationCount?: number;
    status?: EventStatus;
    category?: EventCategory;
}

export interface EventEntity {
    id: string;
    name: string;
    date: string;
    capacity: number;
    registrationCount: number;
    status: EventStatus;
    category: EventCategory;
    createdAt: string;
    updatedAt: string;
}