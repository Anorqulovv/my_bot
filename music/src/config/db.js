import { connect } from "mongoose";
import { envConfig } from "./index.js";

export async function connectDB() {
    try {
        await connect(envConfig.MONGO_URI)
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Error on connecting database", error);
    }
}