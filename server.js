require("dotenv").config()
let app = require("./scr/app")
let connectDB = require("./config/db")

connectDB()

app.listen("3000",()=>{
    console.log("server is running...... ")
})