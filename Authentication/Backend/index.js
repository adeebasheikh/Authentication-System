const express = require("express")
const dotenv = require("dotenv")
const cors = require("cors")
const connectDB = require("./Config/Db")
dotenv.config()
const app = express()
connectDB()
app.use(cors())
app.use(express.json())
app.use("/api/auth", require("./routes/authRoutes"))
app.listen(process.env.PORT, () => {

console.log(`Server Running on ${process.env.PORT}`)
})