// Joins all route files together
import { Router } from "express";
import auth from "../middleware/auth.js";
import authRoutes from "./auth.js";

const router = Router();

// Login does not need a token
router.use("/auth", authRoutes);

// Everything below needs a token
router.use(auth);

export default router;
