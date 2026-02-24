import Joi from "joi";
import { CreateEventRequest, EventEntity } from "../models/eventModel";
import { eventRepository } from "../repositories/eventRepository";

const allowedStatus = new Set(["active", "cancelled", "completed"]);
const allowedCategory = new Set(["conference", "workshop", "meetup", "seminar", "general"]);

const createEventSchema = Joi.object({
    name: Joi.string().required().messages({
        "any.required": "Validation error: \\name\\ is required",
        "string.empty": "Validation error: \\name\\ is required",
    }),
    category: Joi.string().valid(...Array.from(allowedCategory)).required().messages({
        "any.only": "Validation error: category must be one from \"conference\", \"workshop\", \"meetup\", \"seminar\", \"general\"",
    }),
}).unknown(true);

export const eventService = {
    create(payload: Partial<CreateEventRequest>): { error?: string; data?: EventEntity } {
        const { error } = createEventSchema.validate(payload);

        if (error) {
            return { error: error.message };
        }

        const data = eventRepository.create(payload as CreateEventRequest);
        return { data };
    },
};