/**
 * server.ts - entrypoint of backend server.
 * Loads env variables 
 * connects to the database and starts the server.
 * Registers routes and cpnnects to express
 * starts the email worker,
 */
import express from "express";
import cors from "cors";
import dotenv from "dotenv";


dotenv.config();

import emailRoutes from "./routes/emailRoutes";


const app = express(); 
//Middlewares
app.use(cors());   //allow frontend to call backend
app.use(express.json({ limit: "50mb" }));  //parse json request bodies with higher limit
app.use(express.urlencoded({ limit: "50mb", extended: true }));

//Mount email routes
app.use("/api/emails", emailRoutes);

//Server PORT 
const PORT = process.env.PORT || 4000;

//start server
app.listen(PORT, () => {
  console.log(`Server is running on port:  ${PORT}`);
});