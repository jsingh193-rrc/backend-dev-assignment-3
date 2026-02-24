import { Router } from "express";
import { createEvent, getAllEvents } from "../controllers/eventController";

const router = Router();

router.post("/events", createEvent);
router.get("/events", getAllEvents);

export default router;