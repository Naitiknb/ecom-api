import e from "express";
import {
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "#controllers/admin/users.controller.js";




const router = e.Router();

router.get("/",getAllUsers);
router.get("/:id",getUserById)
router.patch("/:id",updateUser)
router.delete("/:id",deleteUser)

export default router;