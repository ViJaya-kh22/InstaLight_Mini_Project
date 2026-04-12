const mongoose = require('mongoose')

const postSchema = mongoose.Schema({
    image : String,
    caption : String,
    imageKitFileId : String,
    likes : {
        type : Number ,
        default : 0
    },
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "user",
        required : true
    },
   
} ,{timestamps : true})

const postModel = mongoose.model("posts",postSchema)

module.exports = postModel