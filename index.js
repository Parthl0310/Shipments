import { configDotenv } from "dotenv";
configDotenv({path:'./.env'});
import { app } from "./app.js";
import connectDB from "./config/db.js";

connectDB().then(()=>{
    app.listen(process.env.PORT,()=>{
        console.log(`server Is Running On ${process.env.PORT}`);
    })
}).catch((error)=>{
    console.log(`error arriving while Connecting The server`,error);
})