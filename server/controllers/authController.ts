import { Request, Response } from "express"
import jwt from "jsonwebtoken"
import { findUserByEmail, updateUserOtp } from "../db/userModel.js"
import { sendEmail } from "../utils/sendEmail.js"

// 1️⃣ SEND OTP
export async function sendLoginOtp(req: Request, res: Response) {
  const { email } = req.body

  const user = await findUserByEmail(email)
  if (!user) {
    return res.status(404).json({ message: "User not found" })
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString()
  const expiresAt = Date.now() + 5 * 60 * 1000

  await updateUserOtp(email, otp, expiresAt)

  await sendEmail({
    to: email,
    subject: "Your Login OTP",
    text: `Your OTP is ${otp}. Valid for 5 minutes.`
  })

  res.json({ message: "OTP sent to your email" })
}

// 2️⃣ VERIFY OTP
export async function verifyLoginOtp(req: Request, res: Response) {
  const { email, otp } = req.body

  const user = await findUserByEmail(email)
  if (!user || !user.login_otp) {
    return res.status(400).json({ message: "Invalid or expired OTP" })
  }

  if (Date.now() > user.otp_expires_at) {
    return res.status(400).json({ message: "OTP expired" })
  }

  if (user.login_otp !== otp) {
    return res.status(400).json({ message: "Invalid OTP" })
  }

  // Clear OTP
  await updateUserOtp(email, null, null)

  const token = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: "7d" }
  )

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role
    }
  })
}
