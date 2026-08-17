import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";

const app=express();

app.use(cors({origin:process.env.CORS_ORIGIN,
    credential:true}));
app.use(express.json({limit:"16KB"}));
app.use(express.urlencoded({extended:true,limit:"16KB"}));
app.use(cookieParser());

import Vessel from "./src/routes/vessels.route.js"
// import Vyoageroute from "./src/routes/vyoage.routes.js"

app.use("/api",Vessel);   
// app.use("/vyoage",Vyoageroute);   
export {app};