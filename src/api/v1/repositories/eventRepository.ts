import { CreateEventRequest, EventEntity, UpdateEventRequest } from "../models/eventModel";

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

    updateById(id: string, payload: UpdateEventRequest): EventEntity | undefined {
        const index = events.findIndex((event) => event.id === id);

        if (index === -1) {
            return undefined;
        }

        const existingEvent = events[index];
        const now = new Date().toISOString();

        const updatedEvent: EventEntity = {
            ...existingEvent,
            ...payload,
            date: payload.date ? new Date(payload.date).toISOString() : existingEvent.date,
            updatedAt: now,
        };

        events[index] = updatedEvent;
        return updatedEvent;
    },

    deleteById(id: string): EventEntity | undefined {
        const index = events.findIndex((event) => event.id === id);
        const [deletedEvent] = events.splice(index, 1);
        return deletedEvent;
    },
};