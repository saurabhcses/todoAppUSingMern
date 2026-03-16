import express from "express";
import { dashboard, addData, updateData, deleteData } from "../controller/todocontroller.js";
import auth from "../middleWare/auth.js";
const router=express.Router();

 router.get("/",auth,dashboard);
 router.post("/",auth,addData);
 router.put("/:id",auth,updateData);
 router.delete("/:id",auth,deleteData);
export default router;