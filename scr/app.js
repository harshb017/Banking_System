let express = require('express')

let authroutes= require("./routes/auth.routes")
 let app = express()

 app.use(express.json())
 app.use("/api/auth",authroutes)

 module.exports= app