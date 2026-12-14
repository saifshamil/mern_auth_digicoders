const dotenv = require('dotenv').config()
const express = require('express')
const app = express()
const cors = require('cors')
const path = require('path')
const connectDB = require('./config/db')

app.use(express.json())
app.use(cors())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))


const userRouter = require('./routes/userRoutes')
const productRouter = require('./routes/productRoute')

app.use('/api/user',userRouter)
app.use('/api/product', productRouter)

const port = process.env.PORT || 3000

const startServer = async () => {
    await connectDB()
    app.listen(port,()=>{
        console.log(`Server is running on ${port}`)
    })
}

startServer().catch((error)=>{
    console.error("Unable to start server:",error)
    process.exitCode = 1
})