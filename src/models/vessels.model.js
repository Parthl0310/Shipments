import mongoose, { Schema } from "mongoose";
import { required } from "zod/mini";

const VesselsSchema=new Schema({
    name:{
        type:String,
    },
    vessel_number:{
        type:String,
        unique:true
    },
    capacity:{
        type:Number,
        
    },
    id:{
        type:String,
        unique:true
    }
})

export const Vessels=mongoose.model("Vessels",VesselsSchema);