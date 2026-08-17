import { AsyncHandler } from "../../utils/AsyncHandler.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { Voyage } from "../models/voyage.model.js";
import { Vessels } from "../models/vessels.model.js";
import { Container } from "../models/container.model.js";



const createVyoage=AsyncHandler(async (req,res)=>{
    const {vessel_id,voyage_number,destination}=req.body();

    if(!vessel_id || vessel_id.trim() === "" ){
        throw new ApiError(400,"vessel_id, voyage_number and destination are required",["VALIDATION_ERROR"]);
    }
    if(!voyage_number || voyage_number.trim() === "" ){
        throw new ApiError(400,"vessel_id, voyage_number and destination are required");
    }
    if(!destination || destination.trim() === "" ){
        throw new ApiError(400,"vessel_id, voyage_number and destination are required");
    }

    const findVessel=await Vessels.findOne({id:vessel_id});

    if(!findVessel){
        throw new ApiError(404,`No vessel found with id ${vessel_id}`);
    }

    const findVyoage=await Voyage.findOne({voyage_number});

    if(findVyoage){
        throw new ApiError(409,`A voyage with number ${voyage_number} already exists`);
    }

    let count=await Voyage.countDocuments({});
    if(!count){
        count=1;
    }
    else{
        count++;
    }
    let x='v';
    let id=x+count;
    
    const vyoage=await Voyage.create({
        voyage_number,
        vessel_id,
        id,
        destination
    })

    return res.staus(201).json(new ApiResponse(201,vyoage,"Vyoage Is Registered SuccessFully"));
})


const Containeradd=AsyncHandler(async (req,res)=>{
    const {voyage_id}=req.params;

    const {container_number,destination,due_date,late_charge}=req.body();

    if(!container_number || container_number.trim() === "" ){
        throw new ApiError(400,"container_number, destination, due_date and late_charge are require",["VALIDATION_ERROR"]);
    }
    if(!destination || destination.trim() === "" ){
        throw new ApiError(400,"container_number, destination, due_date and late_charge are require");
    }
    if(!due_date || due_date.trim() === "" ){
        throw new ApiError(400,"container_number, destination, due_date and late_charge are require");
    }
    
    if(!late_charge){
        throw new ApiError(400,`container_number, destination, due_date and late_charge are require`);
    }
    
    if(late_charge<=0){
        throw new ApiError(400,`late_charge must be greater than 0`);
    }


    const findVyoage=await Voyage.findOne({id:voyage_id}).populate(vessel);

    if(!findVyoage){
        throw new ApiError(404,`No voyage found with id  ${voyage_id} `);
    }
    const findContainer=await Container.findOne({container_number});

    if(findContainer){
        throw new ApiError(409,`A container with number ${container_number} already exist `);
    }
    
    if(findVyoage.status === "SAILING"){
        throw new ApiError(409,`Voyage V001 has already sailed, containers cannot be added`);
    }

    let count=await Container.countDocuments({});
    if(!count){
        count=1;
    }
    else{
        count++;
    }
    let x='c';
    let id=x+count;
    
    const container=await Container.create({
        container_number,
        destination,
        due_date,
        late_charge
    })

    return res.staus(201).json(new ApiResponse(201,container,"container Is Registered SuccessFully"));    
})

export {createVyoage,Containeradd}