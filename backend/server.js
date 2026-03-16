import express from "express"
import cors from "cors";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import todoRoutes from "./routes/todo.js";
import authRoutes from "./routes/auth.js"
dotenv.config();
connectDb();
const app=express();
app.use(cors());
app.use(express.json());
app.get("/",(req,res)=>{
    res.send("Hello World");
});
app.use("/api/todos",todoRoutes);
app.use("/api/auth",authRoutes)
const port=process.env.PORT||4000
app.listen(port,()=>{
    console.log("Server is running on port " + port);
});