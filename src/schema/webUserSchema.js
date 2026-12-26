import { Schema } from "mongoose";

let webUserSchema = Schema(
  {
    fullName: {
      type: String,
      required: [true, "fullName is required"],
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: [true, "email must be unique"],
    },
    password: {
      type: String,
      required: [true, "password is required"],
    },
    dob: {
      type: Date,
      required: [true, "dob is required"],
    },
    gender: {
      type: String,
      required: [true, "gender is required"],
    },
    role: {
      type: String,
      required: [true, "role is required"],
    },
    isVerifiedEmail: {
      type: Boolean,
      required: [true, "isVerifiedEmail is required"],
    },
    // token:{
    //   type:String
    // }
  },
  { timestamps: true },
);

export default webUserSchema;
