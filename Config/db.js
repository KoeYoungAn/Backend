import mongoose from "mongoose";
const MONGO_URI = "mongodb+srv://koeyoung31_db_user:ZVM9_MPuHm9sLxR@mydb.wnphvne.mongodb.net/?appName=MyDB";

await mongoose.connect(MONGO_URI).then(() => {
    console.log(" Connected to MongoDB Successfully");
} ).catch((err) => {
    console.log("Error connecting to MongoDB:", err);
});