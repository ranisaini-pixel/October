import mongoose, { Document } from "mongoose";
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
declare const userModel: mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, {}> & IUser & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
export default userModel;
//# sourceMappingURL=userModel.d.ts.map