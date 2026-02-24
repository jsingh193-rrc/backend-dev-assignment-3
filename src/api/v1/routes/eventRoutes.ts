import { Router } from "express";
import { createEvent, getAllEvents, getEventById } from "../controllers/eventController";

const router = Router();

router.post("/events", createEvent);
router.get("/events", getAllEvents);
router.get("/events/:id", getEventById);
router.get("/events/id/:id", getEventById);

export default router;