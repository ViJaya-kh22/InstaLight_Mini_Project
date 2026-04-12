const express = require('express')
const multer = require('multer')
const postController = require('../controllers/post.controller');
const router = express.Router();

const upload = multer({storage : multer.memoryStorage()})

router.post("/create-post" ,  upload.single("image"),  postController.createPost);

router.get("/feed" , postController.displayPosts);

router.delete("/delete/:id" , postController.deletePost)

router.patch("/like/:id" ,postController.likePost)



module.exports = router;