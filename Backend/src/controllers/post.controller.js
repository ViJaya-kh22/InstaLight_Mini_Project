
const postModel = require('../models/post.model')
const {uploadFile ,deleteFile} = require('../services/storage.service')

async function createPost (req,res){
  try {
    
    const result = await uploadFile(req.file.buffer)

    const posts = await postModel.create({
        image : result.url,
        caption : req.body.caption,
        imageKitFileId : result.fileId,
        user : req.user.id
    })

    return res.status(201).json({
        message : "Post created successfully",
        posts
    })
  } 
  catch (error) {
       console.error("Error in createPost:", error.message)
        return res.status(500).json({ message: error.message })
  }
}

async function displayPosts(req,res) {
  try {
    const posts = await postModel.find()
    .populate("user","username")
    .sort({createdAt : -1})

    res.status(200).json({
        message : "Post fetched successfully",
        posts
    })
  } catch (error) {
     console.error("Error in displayPosts:", error.message)
    return res.status(500).json({ message: error.message })
  }

}

async function deletePost(req, res) {
    try {
        const { id }  = req.params
        const post = await postModel.findById(id)
      
        if (!post) {
            return res.status(404).json({ message: "Post not found" })
        }

    if (post.user.toString() !== req.user.id) {
    return res.status(403).json({
         message: "Not authorized to delete this post"
     })
}

        await deleteFile(post.imageKitFileId)

        await postModel.findByIdAndDelete(id)

        return res.status(200).json({ message: "Post deleted successfully" })

    } catch (err) {
        console.error("Error in deleting post:", err.message)  
        return res.status(500).json({ message: err.message })
    }
}

async function likePost(req,res) {
    const id = req.params.id

    const post = await postModel.findByIdAndUpdate(
        id,
        {$inc : {likes : 1}},
        {new : true}
    )

    return res.status(200).json({
        message : "post liked successfully",
        likes : post.likes
    })
}



module.exports = {createPost , displayPosts ,deletePost , likePost }