import express from "express";
const homeRouter = express.Router();
import { homeController } from "../Controller/homeController.js";
homeRouter.get('/', homeController);
homeRouter.get('/home', homeController);
export default homeRouter;