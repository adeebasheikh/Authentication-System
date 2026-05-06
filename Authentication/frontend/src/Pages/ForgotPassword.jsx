import React, { useState } from "react"
import axios from "axios"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
export default function ForgotPassword() {

const [email, setEmail] = useState("")
const handleForgot = async (e) => {
e.preventDefault()
try {
const res = await axios.post(
"http://localhost:3001/api/auth/forgot-password",
{ email }
)
toast.success(res.data.msg)
} catch (error) {
toast.error(error.response.data.msg)
}
}
return (
<div className="container">
<h1>Forgot Password</h1>
<form onSubmit={handleForgot}>
<input
type="email"
placeholder="Enter Email"
onChange={(e) => setEmail(e.target.value)}
/>
<br /><br />
<button>Send Reset Link</button>
</form>
<ToastContainer />
</div>
)
}