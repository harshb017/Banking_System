const express= require("express")
const router = express.Router()
const { addUser } = require("../controller/auth.controller")

router.post("/add-user", addUser)

module.exports=router 