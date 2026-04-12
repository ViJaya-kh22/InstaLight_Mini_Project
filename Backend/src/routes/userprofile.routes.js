const express = require('express');
const userProfileController = require('../controllers/userprofile.controller')
const router = express.Router();

router.get("/" , userProfileController.getProfile);

router.patch("/update" , userProfileController.updateProfile)

router.get("/posts" , userProfileController.getUserPosts)

module.exports = router