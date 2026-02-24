import Joi from "joi";
import { CreateEventRequest, EventEntity } from "../models/eventModel";
import { eventRepository } from "../repositories/eventRepository";

const allowedStatus = new Set(["active", "cancelled", "completed"]);
const allowedCategory = new Set(["conference", "workshop", "meetup", "seminar", "general"]);

const createEventSchema = Joi.object({
    name: Joi.string().min(3).required().messages({
        "any.required": "Validation error: \\name\\ is required",
        "string.empty": "Validation error: \\name\\ is required",
        "string.min": "Validation error: \"name\" length must be at least 3 characters long",
    }),
    date: Joi.date().greater("now").messages({
        "date.greater": "Validation error: \"date\" must be greater than \"now\"",
    }),
    registrationCount: Joi.number().integer().min(5).max(Joi.ref("capacity")).messages({
        "number.max": "Validation error: \"registrationCount\" must be less than or equal to ref:capacity",
    }),
    capacity: Joi.number().integer().min(5).messages({
        "number.min": "Validation error: \"capacity\" must be greater than or equal to 5",
        "number.integer": "must be an integer"
    }),
    category: Joi.string().valid(...Array.from(allowedCategory)).required().messages({
        "any.only": "Validation error: category must be one from \"conference\", \"workshop\", \"meetup\", \"seminar\", \"general\"",
    }),
}).rename("registerationCount", "registrationCount", { ignoreUndefined: true }).unknown(true);

const eventIdSchema = Joi.string().pattern(/^evt_\d{6}$/).required().messages({
    "string.empty": "Validation error: \"id\" is required",
    "string.pattern.base": "Validation error: \"id\" must be in format evt_000001",
    "any.required": "Validation error: \"id\" is required",
});

export const eventService = {
    create(payload: Partial<CreateEventRequest>): { error?: string; data?: EventEntity } {
        const { error } = createEventSchema.validate(payload);

        if (error) {
            return { error: error.message };
        }

        const data = eventRepository.create(payload as CreateEventRequest);
        return { data };
    },

    getAll(): EventEntity[] {
        return eventRepository.getAll();
    },

    getById(id: string): { error?: string; notFound?: boolean; data?: EventEntity } {
        const { error } = eventIdSchema.validate(id);

        if (error) {
            return { error: error.message };
        }

        const event = eventRepository.getById(id);

        if (!event) {
            return { notFound: true };
        }

        return { data: event };
    },
};