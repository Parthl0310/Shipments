import mongoose, { Schema } from "mongoose";
import { Voyage } from "./voyage.model.js";
import { required } from "zod/mini";

const ContainerSchema=new Schema({
    id:{
        type:String,
        unique  :true
    },
    container_number:{
        type:String,
        unique:true
    },
    voyage_number:{
        type:mongoose.Schema.Types.ObjectId(),
        ref:Voyage
    },
    destination:{
        type:String
    },
    due_date:{
        type:date
    },
    late_charge:{
        type:Number
    },
    arrived_on:{
        type:date
    },
    total_charge:{
        type:Number
    },
})

export const Container=mongoose.model("Containers",ContainerSchema);