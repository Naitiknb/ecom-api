import e from "express";
import { createAddress, deleteAddress, getAddress, updateAddress } from "#controllers/client/address.controller.js";
import { middleware } from "../../../middleware.js"



const router = e.Router();


router.get("/", middleware, getAddress)
router.post("/create",middleware,createAddress)
router.patch("/update",middleware,updateAddress)
router.delete("/delete",middleware,deleteAddress)



export default router;