import { Request, Response } from "express";
import { eventService } from "../services/eventService";

export const createEvent = async (req: Request, res: Response): Promise<Response> => {
    const result = await eventService.create(req.body);

    if (result.error) {
        return res.status(400).json({ message: result.error });
    }

    return res.status(201).json({
        message: "Event created",
        data: result.data,
    });
};

export const getAllEvents = async (req: Request, res: Response): Promise<Response> => {
    const result = await eventService.getAll();

    if (result.error) {
        return res.status(500).json({ message: result.error });
    }

    return res.status(200).json({
        message: "Events retrieved",
        data: result.data,
    });
};

export const getEventById = async (req: Request, res: Response): Promise<Response> => {
    const rawId = req.params.id;
    const id = Array.isArray(rawId) ? rawId[0] : rawId;
    const result = await eventService.getById(id ?? "");

    if (result.error) {
        return res.status(400).json({ message: result.error });
    }

    if (result.notFound) {
        return res.status(404).json({ message: "Event not found" });
    }

    return res.status(200).json(result.data);
};

export const updateEvent = async (req: Request, res: Response): Promise<Response> => {
    const rawId = req.params.id;
    const id = Array.isArray(rawId) ? rawId[0] : rawId;
    const result = await eventService.update(id ?? "", req.body);

    if (result.error) {
        return res.status(400).json({ message: result.error });
    }

    if (result.notFound) {
        return res.status(404).json({ message: "Event not found" });
    }

    return res.status(200).json(result.data);
};

export const deleteEvent = async (req: Request, res: Response): Promise<Response> => {
    const rawId = req.params.id;
    const id = Array.isArray(rawId) ? rawId[0] : rawId;
    const result = await eventService.delete(id ?? "");

    if (result.error) {
        return res.status(400).json({ message: result.error });
    }

    if (result.notFound) {
        return res.status(404).json({ message: "Event not found" });
    }

    return res.status(200).json(result.data);
};