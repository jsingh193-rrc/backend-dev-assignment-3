import { CreateEventRequest, EventEntity } from "../models/eventModel";
import { eventRepository } from "../repositories/eventRepository";

const allowedStatus = new Set(["active", "inactive", "cancelled"]);
const allowedCategory = new Set(["conference", "workshop", "meetup", "webinar"]);

export const eventService = {
    create(payload: Partial<CreateEventRequest>): { error?: string; data?: EventEntity } {
        const { name, date, capacity, registrationCount = 0, status, category } = payload;
        const data = eventRepository.create(payload as CreateEventRequest);
        return { data };
    },
};