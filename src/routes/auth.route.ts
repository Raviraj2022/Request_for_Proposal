import { Router } from "express";
import { signup, signin } from "../controllers/auth.controllers.js";

const router = Router();

router.post("/signUp", signup);
router.post("/signIn", signin);


export default router;