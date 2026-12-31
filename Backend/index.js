// import express from 'express'
// import cors from 'cors'
// import dotenv from 'dotenv'
// dotenv.config()
// import cookieParser from 'cookie-parser'
// import morgan from 'morgan'
// import helmet from 'helmet'
// import connectDB from './config/connectDB.js'
// // import userRoute from './route/user.route.js'
// // import categoryRouter from './route/category.route.js'
// // import uploadRouter from './route/upload.router.js'
// // import subCategoryRouter from './route/subCategory.route.js'
// // import productRouter from './route/product.route.js'
// // import cartRouter from './route/cart.route.js'
// // import addressRouter from './route/address.route.js'
// // import orderRouter from './route/order.route.js'

// const app = express()
// app.use(cors({
//     credentials : true,
//     origin : process.env.FRONTEND_URL
// }))
// app.use(express.json())
// app.use(cookieParser())
// app.use(morgan())
// app.use(helmet({
//     crossOriginResourcePolicy : false
// }))

// const PORT = 8080 || process.env.PORT 

// app.get("/",(request,response)=>{
//     ///server to client
//     response.json({
//         message : "Server is running " + PORT
//     })
// })

// // app.use('/api/user',userRouter)
// // app.use("/api/category",categoryRouter)
// // app.use("/api/file",uploadRouter)
// // app.use("/api/subcategory",subCategoryRouter)
// // app.use("/api/product",productRouter)
// // app.use("/api/cart",cartRouter)
// // app.use("/api/address",addressRouter)
// // app.use('/api/order',orderRouter)

// // connectDB().then(()=>{
// //     app.listen(PORT,()=>{
// //         console.log("Server is running",PORT)
// //     })
// // })



//     connectDB()

//     app.listen(PORT,()=>{
//         console.log("Server is running",PORT)
//     })










// import express from 'express'
// import cors from 'cors'
// import dotenv from 'dotenv'
// import cookieParser from 'cookie-parser'
// import morgan from 'morgan'
// import helmet from 'helmet'
// import connectDB from './config/connectDB.js'
// import userRouter from './route/user.route.js'

// dotenv.config()

// const app = express()
// app.use(cors({
// credentials: true,
// origin: process.env.FRONTEND_URL
// }))

// app.use(express.json())
// app.use(cookieParser())
// app.use(morgan("dev"))
// app.use(helmet({
    
// crossOriginResourcePolicy: false
// }))

// const PORT = process.env.PORT || 8080

// app.get("/", (request, response) => {
// response.json({
// success: true,
// message: `Server is running on port ${PORT}`
// })
// })

// app.use('/api/user', userRouter)
// // app.use('/api/category', categoryRouter)
// // app.use('/api/file', uploadRouter)
// // app.use('/api/subcategory', subCategoryRouter)
// // app.use('/api/product', productRouter)
// // app.use('/api/cart', cartRouter)
// // app.use('/api/address', addressRouter)
// // app.use('/api/order', orderRouter)

// connectDB().then(() => {
// app.listen(PORT, () => {
// console.log(`🚀 Server is running on port ${PORT}`)
// })
// }).catch((err) => {
// console.error("Database connection failed:", err)
// })






import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()
import cookieParser from 'cookie-parser'
import morgan from 'morgan'
import helmet from 'helmet'
import connectDB from './config/connectDB.js'
import userRouter from './route/user.route.js'
import categoryRouter from './route/category.route.js'
import uploadRouter from './route/upload.router.js'
import subCategoryRouter from './route/subCategory.route.js'
import productRouter from './route/product.route.js'
import cartRouter from './route/cart.route.js'
import addressRouter from './route/address.route.js'
import orderRouter from './route/order.route.js'

const app = express()
const frontendOrigin = process.env.FRONTEND_URL?.trim().replace(/\/+$/, '')

app.use(cors({
    credentials : true,
    origin : frontendOrigin
}))
app.use(express.json())
app.use(cookieParser())
app.use(morgan())
app.use(helmet({
    crossOriginResourcePolicy : false
}))

let databaseConnection

app.use(async (request, response, next) => {
    try {
        databaseConnection ??= connectDB()
        await databaseConnection
        next()
    } catch (error) {
        databaseConnection = undefined
        next(error)
    }
})

const PORT = process.env.PORT || 8080

app.get("/",(request,response)=>{
    ///server to client
    response.json({
        message : "Server is running " + PORT
    })
})

app.use('/api/user',userRouter)
app.use("/api/category",categoryRouter)
app.use("/api/file",uploadRouter)
app.use("/api/subcategory",subCategoryRouter)
app.use("/api/product",productRouter)
app.use("/api/cart",cartRouter)
app.use("/api/address",addressRouter)
app.use('/api/order',orderRouter)

if (process.env.VERCEL !== "1") {
    app.listen(PORT, () => {
        console.log("Server is running", PORT)
    })
}

export default app


