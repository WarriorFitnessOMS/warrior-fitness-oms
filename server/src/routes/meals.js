// Urls for meal plans
import { Router } from "express";
import {
  getMeals,
  getMeal,
  createMeal,
  updateMeal,
  deleteMeal,
  assignMeal,
} from "../controllers/mealController.js";

const router = Router();

router.get("/", getMeals);
router.get("/:id", getMeal);
router.post("/assign", assignMeal);
router.post("/", createMeal);
router.put("/:id", updateMeal);
router.delete("/:id", deleteMeal);

export default router;
