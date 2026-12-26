import express, { json } from "express";
import connectToMongoDb from "./src/connectToDb/connectToMongoDb.js";
import webUserRoute from "./src/routes/webUserRouter.js";

const expressApp = express();
const port = Number(process.env.PORT) || 8000;

expressApp.use(json());

expressApp.listen(port, () => {
  console.log(`ExpressApp is listening at port ${port}`);
  connectToMongoDb();
});

expressApp.use("/web-users", webUserRoute);
