const express = require('express');
const cors = require('cors')
const cookieparser = require('cookie-parser')

const postRoutes = require('./routes/post.routes')
const authRoutes = require('./routes/auth.routes')
const authMiddleware = require('./middlewares/auth.middleware')
const userprofileRoutes = require('./routes/userprofile.routes')

const app = express();
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));
app.use(express.json());
app.use(cookieparser());



app.use("/api/auth", authRoutes);
app.use("/api" , authMiddleware.authUser , postRoutes );
app.use("/api/profile" , authMiddleware.authUser , userprofileRoutes);

module.exports = app