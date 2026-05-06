import React, { useState } from "react"
import axios from "axios"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
export default function Register() {
const [formData, setFormData] = useState({
name: "",
email: "",
password: "",
confirmPassword: "",
phone: ""
})
const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value
})
}
const handleSubmit = async (e) => {
e.preventDefault()
try {
const res = await axios.post(
"http://localhost:3001/api/auth/register",
formData
)
toast.success(res.data.msg)
} catch (error) {
toast.error(error.response.data.msg)
}
}
return (
<div className="container my-3">

<h1>Register</h1>
<form onSubmit={handleSubmit}>
<input
type="text"
name="name"
placeholder="Name"
onChange={handleChange}
/>
<br /><br />
<input
type="email"
name="email"
placeholder="Email"
onChange={handleChange}
/>
<br /><br />
<input
type="password"
name="password"
placeholder="Password"
onChange={handleChange}
/>
<br /><br />
<input
type="password"
name="confirmPassword"
placeholder="Confirm Password"
onChange={handleChange}
/>
<br /><br />
<input
type="text"
name="phone"
placeholder="Phone Number"
onChange={handleChange}
/>
<br /><br />

<button>Register</button>
</form>
<ToastContainer />
</div>
)
}
