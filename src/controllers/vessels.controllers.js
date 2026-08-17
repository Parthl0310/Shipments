import { AsyncHandler } from "../../utils/AsyncHandler.js";
import { Vessels } from "../models/vessels.model.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";


const createVessels=AsyncHandler(async (req,res)=>{

    const {name,vessel_number,capacity}=req.body;

    if(name.trim() === "" || !name ){
        throw new ApiError(400,"Name Is required",["VALIDATION_ERROR"]);
    }
    if(vessel_number.trim() === "" || !vessel_number ){
        throw new ApiError(400,"vessel number Is required");
    }
    if(!capacity ){
        throw new ApiError(400,"capacity Is required");
    }
    if(capacity<=0){
        throw new ApiError(400,"capacity must be a whole number greater than 0");
    }
    
    const findVessel=await Vessels.findOne({vessel_number});
    if(findVessel){
        throw new ApiError(409,`A vessel with number ${vessel_number} already exists`);
    }

    let count=await Vessels.countDocuments({});
    if(!count){
        count=1;
    }
    else{
        count++;
    }
    let x='v';
    let id=x+count;
    
    const vessel=await Vessels.create({
        name,
        vessel_number,
        id,
        capacity
    })

    return res.status(201).json(new ApiResponse(201,vessel,"Vessel Is Registered SuccessFully"));
})


export {createVessels}