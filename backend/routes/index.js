import express from "express";
const router = express.Router();
import {getKey, paymentController, paymentVerification} from "../controller/paymentController.js";
router.post("/payment/process",paymentController)
router.get("/payment/getkey",getKey)
router.post("/paymentVerification",paymentVerification)
export default router;