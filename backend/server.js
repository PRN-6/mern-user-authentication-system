const express = require("express")
const connectDB = require("./config/db")
const dotenv = require("dotenv")


dotenv.config()
connectDB()

const app = express()

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log('server started on port ' + PORT)
})