import e from "express";
import { deleteUser, getAllUsers,getUserById,registerUser,updateUser} from "../controllers/users.controllers.js";



const router = e.Router();

router.get("/",getAllUsers);
router.get("/:id",getUserById)
router.post("/register", registerUser);
router.patch("/:id",updateUser)
router.delete("/:id",deleteUser)

export default router;