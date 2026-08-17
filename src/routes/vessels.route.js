import { Router } from "express";
import { createVessels } from "../controllers/vessels.controllers.js";

const router=Router();

router.route("/vessels").post(createVessels);

export default router;