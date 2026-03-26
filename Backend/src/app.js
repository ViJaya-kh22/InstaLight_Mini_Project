const express = require('express');
const multer = require('multer')
const postModel = require('./models/post.model')
const uploadFile = require('./services/storage.service')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

const upload = multer({storage : multer.memoryStorage()})


app.post('/create-post', upload.single("image") ,async (req,res)=>{
  
  const result = await uploadFile(req.file.buffer)

  const posts = await postModel.create({
    image : result.url,
    caption : req.body.caption
  })
  
  return res.status(201).json({
    message : "post created successfully",
    posts
  })
})

app.get('/posts', async (req,res)=>{

  const post = await postModel.find()

  res.status(200).json({
    message : "Posts fetched successfully",
    post
  })
})

module.exports = app