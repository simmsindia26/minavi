import express from "express";
import * as controller from "../controllers/billing.controller.js";
import {
  verifyStaff,
  authorize,
} from "../middleware/auth.middleware.js";

const router = express.Router();

router.post(
  "/",
  verifyStaff,
  authorize("ADMIN", "RECEPTIONIST"),
  controller.createBill
);

router.get("/", verifyStaff, controller.getBills);

router.get("/:id", verifyStaff, controller.getBill);

router.put(
  "/:id",
  verifyStaff,
  authorize("ADMIN", "RECEPTIONIST"),
  controller.updateBill
);

router.delete(
  "/:id",
  verifyStaff,
  authorize("ADMIN"),
  controller.deleteBill
);

export default router;