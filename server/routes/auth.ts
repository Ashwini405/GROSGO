import express from "express"
import {
  sendLoginOtp,
  verifyLoginOtp
} from "../controllers/authController.js"

const router = express.Router()

router.post("/send-login-otp", sendLoginOtp)
router.post("/verify-login-otp", verifyLoginOtp)

export default router
