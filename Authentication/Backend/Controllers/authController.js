const User = require("../Models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const crypto = require("crypto")
const sendEmail = require("../Utils/sendEmail")
// REGISTER
const register = async (req, res) => {
try {
const {
name,
email,
password,
confirmPassword,
phone
} = req.body
// NAME VALIDATION
if (!name || name.length < 3) {
return res.status(400).json({
msg: "Name must be at least 3 characters"
})
}
// EMAIL VALIDATION
const emailRegex = /^\S+@\S+\.\S+$/
if (!emailRegex.test(email)) {
5
return res.status(400).json({
msg: "Invalid email format"
})
}
// CHECK EXISTING EMAIL
const existingUser = await User.findOne({ email })
if (existingUser) {
return res.status(409).json({
msg: "Email already exists"
})
}
// PASSWORD VALIDATION
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/
if (!passwordRegex.test(password)) {
return res.status(400).json({
msg: "Password must contain uppercase, lowercase and number"
})
}
// CONFIRM PASSWORD
if (password !== confirmPassword) {
return res.status(400).json({
msg: "Passwords do not match"
})
}
// PHONE VALIDATION
const phoneRegex = /^\d{10,13}$/
if (!phoneRegex.test(phone)) {
return res.status(400).json({
msg: "Phone number must be 10-13 digits"
})
}
// HASH PASSWORD
const hashPassword = await bcrypt.hash(password, 10)
// SAVE USER
const user = await User.create({
name,
email,
password: hashPassword,
phone

})
res.status(201).json({
msg: "User Registered Successfully",
user
})
} catch (error) {
res.status(500).json({
msg: error.message
})
}
}
// LOGIN
const login = async (req, res) => {
try {
const { email, password } = req.body
const user = await User.findOne({ email })
if (!user) {
return res.status(404).json({
msg: "User not found"
})
}
const comparePassword = await bcrypt.compare(password, user.password)
if (!comparePassword) {
return res.status(400).json({
msg: "Invalid Password"
})
}
const token = jwt.sign(
{ id: user._id },
process.env.JWT_SECRET,
{ expiresIn: "7d" }
)
res.status(200).json({
msg: "Login Successful",
token,
user
})
7
} catch (error) {
res.status(500).json({
msg: error.message
})
}
}
// FORGOT PASSWORD
const forgotPassword = async (req, res) => {
try {
const { email } = req.body
const user = await User.findOne({ email })
if (!user) {
return res.status(404).json({
msg: "User not found"
})
}
const resetToken = crypto.randomBytes(32).toString("hex")
user.resetToken = resetToken
user.resetTokenExpire = Date.now() + 10 * 60 * 1000
await user.save()
const resetLink = `http://localhost:3000/reset/${resetToken}`
await sendEmail(
email,
"Password Reset",
`Click here to reset password: ${resetLink}`
)
res.json({
msg: "Reset link sent to email"
})
} catch (error) {
res.status(500).json({
msg: error.message
})
}
}
8
// RESET PASSWORD
const resetPassword = async (req, res) => {
try {
const { token } = req.params
const { password } = req.body
const user = await User.findOne({
resetToken: token,
resetTokenExpire: { $gt: Date.now() }
})
if (!user) {
return res.status(400).json({
msg: "Invalid or Expired Token"
})
}
const hashPassword = await bcrypt.hash(password, 10)
user.password = hashPassword
user.resetToken = undefined
user.resetTokenExpire = undefined
await user.save()
res.json({
msg: "Password Reset Successful"
})
} catch (error) {
res.status(500).json({
msg: error.message
})
}
}
module.exports = {
register,
login,
forgotPassword,
resetPassword
}
