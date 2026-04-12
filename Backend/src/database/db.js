const mongoose = require('mongoose')

const connectDB  =  async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI ,{
    serverSelectionTimeoutMS : 10000,
    socketTimeoutMS : 45000,
  })
   console.log("connected to DB")
  } catch (error) {
    console.log("DB connection failed:", error.message)
    setTimeout(connectDB, 5000) 
  }
}

module.exports = connectDB