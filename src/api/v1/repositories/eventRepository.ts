import { CreateEventRequest, EventEntity } from "../models/eventModel";

const events: EventEntity[] = [];
let sequence = 0;

const nextId = (): string => {
    sequence += 1;
    return `evt_${String(sequence).padStart(6, "0")}`;
};

export const eventRepository = {
    create(payload: CreateEventRequest): EventEntity {
        const now = new Date().toISOString();

        const event: EventEntity = {
            id: nextId(),
            name: payload.name,
            date: new Date(payload.date).toISOString(),
            capacity: payload.capacity,
            registrationCount: payload.registrationCount ?? 0,
            status: payload.status,
            category: payload.category,
            createdAt: now,
            updatedAt: now,
        };

        events.push(event);
        return event;
    },

    getAll(): EventEntity[] {
        return events;
    },

    getById(id: string): EventEntity | undefined {
        return events.find((event) => event.id === id);
    },
};