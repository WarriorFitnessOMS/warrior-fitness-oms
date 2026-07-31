// Urls for attendance
import { Router } from "express";
import { checkIn, getByDate, getMonthly, deleteRecord } from "../controllers/attendanceController.js";

const router = Router();

router.get("/", getByDate);
router.get("/monthly", getMonthly);
router.post("/", checkIn);
router.delete("/:id", deleteRecord);

export default router;
