// Joins all route files together
import { Router } from "express";
import auth from "../middleware/auth.js";
import authRoutes from "./auth.js";
import dashboardRoutes from "./dashboard.js";
import memberRoutes from "./members.js";
import planRoutes from "./plans.js";
import paymentRoutes from "./payments.js";
import attendanceRoutes from "./attendance.js";
import workoutRoutes from "./workouts.js";
import mealRoutes from "./meals.js";
import progressRoutes from "./progress.js";
import leaderboardRoutes from "./leaderboard.js";

const router = Router();

// Login does not need a token
router.use("/auth", authRoutes);

// Everything below needs a token
router.use(auth);
router.use("/dashboard", dashboardRoutes);
router.use("/members", memberRoutes);
router.use("/plans", planRoutes);
router.use("/payments", paymentRoutes);
router.use("/attendance", attendanceRoutes);
router.use("/workouts", workoutRoutes);
router.use("/meals", mealRoutes);
router.use("/progress", progressRoutes);
router.use("/leaderboard", leaderboardRoutes);

export default router;
