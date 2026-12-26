import jwt from "jsonwebtoken";
import { secretKey } from "../config.js";
export let isAuthenticated = async (req, res, next) => {
  try {
    // get token from postman

    let tokenString = req.headers.authorization;
    let tokenArray = tokenString.split(" ");
    let token = tokenArray[1];

    // console.log(token)
    // verify token

    let user = await jwt.verify(token, secretKey);
    // console.log("************");
    // console.log(user);

    req.id = user._id;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: error.message });
  }
};
