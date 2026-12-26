import { WebUser } from "../schema/model.js";

let isAuthorized = (roles) => {
  return async (req, res, next) => {
    try {
      let id = req.id;
      let result = await WebUser.findById(id);
      let tokenRole = result.role;
      console.log(tokenRole);

      if (roles.includes(tokenRole)) {
        next();
      } else {
        res.status(403).json({
          success: false,
          message: "User not authorized",
        });
      }
    } catch (error) {
      res.status(403).json({
        success: false,
        message: "User is not authorized",
      });
    }
  };
};

export default isAuthorized;
