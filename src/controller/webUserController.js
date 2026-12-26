import { fromEmail, secretKey } from "../config.js";
import { WebUser } from "../schema/model.js";
import { sendEmail } from "../utils/sendMail.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//creating webWebUser
export let createWebUserController = async (req, res, next) => {
  try {
    let data = req.body;
    let hashPassword = await bcrypt.hash(data.password, 10);
    data = {
      ...data,
      isVerifiedEmail: false,
      password: hashPassword,
    };

    let result = await WebUser.create(data);
    // console.log(result)

    // send email with link
    // generate token
    let infoObj = {
      _id: result._id,
    };
    let expiryInfo = {
      expiresIn: "5d",
    };
    let token = await jwt.sign(infoObj, secretKey, expiryInfo);
    // console.log(token);
    // link => frontend link

    // send mail

    await sendEmail({
      from: fromEmail,
      to: data.email,

      subject: "Account created",
      html: `
      <h1>Registeration Successful</h1>
      <p>You have successfully registered to the system</p>
      <a href="http://localhost:8000/verify-email?token=${token}">
        http://localhost:8000/verify-email?token=${token}
      </a>
      `,
    });
    res.status(201).json({
      success: true,
      message: "User created successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export let verifyEmailController = async (req, res, next) => {
  try {
    let tokenString = req.headers.authorization;
    let token = tokenString.split(" ")[1];

    // verify token
    let infoObj = await jwt.verify(token, secretKey);
    let userId = infoObj._id;

    let result = await WebUser.findByIdAndUpdate(
      userId,
      { isVerifiedEmail: true },
      { new: true },
    );

    res.status(200).json({
      success: true,
      message: "User verified successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export let loginController = async (req, res, next) => {
  // send email and password from postman
  // get email and password sent by postman
  // check if that email exist in database or not
  // if not exist
  // send response as login failed
  // if email exist
  // check if password is correct or not  using   bcrypt.compare
  // if password is correct
  // send response as login success
  // if password is incorrect
  // send response as login failed
  try {
    let email = req.body.email;
    let password = req.body.password;
    let result = await WebUser.findOne({ email: email });
    if (result) {
      if (result.isVerifiedEmail) {
        let passwordMatch = await bcrypt.compare(password, result.password); // if matches then it will be true
        if (passwordMatch) {
          // generate token code
          let detail = {
            id: result._id,
          };
          let expiryInfo = {
            expiresIn: "365d",
          };
          let token = jwt.sign(detail, secretKey, expiryInfo);
          res.status(200).json({
            success: true,
            message: "Login successful",
            result: result,
            token: token,
          });
        } else {
          let error = Error("Credentials does not match.");
          throw error;
        }
      } else {
        let error = Error("Credentials does not match.");
        throw error;
      }
    } else {
      let error = Error("Credentials does not match.");
      throw error;
    }
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const myProfileController = async (req, res, next) => {
  try {
    let userId = req.id;
    let result = await WebUser.findById(userId);
    console.log(result);
    res.status(200).json({
      status: true,
      message: "My profile fetched successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};

export const updateProfileController = async (req, res, next) => {
  try {
    let id = req.id;
    let data = req.body;

    delete data.email;
    delete data.password;

    let result = await WebUser.findByIdAndUpdate(id, data, { new: true });
    res.status(201).json({
      success: true,
      message: "Profile updated successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};
export const updatePasswordController = async (req, res, next) => {
  try {
    let id = req.id;
    let oldPassword = req.body.oldPassword;
    let newPassword = req.body.newPassword;
    let data = await WebUser.findById(id);
    let hashedOldPassword = data.password;

    let isValidPassword = await bcrypt.compare(oldPassword, hashedOldPassword);
    if (isValidPassword) {
      let newHashedPassword = await bcrypt.hash(newPassword, 10);
      let result = await WebUser.findByIdAndUpdate(
        id,
        { password: newHashedPassword },
        { new: true },
      );
      res.status(201).json({
        success: true,
        message: "Password updated successfully.",
        result: result,
      });
    } else {
      let error = new Error("Credentials does not match.");
      throw error;
    }
    // console.log(data)
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

//get all webWebUsers
export const getAllWebUsersController = async (req, res, next) => {
  try {
    let result = await WebUser.find({});
    res.status(200).json({
      success: true,
      message: "Users data fetched successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

//update webWebUser details by id
export const updateWebUserController = async (req, res, next) => {
  try {
    let userId = req.params.id;
    let data = req.body;
    delete data.email;
    delete data.password;
    let result = await WebUser.findByIdAndUpdate(userId, data, { new: true });
    res.status(201).json({
      success: true,
      message: "User data updated successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

//delete webWebUser by id
export const deleteWebUserController = async (req, res, next) => {
  try {
    let userId = req.params.id;
    let result = await WebUser.findByIdAndDelete(userId);
    res.status(200).json({
      success: true,
      message: "User data deleted successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

//get webWebUser by id
export const getWebUserByIdController = async (req, res, next) => {
  try {
    let userId = req.params.id;
    let result = await WebUser.findById(userId);
    res.status(200).json({
      success: true,
      message: "User data fetched successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
export const forgetPasswordController = async (req, res, next) => {
  try {
    let email = req.body.email;
    let result = await WebUser.findOne({ email: email });

    if (result) {
      let infoObj = {
        _id: result.id,
      };
      let expiryInfo = {
        expiresIn: "5d",
      };
      let token = await jwt.sign(infoObj, secretKey, expiryInfo);

      await sendEmail({
        // from: '"Fred Foo" <nabanabin.nn@gmail.com>',
        from: fromEmail,
        to: result.email,
        subject: "Reset Password",
        html: `
      <h1>Please click the given link to reset password</h1>
      <a href="http://localhost:8000/reset-password?token=${token}">
        http://localhost:8000/reset-password?token=${token}
      </a>
      `,
      });
      res.status(200).json({
        success: true,
        message: "Reset password link has been sent to the email",
      });
    } else {
      res.status(200).json({
        status: false,
        message: "Email address does not exists",
      });
    }
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};
export const resetPasswordController = async (req, res, next) => {
  try {
    let id = req.id;
    // console.log(id);
    let hashPassword = await bcrypt.hash(req.body.password, 10);
    let result = await WebUser.findByIdAndUpdate(
      id,
      { password: hashPassword },
      {
        new: true,
      },
    );
    console.log(result);
    res.status(201).json({
      success: true,
      message: "Reset password successful",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};
