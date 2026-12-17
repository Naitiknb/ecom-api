import e from "express";
import { cancelOrder, getMyOrder, getOrderById, placeOrder } from "#controllers/client/order.controller.js";
import { middleware } from "../../../middleware.js"


const router = e.Router()



router.get("/myOrder", middleware, getMyOrder)
router.get("/myorder/:id", middleware, getOrderById)
router.post("/createOrder", middleware, placeOrder)
router.post("/cancelOrder/:id", middleware, cancelOrder)


export default router