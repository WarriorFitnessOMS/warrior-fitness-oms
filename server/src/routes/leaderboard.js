// Urls for the leaderboard, gym records and event winners
import { Router } from "express";
import {
  getLeaderboard, getRecords, addRecord, updateRecord, deleteRecord,
  getEvents, addEvent, deleteEvent,
} from "../controllers/leaderboardController.js";

const router = Router();

router.get("/", getLeaderboard);
router.get("/records", getRecords);
router.post("/records", addRecord);
router.put("/records/:id", updateRecord);
router.delete("/records/:id", deleteRecord);
router.get("/events", getEvents);
router.post("/events", addEvent);
router.delete("/events/:id", deleteEvent);

export default router;
