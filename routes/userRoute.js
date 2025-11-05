// import express from 'express';
// import { create, getAllUsers, update } from "../controller/userController.js";
// const route=express.Router();
// route.post("/user",create)
// route.get("/users",getAllUsers);
// route.put("/update/user/:id",update)
// export default route;
import express from "express";
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} from "../controllers/userController.js";

const router = express.Router();

router.post("/", createUser);
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
