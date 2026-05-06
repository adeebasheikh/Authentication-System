import React, { useState } from "react"
import axios from "axios"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
export default function Login() {
const [email, setEmail] = useState("")
const [password, setPassword] = useState("")
const handleLogin = async (e) => {
e.preventDefault()
try {
const res = await axios.post(
"http://localhost:3001/api/auth/login",
{
email,
password
}
)
localStorage.setItem("token", res.data.token)
toast.success(res.data.msg)
} catch (error) {
toast.error(error.response.data.msg)
}

}
return (
<div className="container">
<h1>Login</h1>
<form onSubmit={handleLogin}>
<input
type="email"
placeholder="Email"
onChange={(e) => setEmail(e.target.value)}
/>
<br /><br />
<input
type="password"
placeholder="Password"
onChange={(e) => setPassword(e.target.value)}
/>
<br /><br />
<button>Login</button>
</form>
<ToastContainer />
</div>
)
}