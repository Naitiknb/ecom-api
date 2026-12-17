import e from "express";
import { getWishlist, removeFromWishlist, deleteWishlist } from "#controllers/client/whishlist.controller.js";
import { middleware } from "../../../middleware.js"



const router = e.Router();


router.get("/", middleware, getWishlist);
router.delete("/:productId", middleware, removeFromWishlist);
router.delete("/", middleware, deleteWishlist);



export default router;