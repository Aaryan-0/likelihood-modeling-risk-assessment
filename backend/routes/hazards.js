import { Router } from "express";
import { listHazards } from "../controllers/hazardController.js";

const router = Router();
router.get("/", listHazards);

export default router;
