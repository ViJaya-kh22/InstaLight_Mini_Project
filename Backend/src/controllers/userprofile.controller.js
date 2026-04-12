const userModel = require('../models/user.model')
const postModel = require('../models/post.model')

async function getProfile(req,res){
    try {
        const userId = req.user.id 

        const user = await userModel.findById(userId).select("-password")

        if(!user){
            return res.status(404).json({
                message : "User not found"
            })
        }

        return res.status(200).json({
            message : "User profile fetched successfully",
            user
        })
    } catch (error) {
        return res.status(500).json({
            message : error.message
        })
    }
}

async function updateProfile(req,res) {

   try {
      const userId = req.user.id

    const {username , bio} = req.body

    if(!username?.trim()){
        return res.status(400).json({
            message : "Username is required"
        })
    }

    const userProfile = await userModel.findByIdAndUpdate(
        userId,
        {username , bio},
        {new: true}
    )

    if(!userProfile){
        return res.status(404).json({
            message : "User not found"
        })
    }

    return res.status(200).json({
        message : "Profile updated successfully.",
        userProfile
    })
    
   } catch (error) {
     console.log("Error in updatedProfile : ", error.message)
     return res.status(500).json({
        message : error.message
     })
    
   }
}

async function getUserPosts(req, res) {
    try {
        const userId = req.user.id

        const posts = await postModel.find({ user: userId })
        .populate("user", "username")
        .sort({ createdAt: -1 })

        return res.status(200).json({
            message: "User posts fetched successfully",
            posts
        })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}


module.exports = {updateProfile , getProfile ,getUserPosts}