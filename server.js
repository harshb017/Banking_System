require("dotenv").config()
let app = require("./scr/app")
let connectDB = require("./scr/config/db")

connectDB()

app.listen("3000",()=>{
    console.log("server is running...... ")
})