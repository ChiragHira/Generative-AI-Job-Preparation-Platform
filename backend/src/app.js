const express = require('express')
const cookieParser = require("cookie-parser")
const authRouter = require("./routers/auth.routes")
const cors = require('cors')
const interviewRoute = require('./routers/interview.routes')

const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))


app.use("/api/auth",authRouter)
app.use("/api/interview",interviewRoute)



module.exports = app