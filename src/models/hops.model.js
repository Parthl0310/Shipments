import mongoose, { Schema } from "mongoose";
import { Voyage } from "./voyage.model.js";
import { required } from "zod/mini";

const hopsSchema=new Schema({
    id:{
        type:String,
        unique :true
    },
    voyage_id:{
        type:mongoose.Schema.Types.ObjectId(),
        ref:Voyage
    },
    from:{
        type:String
    },
    to:{
        type:String
    },
    reached_on:{
        type:Date
    }
})

export const Hops=mongoose.model("Hops",hopsSchema);