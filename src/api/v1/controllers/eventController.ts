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

export const getEventById = (req: Request, res: Response): Response => {
    const rawId = req.params.id;
    const id = Array.isArray(rawId) ? rawId[0] : rawId;
    const result = eventService.getById(id ?? "");

    if (result.error) {
        return res.status(400).json({ message: result.error });
    }

    if (result.notFound) {
        return res.status(404).json({ message: "Event not found" });
    }

    return res.status(200).json(result.data);
};

export const updateEvent = (req: Request, res: Response): Response => {
    const rawId = req.params.id;
    const id = Array.isArray(rawId) ? rawId[0] : rawId;
    const result = eventService.update(id ?? "", req.body);

    if (result.error) {
        return res.status(400).json({ message: result.error });
    }

    if (result.notFound) {
        return res.status(404).json({ message: "Event not found" });
    }

    return res.status(200).json(result.data);
};

export const deleteEvent = (req: Request, res: Response): Response => {
    const rawId = req.params.id;
    const id = Array.isArray(rawId) ? rawId[0] : rawId;
    const result = eventService.delete(id ?? "");

    if (result.error) {
        return res.status(400).json({ message: result.error });
    }

    if (result.notFound) {
        return res.status(404).json({ message: "Event not found" });
    }

    return res.status(200).json(result.data);
};