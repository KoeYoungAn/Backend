import express from "express";
const userRouter = express.Router();
import { userController, searchController, postUserController } from "../Controller/userController.js";
//By param
userRouter.get('/:uname', userController);
//by query string
userRouter.get('/search', searchController);
//post method
userRouter.post("", postUserController);
export default userRouter;