// import mongoose from "mongoose";
// import dotenv from 'dotenv'
// dotenv.config()

// if(!process.env.MONGODB_URI){
//     throw new Error(
//         "Please provide MONGODB_URI in the .env file"
//     )
// }

// async function connectDB(){
//     try {
//         console.log("MONGODB_URI:", process.env.MONGODB_URI)
//         await mongoose.connect(process.env.MONGODB_URI)
//         console.log("connect DB")
//     } catch (error) {
//         console.log("Mongodb connect error",error)
//         process.exit(1)
//     }
// }

// export default connectDB


import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();

if (!process.env.MONGODB_URI) {
  throw new Error("Please provide MONGODB_URI in the .env file");
}

async function connectDB() {
  try {
    console.log("MONGODB_URI:", process.env.MONGODB_URI);

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.log("❌ MongoDB connect error:", error);
    process.exit(1);
  }
}

export default connectDB;