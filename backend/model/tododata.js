import mongoose from "mongoose";
const todoSchema=new mongoose.Schema({
    title:String,
    description:String,
    completed:{
        type: Boolean,
        default: false
    },
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
})
const Todo=mongoose.model("Todo",todoSchema)
export default Todo;