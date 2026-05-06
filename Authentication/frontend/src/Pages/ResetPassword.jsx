import React, { useState } from "react"
import axios from "axios"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { useParams } from "react-router-dom"
export default function ResetPassword() {
const { token } = useParams()
const [password, setPassword] = useState("")
const handleReset = async (e) => {
e.preventDefault()
try {
const res = await axios.post(
`http://localhost:3001/api/auth/reset-password/${token}`,
{ password }
)
toast.success(res.data.msg)
} catch (error) {
toast.error(error.response.data.msg)
}
}
return (
<div className="container my-3">
<h1>Reset Password</h1>
<form onSubmit={handleReset}>
<input
type="password"
placeholder="New Password"
onChange={(e) => setPassword(e.target.value)}
/>
<br /><br />
<button>Reset Password</button>
</form>
<ToastContainer />
</div>
)
}
