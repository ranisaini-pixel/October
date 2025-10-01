import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  username: string;
  gender: string;
  email: string;
  password: string;
  bio: string;
  profile_picture: string;
  otp: string;
  otpExpiration: Date;
  token: string;
  role: string;
  isDeleted: boolean;
}

const userSchema: Schema<IUser> = new Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      enum: ["0", "1", "2"], //0=male, 1=female, 2=other
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      unique: true,
      required: true,
    },
    otp: {
      type: String,
    },
    otpExpiration: {
      type: Date,
    },
    token: {
      type: String,
    },
    role: {
      type: String,
      enum: ["0", "1"], //1=admin and 0=user,
      default: "0",
    },
    isDeleted: {
      type: Boolean,
      default: false,
      required: true,
    },
  },
  {
    timestamps: true,
    collection: "users",
  }
);

const userModel = mongoose.model<IUser>("users", userSchema);
export default userModel;
