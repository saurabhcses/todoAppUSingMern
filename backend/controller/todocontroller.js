import mongoose from "mongoose";
import Todo from "../model/tododata.js";
export const dashboard=async(req,res)=>{
    try{
        const todo=await Todo.find({ userId: req.user.userId });
       res.json(todo);
    }catch(error){
        res.status(500).json({message:error.message});
    }
}
export const addData= async(req,res)=>{
    try{
       const newTodo = new Todo({
           ...req.body,
           userId: req.user.userId
       });
       const saved = await newTodo.save();
       res.json(saved);
    }catch(error){
        res.status(500).json({message:error.message});
    }

}
export const updateData=async(req,res)=>{
    try{
        const {id}=req.params;
        const todo=await Todo.findOneAndUpdate(
            { _id: id, userId: req.user.userId },
            req.body,
            { new: true }
        );
        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }
        res.json(todo);
    }catch(error){
        res.status(500).json({message:error.message});
    }
}
export const deleteData=async(req,res)=>{
    try{
        const {id}=req.params;
        const todo=await Todo.findOneAndDelete({ _id: id, userId: req.user.userId });
        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }
        res.json({ message: 'Todo deleted successfully' });
    }catch(error){
        res.status(500).json({message:error.message});
    }
}
