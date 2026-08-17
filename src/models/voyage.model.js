import mongoose, { Schema } from "mongoose";
import { required } from "zod/mini";

const VoyageSchema=new Schema({
    id:{
        type:String,
        unique  :true
    },
    voyage_number:{
        type:String,
        unique:true
    },
    vessel_id:{
        type:mongoose.Schema.Types.ObjectId(),
        ref:Vessels
    },
    destination:{
        type:String
    },
    status:{
        type:String,
        enum:["PLANNED","SAILING","COMPLETED"],
        default:"PLANNED"

    },
    effective_route:{
        type:[String],
        default:[]
    }
})

export const Voyage=mongoose.model("Voyage",VoyageSchema);