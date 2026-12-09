const mongoose = require('mongoose')
const dotenv = require('dotenv').config()

const connectDB = async()=>{
    const mongoURL = process.env.MONGO_URL
    if (!mongoURL) {
      throw new Error("MONGO_URL is not configured")
    }

    await mongoose.connect(mongoURL)
    console.log("MongoDB Connected...")
}

module.exports = connectDB