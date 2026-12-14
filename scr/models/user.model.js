const  mongoose = require("mongoose")
const { use } = require("../app")


const userSchema =new mongoose.Schema({
    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
         

    },
    name:{
        type:String,
        required:true,


    },
    pass:{
        type:String,
        required:true,
        minlength:6,
        select:false
    }


},{
    timestamps:ture
})

const usermodel=userSchema.model("user",userSchema)


module.exports=usermodel