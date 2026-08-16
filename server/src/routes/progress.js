// Urls for progress records
import { Router } from "express";
import { getProgress, addProgress, deleteProgress } from "../controllers/progressController.js";

const router = Router();

router.get("/", getProgress);
router.post("/", addProgress);
router.delete("/:id", deleteProgress);

export default router;
