import { Router } from "express";
import { createVyoage,Containeradd } from "../controllers/voyage.controller.js";
const router=Router();

router.route("/voyage").post(createVyoage);
router.route("/:voyage_id/containers").post(Containeradd);

export default router;