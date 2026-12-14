let mongoose= require("mongoose")


function connectDB()
{
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("DB is Connect ......")
    })
    .catch(err=>{
        console.log("error in db ",err)
        process.exit(1)
    })
}
module.exports=connectDB
