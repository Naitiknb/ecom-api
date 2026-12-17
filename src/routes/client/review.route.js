import e from "express";
import { addReview, getProductReviews, updateReview, deleteReview } from "#controllers/client/review.controller.js";
import { middleware } from "../../../middleware.js"



const router = e.Router();


router.post("/", middleware, addReview);
router.get("/:productId", getProductReviews);
router.patch("/:reviewId", middleware, updateReview);
router.delete("/:reviewId", middleware, deleteReview);



export default router;