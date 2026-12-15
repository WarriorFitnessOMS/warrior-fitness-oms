// Joins all route files together
import { Router } from "express";
import auth from "../middleware/auth.js";
import authRoutes from "./auth.js";
import memberRoutes from "./members.js";
import planRoutes from "./plans.js";

const router = Router();

// Login does not need a token
router.use("/auth", authRoutes);

// Everything below needs a token
router.use(auth);
router.use("/members", memberRoutes);
router.use("/plans", planRoutes);

export default router;
