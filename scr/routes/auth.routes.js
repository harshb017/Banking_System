const express= require("express")
const router = express.Router()
const { addUser, loginUser } = require("../controller/auth.controller")

router.post("/add-user", addUser)
router.post("/login", loginUser)

module.exports=router 