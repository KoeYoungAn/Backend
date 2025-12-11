import express from "express";
const pRoute = express.Router();
import { addPersonController, updatePerson, removePerson, fetchPerson} from "../Controller/personController.js";

//post method
pRoute.post("", addPersonController);
pRoute.post("/update", updatePerson);
pRoute.post("/delete", removePerson);
pRoute.get("/fetch", fetchPerson);

export default pRoute;