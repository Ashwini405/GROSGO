import db from "../lib/db.js"




// Find user
export async function findUserByEmail(email: string) {
  const [rows]: any = await db.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  )
  return rows[0]
}

// Save OTP
export async function updateUserOtp(
  email: string,
  otp: string | null,
  expiresAt: number | null
) {
  await db.query(
    "UPDATE users SET login_otp = ?, otp_expires_at = ? WHERE email = ?",
    [otp, expiresAt, email]
  )
}
