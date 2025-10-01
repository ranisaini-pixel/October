import { Router } from "express";

import { verifyJWT } from "../middleware/jwtVerify";
import { globalValidator } from "../middleware/globalValidationHandler";
import {
  changePasswordValidation,
  forgetPasswordValidation,
  loginUserValidation,
  OTPVerificationValidation,
  sendOTPValidation,
  signupUserValidation,
  updateUserValidation,
  updateValidation,
} from "../utils/JoiValidation";
import {
  changePassword,
  deleteUser,
  forgetPassword,
  getUserById,
  getUserList,
  loginUser,
  logoutUser,
  otpVerification,
  sendOTP,
  signup,
  updateUser,
} from "../controller/userController";

const router: Router = Router();

router.post(
  "/signupUser",
  globalValidator(signupUserValidation, "body"),
  signup
);
router.post(
  "/loginUser",
  globalValidator(loginUserValidation, "body"),
  loginUser
);
router.post("/sentOTP", globalValidator(sendOTPValidation, "body"), sendOTP);
router.post(
  "/verifyOTP",
  globalValidator(updateValidation, "query"),
  globalValidator(OTPVerificationValidation, "body"),
  otpVerification
);

router.post(
  "/forgetPassword",
  globalValidator(updateValidation, "query"),
  globalValidator(forgetPasswordValidation, "body"),
  forgetPassword
);

router.post(
  "/changePassword",
  globalValidator(updateValidation, "query"),
  globalValidator(changePasswordValidation, "body"),
  changePassword
);

router.use(verifyJWT);
router.get("/getUser", globalValidator(updateValidation, "query"), getUserById);
router.put(
  "/updateUser/:_id",
  globalValidator(updateValidation, "params"),
  globalValidator(updateUserValidation, "body"),
  updateUser
);
router.get("/logout", globalValidator(updateValidation, "query"), logoutUser);

router.delete("/deleteUser", deleteUser);

router.get("/getUsersList", getUserList);

export default router;
