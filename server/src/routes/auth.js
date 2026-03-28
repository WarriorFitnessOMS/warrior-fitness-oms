// Urls for login and password
import { Router } from "express";
import auth from "../middleware/auth.js";
import { login, changePassword } from "../controllers/authController.js";

const router = Router();

router.post("/login", login);
router.put("/password", auth, changePassword);

export default router;
