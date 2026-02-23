import { CreateEventRequest, EventEntity } from "../models/eventModel";
import { eventRepository } from "../repositories/eventRepository";

const allowedStatus = new Set(["active", "inactive", "cancelled"]);
const allowedCategory = new Set(["conference", "workshop", "meetup", "webinar"]);

export const eventService = {
    create(payload: Partial<CreateEventRequest>): { error?: string; data?: EventEntity } {
        const { name } = payload;

        if (!name) {
            return { error: "Validation error: \\name\\ is required" };
        }

        const data = eventRepository.create(payload as CreateEventRequest);
        return { data };
    },
};