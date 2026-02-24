import { Request, Response } from "express";
import { eventService } from "../services/eventService";

export const createEvent = (req: Request, res: Response): Response => {
    const result = eventService.create(req.body);

    if (result.error) {
        return res.status(400).json({ message: result.error });
    }

    return res.status(201).json({
        message: "Event created",
        data: result.data,
    });
};

export const getAllEvents = (req: Request, res: Response): Response => {
    const events = eventService.getAll();

    return res.status(200).json({
        message: "Events retrieved",
        data: events,
    });
};