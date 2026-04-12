const authController = require('../controllers/auth.controller')
const express = require('express');

const router = express.Router();

router.post("/register", authController.registerUser);

router.post("/login" , authController.loginUser);

router.post('/logout' , authController.logOutUser);

module.exports = router