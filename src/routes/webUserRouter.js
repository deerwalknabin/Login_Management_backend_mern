import { Router } from "express";
import {
  createWebUserController,
  deleteWebUserController,
  forgetPasswordController,
  getAllWebUsersController,
  getWebUserByIdController,
  loginController,
  myProfileController,
  resetPasswordController,
  updatePasswordController,
  updateProfileController,
  updateWebUserController,
  verifyEmailController,
} from "../controller/webUserController.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";
import isAuthorized from "../middleware/isAuthorized.js";

const webUserRoute = Router();

webUserRoute
  .route("/")
  .post(createWebUserController)
  .get(
    isAuthenticated,
    isAuthorized(["admin", "superAdmin"]),
    getAllWebUsersController,
  );
webUserRoute.route("/verify-email").patch(verifyEmailController);
webUserRoute.route("/login").post(loginController);

webUserRoute.route("/my-profile").get(isAuthenticated, myProfileController);
webUserRoute
  .route("/update-profile")
  .patch(isAuthenticated, updateProfileController);
webUserRoute
  .route("/update-password")
  .patch(isAuthenticated, updatePasswordController);
webUserRoute.route("/forget-password").post(forgetPasswordController);
webUserRoute
  .route("/reset-password")
  .patch(isAuthenticated, resetPasswordController);

webUserRoute
  .route("/:id")
  .get(
    isAuthenticated,
    isAuthorized(["admin", "superAdmin"]),
    getWebUserByIdController,
  )
  .patch(
    isAuthenticated,
    isAuthorized(["admin", "superAdmin"]),
    updateWebUserController,
  )
  .delete(
    isAuthenticated,
    isAuthorized(["superAdmin"]),
    deleteWebUserController,
  );

export default webUserRoute;
