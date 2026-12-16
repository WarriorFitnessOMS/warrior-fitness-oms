// Urls for payments
import { Router } from "express";
import {
  getPayments,
  getPayment,
  createPayment,
  getDueList,
  getIncomeReport,
} from "../controllers/paymentController.js";

const router = Router();

// Put fixed urls before "/:id"
router.get("/due", getDueList);
router.get("/report", getIncomeReport);
router.get("/", getPayments);
router.get("/:id", getPayment);
router.post("/", createPayment);

export default router;
