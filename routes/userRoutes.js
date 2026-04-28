import express from "express";
import {
  registerUser,
  addTrustedContact,
  updateLocation,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/trusted-contact", addTrustedContact);
router.post("/location", updateLocation);

export default router;
