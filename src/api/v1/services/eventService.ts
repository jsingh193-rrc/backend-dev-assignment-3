import Joi from "joi";
import { CreateEventRequest, EventEntity, UpdateEventRequest } from "../models/eventModel";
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

const eventIdSchema = Joi.string().required().messages({
    "string.empty": "Validation error: \"id\" is required",
    "any.required": "Validation error: \"id\" is required",
});

const updateEventSchema = Joi.object({
    name: Joi.string().min(3).messages({
        "string.min": "Validation error: \"name\" length must be at least 3 characters long",
    }),
    date: Joi.date().greater("now").messages({
        "date.greater": "Validation error: \"date\" must be greater than \"now\"",
    }),
    registrationCount: Joi.number().integer().min(0).messages({
        "number.integer": "Validation error: \"registrationCount\" must be an integer",
    }),
    capacity: Joi.number().integer().min(5).messages({
        "number.min": "Validation error: \"capacity\" must be greater than or equal to 5",
        "number.integer": "Validation error: \"capacity\" must be an integer",
    }),
    status: Joi.string().valid(...Array.from(allowedStatus)).messages({
        "any.only": "Validation error: status must be one from \"active\", \"cancelled\", \"completed\"",
    }),
    category: Joi.string().valid(...Array.from(allowedCategory)).messages({
        "any.only": "Validation error: category must be one from \"conference\", \"workshop\", \"meetup\", \"seminar\", \"general\"",
    }),
});

export const eventService = {
    async create(payload: Partial<CreateEventRequest>): Promise<{ error?: string; data?: EventEntity }> {
        const { error } = createEventSchema.validate(payload);

        if (error) {
            return { error: error.message };
        }

        try {
            const data = await eventRepository.create(payload as CreateEventRequest);
            return { data };
        } catch (e: unknown) {
            const message = e instanceof Error ? e.message : "Unknown error";
            return { error: message };
        }
    },

    async getAll(): Promise<{ error?: string; data?: EventEntity[] }> {
        try {
            const events = await eventRepository.getAll();
            return { data: events };
        } catch (e: unknown) {
            const message = e instanceof Error ? e.message : "Unknown error";
            return { error: message };
        }
    },

    async getById(id: string): Promise<{ error?: string; notFound?: boolean; data?: EventEntity }> {
        const { error } = eventIdSchema.validate(id);

        if (error) {
            return { error: error.message };
        }

        try {
            const event = await eventRepository.getById(id);

            if (!event) {
                return { notFound: true };
            }

            return { data: event };
        } catch (e: unknown) {
            const message = e instanceof Error ? e.message : "Unknown error";
            return { error: message };
        }
    },

    async update(id: string, payload: Partial<UpdateEventRequest>): Promise<{ error?: string; notFound?: boolean; data?: EventEntity }> {
        const { error: idError } = eventIdSchema.validate(id);

        if (idError) {
            return { error: idError.message };
        }

        const { error: payloadError, value } = updateEventSchema.validate(payload);

        if (payloadError) {
            return { error: payloadError.message };
        }

        try {
            const existingEvent = await eventRepository.getById(id);

            if (!existingEvent) {
                return { notFound: true };
            }

            const validatedPayload = value as UpdateEventRequest;
            const nextCapacity = validatedPayload.capacity ?? existingEvent.capacity;
            const nextRegistrationCount =
                validatedPayload.registrationCount ?? existingEvent.registrationCount;

            if (nextRegistrationCount > nextCapacity) {
                return {
                    error:
                        "Validation error: \"registrationCount\" must be less than or equal to \"capacity\"",
                };
            }

            const updatedEvent = await eventRepository.updateById(id, validatedPayload);

            if (!updatedEvent) {
                return { notFound: true };
            }

            return { data: updatedEvent };
        } catch (e: unknown) {
            const message = e instanceof Error ? e.message : "Unknown error";
            return { error: message };
        }
    },

    async delete(id: string): Promise<{ error?: string; notFound?: boolean; data?: EventEntity }> {
        const { error } = eventIdSchema.validate(id);

        if (error) {
            return { error: error.message };
        }

        try {
            const deletedEvent = await eventRepository.deleteById(id);

            if (!deletedEvent) {
                return { notFound: true }; }

            return { data: deletedEvent };
        } catch (e: unknown) {
            const message = e instanceof Error ? e.message : "Unknown error";
            return { error: message };
        }
    },
};