// Urls for membership plans
import { Router } from "express";
import { getPlans, createPlan, updatePlan, deletePlan } from "../controllers/planController.js";

const router = Router();

router.get("/", getPlans);
router.post("/", createPlan);
router.put("/:id", updatePlan);
router.delete("/:id", deletePlan);

export default router;
