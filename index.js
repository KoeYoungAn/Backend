import express, {json,urlencoded} from "express"
const app=express()
const PORT=3000

import "./Config/db.js"

import homeRoute from "./Router/homeRoute.js "
import userRoute from "./Router/userRoute.js ";
import pRoute from './Router/personRoute.js';

// Middleware
app.use(express.json())
app.use(express.urlencoded({extended:true}));

app.use("/",homeRoute)
app.use("/user",userRoute)
app.use("/person",pRoute)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
})
   