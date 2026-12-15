const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true
    },
    name:{
        type:String,
        required:true
    },
    pass:{
        type:String,
        required:true,
        minlength:6,
        select:false
    }
},{
    timestamps:true
})

module.exports = mongoose.model("User", userSchema)