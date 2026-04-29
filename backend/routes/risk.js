import { Router } from "express";
import { calculateRisk } from "../controllers/riskController.js";

const router = Router();
router.post("/calculate", calculateRisk);

export default router;
