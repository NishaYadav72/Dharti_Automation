import express from "express";
import { createService, getServiceById } from "../controllers/serviceDetail.controller.js";

const router = express.Router();

router.post("/service-details", createService);
router.get("/service-details/:id", getServiceById);

export default router;
