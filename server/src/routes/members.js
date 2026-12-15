// Urls for members
import { Router } from "express";
import {
  getMembers,
  getMember,
  createMember,
  updateMember,
  toggleActive,
  toggleFreeze,
  deleteMember,
} from "../controllers/memberController.js";

const router = Router();

router.get("/", getMembers);
router.get("/:id", getMember);
router.post("/", createMember);
router.put("/:id", updateMember);
router.patch("/:id/active", toggleActive);
router.patch("/:id/freeze", toggleFreeze);
router.delete("/:id", deleteMember);

export default router;
