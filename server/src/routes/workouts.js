// Urls for workout plans
import { Router } from "express";
import {
  getWorkouts,
  getWorkout,
  createWorkout,
  updateWorkout,
  deleteWorkout,
  assignWorkout,
} from "../controllers/workoutController.js";

const router = Router();

router.get("/", getWorkouts);
router.get("/:id", getWorkout);
router.post("/assign", assignWorkout);
router.post("/", createWorkout);
router.put("/:id", updateWorkout);
router.delete("/:id", deleteWorkout);

export default router;
