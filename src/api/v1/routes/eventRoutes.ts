import { Router } from "express";
import { createEvent, deleteEvent, getAllEvents, getEventById, updateEvent } from "../controllers/eventController";

const router = Router();

router.post("/events", createEvent);
router.get("/events", getAllEvents);
router.get("/events/:id", getEventById);
router.get("/events/id/:id", getEventById);
router.put("/events/:id", updateEvent);
router.put("/events/id/:id", updateEvent);
router.delete("/events/:id", deleteEvent);
router.delete("/events/id/:id", deleteEvent);

export default router;